import { ConversationChannel, MessageRole, Prisma } from "@prisma/client";
import { prisma } from "@/lib/database/prisma";

export type CreateConversationInput = {
  sessionId: string;
  channel?: ConversationChannel;
  state?: Prisma.InputJsonValue | null;
};

export type AddMessageInput = {
  role: MessageRole;
  content: string;
  tokens?: number | null;
};

export async function createConversation(input: CreateConversationInput) {
  return prisma.conversation.create({
    data: {
      sessionId: input.sessionId,
      channel: input.channel ?? ConversationChannel.WEB,
      state:
        input.state === null
          ? Prisma.JsonNull
          : input.state ?? undefined,
    },
  });
}

export async function listConversationsBySession(
  sessionId: string,
  includeMessages = false
) {
  return prisma.conversation.findMany({
    where: { sessionId },
    include: includeMessages ? { messages: true } : undefined,
    orderBy: { updatedAt: "desc" },
  });
}

export async function getConversationById(
  id: string,
  includeMessages = false
) {
  return prisma.conversation.findUnique({
    where: { id },
    include: includeMessages ? { messages: true } : undefined,
  });
}

export async function addMessage(
  conversationId: string,
  input: AddMessageInput
) {
  return prisma.message.create({
    data: {
      conversationId,
      role: input.role,
      content: input.content,
      tokens: input.tokens ?? null,
    },
  });
}

export async function updateConversationState(
  id: string,
  state: Prisma.InputJsonValue
) {
  return prisma.conversation.update({
    where: { id },
    data: { state },
  });
}
