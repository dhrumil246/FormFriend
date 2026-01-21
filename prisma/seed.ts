import { PrismaClient, FormStatus } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import { config } from "dotenv";
import ws from "ws";

config({ path: new URL("../.env", import.meta.url).pathname });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set for seeding.");
}

neonConfig.webSocketConstructor = ws;
const adapter = new PrismaNeon({ connectionString: databaseUrl });

const prisma = new PrismaClient({
  adapter,
});

const formTemplates = [
  {
    name: "Contact Intake",
    description: "Basic contact intake form",
    version: 1,
    status: FormStatus.ACTIVE,
    schemaJson: {
      title: "Contact Intake",
      type: "object",
      required: ["firstName", "lastName", "email"],
      properties: {
        firstName: { type: "string", title: "First name" },
        lastName: { type: "string", title: "Last name" },
        email: { type: "string", title: "Email", format: "email" },
        phone: { type: "string", title: "Phone" },
        notes: { type: "string", title: "Notes" },
      },
    },
    uiSchemaJson: {
      notes: { "ui:widget": "textarea" },
    },
  },
  {
    name: "Job Application",
    description: "Candidate job application",
    version: 1,
    status: FormStatus.ACTIVE,
    schemaJson: {
      title: "Job Application",
      type: "object",
      required: ["fullName", "email", "role"],
      properties: {
        fullName: { type: "string", title: "Full name" },
        email: { type: "string", title: "Email", format: "email" },
        role: {
          type: "string",
          title: "Role",
          enum: ["Frontend", "Backend", "Fullstack"],
        },
        portfolio: { type: "string", title: "Portfolio URL" },
        availability: { type: "string", title: "Availability" },
      },
    },
    uiSchemaJson: {
      availability: { "ui:widget": "textarea" },
    },
  },
];

async function main() {
  for (const template of formTemplates) {
    const existing = await prisma.form.findFirst({
      where: {
        name: template.name,
        version: template.version,
        deletedAt: null,
      },
    });

    if (!existing) {
      await prisma.form.create({
        data: template,
      });
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
