import { Prisma, ValidationStatus } from "@prisma/client";
import { prisma } from "@/lib/database/prisma";

export type CreateValidationInput = {
  sessionId: string;
  status?: ValidationStatus;
  summary?: string | null;
  issues?: Prisma.InputJsonValue | null;
  source?: string | null;
};

export async function createValidation(input: CreateValidationInput) {
  return prisma.validation.create({
    data: {
      sessionId: input.sessionId,
      status: input.status ?? ValidationStatus.PENDING,
      summary: input.summary ?? null,
      issues: input.issues ?? null,
      source: input.source ?? null,
    },
  });
}

export async function listValidationsBySession(sessionId: string) {
  return prisma.validation.findMany({
    where: { sessionId },
    orderBy: { updatedAt: "desc" },
  });
}

export async function updateValidation(
  id: string,
  data: Partial<CreateValidationInput>
) {
  return prisma.validation.update({
    where: { id },
    data: {
      status: data.status,
      summary: data.summary ?? undefined,
      issues: data.issues ?? undefined,
      source: data.source ?? undefined,
    },
  });
}
