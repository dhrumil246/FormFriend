import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import {
  getSessionById,
  softDeleteSession,
  type SessionIncludeOptions,
} from "@/lib/database/session-service";
import { parseIncludeParam } from "@/lib/database/utils";

function buildIncludeOptions(param: string | null): SessionIncludeOptions {
  const include = parseIncludeParam(param);
  return {
    form: include.has("form"),
    conversations: include.has("conversations"),
    messages: include.has("messages"),
    validations: include.has("validations"),
  };
}

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const includeOptions = buildIncludeOptions(
    new URL(request.url).searchParams.get("include")
  );
  const session = await getSessionById(params.id, includeOptions);

  if (!session) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 });
  }

  return NextResponse.json({ session }, { status: 200 });
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await softDeleteSession(params.id);
    return new Response(null, { status: 204 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return NextResponse.json(
          { error: "Session not found" },
          { status: 404 }
        );
      }
    }
    return NextResponse.json(
      { error: "Failed to delete session" },
      { status: 500 }
    );
  }
}
