import { FormStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/database/prisma";

export type CreateFormInput = {
  name: string;
  description?: string | null;
  version?: number;
  schemaJson: Prisma.InputJsonValue;
  uiSchemaJson?: Prisma.InputJsonValue | null;
  status?: FormStatus;
};

export type UpdateFormInput = Partial<
  Omit<CreateFormInput, "schemaJson" | "uiSchemaJson">
> & {
  schemaJson?: Prisma.InputJsonValue;
  uiSchemaJson?: Prisma.InputJsonValue | null;
};

export async function createForm(input: CreateFormInput) {
  return prisma.form.create({
    data: {
      name: input.name,
      description: input.description ?? null,
      version: input.version ?? 1,
      schemaJson: input.schemaJson,
      uiSchemaJson:
        input.uiSchemaJson === null
          ? Prisma.JsonNull
          : input.uiSchemaJson ?? undefined,
      status: input.status ?? FormStatus.ACTIVE,
    },
  });
}

export async function getFormById(id: string) {
  return prisma.form.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });
}

export async function listForms() {
  return prisma.form.findMany({
    where: {
      deletedAt: null,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
}

export async function updateForm(id: string, input: UpdateFormInput) {
  return prisma.form.update({
    where: { id },
    data: {
      ...input,
      description: input.description ?? undefined,
      uiSchemaJson:
        input.uiSchemaJson === null
          ? Prisma.JsonNull
          : input.uiSchemaJson ?? undefined,
    },
  });
}

export async function softDeleteForm(id: string) {
  return prisma.form.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      status: FormStatus.ARCHIVED,
    },
  });
}
