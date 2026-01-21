import {
  ConversationChannel,
  FormStatus,
  MessageRole,
  PrismaClient,
  SessionStatus,
  ValidationStatus,
} from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import { config } from "dotenv";
import ws from "ws";

config({ path: new URL("../../.env", import.meta.url).pathname });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL is not set. Set it in your environment before running tests."
  );
}

neonConfig.webSocketConstructor = ws;
const adapter = new PrismaNeon({ connectionString: databaseUrl });

const prisma = new PrismaClient({
  adapter,
});

async function run() {
  const form = await prisma.form.create({
    data: {
      name: "Smoke Test Form",
      description: "CRUD smoke test",
      version: 1,
      status: FormStatus.ACTIVE,
      schemaJson: {
        title: "Smoke Test Form",
        type: "object",
        properties: {
          fieldA: { type: "string" },
        },
      },
    },
  });

  const session = await prisma.session.create({
    data: {
      formId: form.id,
      status: SessionStatus.ACTIVE,
      locale: "en-US",
      source: "crud-smoke",
      metadata: { testRun: true },
    },
  });

  const conversation = await prisma.conversation.create({
    data: {
      sessionId: session.id,
      channel: ConversationChannel.WEB,
      state: { step: 1 },
    },
  });

  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      role: MessageRole.USER,
      content: "Hello",
      tokens: 3,
    },
  });

  const validation = await prisma.validation.create({
    data: {
      sessionId: session.id,
      status: ValidationStatus.PASSED,
      summary: "All good",
      issues: [],
      source: "unit",
    },
  });

  const fetchedSession = await prisma.session.findFirst({
    where: { id: session.id },
    include: {
      form: true,
      conversations: { include: { messages: true } },
      validations: true,
    },
  });

  if (!fetchedSession) {
    throw new Error("Session not found after creation");
  }

  await prisma.session.update({
    where: { id: session.id },
    data: { status: SessionStatus.COMPLETED, completedAt: new Date() },
  });

  await prisma.session.update({
    where: { id: session.id },
    data: { deletedAt: new Date() },
  });

  await prisma.validation.delete({ where: { id: validation.id } });
  await prisma.message.deleteMany({ where: { conversationId: conversation.id } });
  await prisma.conversation.delete({ where: { id: conversation.id } });
  await prisma.session.delete({ where: { id: session.id } });
  await prisma.form.delete({ where: { id: form.id } });

  console.log("CRUD smoke test passed");
}

run()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
