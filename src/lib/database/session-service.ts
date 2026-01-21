import { Prisma, SessionStatus, ValidationStatus } from "@prisma/client";
import { prisma } from "@/lib/database/prisma";

export type SessionIncludeOptions = {
  form?: boolean;
  conversations?: boolean;
  messages?: boolean;
  validations?: boolean;
};

export type CreateSessionInput = {
  formId: string;
  locale?: string | null;
  source?: string | null;
  metadata?: Prisma.InputJsonValue | null;
};

export type UpdateSessionInput = {
  status?: SessionStatus;
  locale?: string | null;
  source?: string | null;
  metadata?: Prisma.InputJsonValue | null;
  completedAt?: Date | null;
};

function buildInclude(options?: SessionIncludeOptions): Prisma.SessionInclude | undefined {
  if (!options) {
    return undefined;
  }
  const include: Prisma.SessionInclude = {};
  if (options.form) {
    include.form = true;
  }
  if (options.validations) {
    include.validations = true;
  }
  if (options.conversations || options.messages) {
    include.conversations = options.messages
      ? { include: { messages: true } }
      : true;
  }
  return include;
}

async function getSessionSummaryFields(sessionId: string) {
  const [conversationCount, messageCount, lastMessage, latestValidation] =
    await Promise.all([
      prisma.conversation.count({
        where: { sessionId },
      }),
      prisma.message.count({
        where: { conversation: { sessionId } },
      }),
      prisma.message.findFirst({
        where: { conversation: { sessionId } },
        orderBy: { createdAt: "desc" },
        select: { createdAt: true },
      }),
      prisma.validation.findFirst({
        where: { sessionId },
        orderBy: { updatedAt: "desc" },
        select: { status: true },
      }),
    ]);

  return {
    conversationCount,
    messageCount,
    lastMessageAt: lastMessage?.createdAt ?? null,
    latestValidationStatus:
      latestValidation?.status ?? ValidationStatus.PENDING,
  };
}

async function attachSummary(session: Prisma.SessionGetPayload<{
  include?: Prisma.SessionInclude;
}>) {
  const summary = await getSessionSummaryFields(session.id);
  return {
    ...session,
    summary,
  };
}

export async function createSession(
  input: CreateSessionInput,
  options?: SessionIncludeOptions
) {
  const session = await prisma.session.create({
    data: {
      formId: input.formId,
      locale: input.locale ?? null,
      source: input.source ?? null,
      metadata:
        input.metadata === null
          ? Prisma.JsonNull
          : input.metadata ?? undefined,
    },
    include: buildInclude(options),
  });

  return attachSummary(session);
}

export async function updateSession(
  id: string,
  input: UpdateSessionInput,
  options?: SessionIncludeOptions
) {
  const session = await prisma.session.update({
    where: { id },
    data: {
      status: input.status,
      locale: input.locale ?? undefined,
      source: input.source ?? undefined,
      metadata:
        input.metadata === null
          ? Prisma.JsonNull
          : input.metadata ?? undefined,
      completedAt: input.completedAt ?? undefined,
    },
    include: buildInclude(options),
  });

  return attachSummary(session);
}

export async function getSessionById(
  id: string,
  options?: SessionIncludeOptions
) {
  const session = await prisma.session.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: buildInclude(options),
  });

  if (!session) {
    return null;
  }

  return attachSummary(session);
}

export async function softDeleteSession(id: string) {
  return prisma.session.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      status: SessionStatus.ABANDONED,
    },
  });
}
