import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma, SessionStatus } from "@prisma/client";
import { getFormById } from "@/lib/database/form-service";
import {
  createSession,
  updateSession,
  type SessionIncludeOptions,
} from "@/lib/database/session-service";
import { parseIncludeParam, parseOptionalDate } from "@/lib/database/utils";

const SessionUpsertSchema = z
  .object({
    id: z.string().cuid().optional(),
    formId: z.string().cuid().optional(),
    locale: z.string().min(2).optional(),
    source: z.string().optional(),
    metadata: z.unknown().optional(),
    status: z.nativeEnum(SessionStatus).optional(),
    completedAt: z.string().datetime().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.id && !data.formId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "formId is required to create a session",
        path: ["formId"],
      });
    }
  });

function buildIncludeOptions(param: string | null): SessionIncludeOptions {
  const include = parseIncludeParam(param);
  return {
    form: include.has("form"),
    conversations: include.has("conversations"),
    messages: include.has("messages"),
    validations: include.has("validations"),
  };
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  if (!payload) {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = SessionUpsertSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const includeOptions = buildIncludeOptions(
    new URL(request.url).searchParams.get("include")
  );

  if (!parsed.data.id) {
    const form = await getFormById(parsed.data.formId!);
    if (!form) {
      return NextResponse.json(
        { error: "Form not found" },
        { status: 404 }
      );
    }

    const session = await createSession(
      {
        formId: parsed.data.formId!,
        locale: parsed.data.locale,
        source: parsed.data.source,
        metadata: parsed.data.metadata as Prisma.InputJsonValue | undefined,
      },
      includeOptions
    );

    return NextResponse.json({ session }, { status: 201 });
  }

  const completedAt =
    parseOptionalDate(parsed.data.completedAt) ??
    (parsed.data.status === SessionStatus.COMPLETED ? new Date() : undefined);

  const session = await updateSession(
    parsed.data.id,
    {
      status: parsed.data.status,
      locale: parsed.data.locale,
      source: parsed.data.source,
      metadata: parsed.data.metadata as Prisma.InputJsonValue | undefined,
      completedAt,
    },
    includeOptions
  );

  return NextResponse.json({ session }, { status: 200 });
}
