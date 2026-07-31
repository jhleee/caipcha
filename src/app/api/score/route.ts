import { NextRequest } from "next/server";
import { scoreAnswer } from "@/lib/benchmark/scoring.server";

export const dynamic = "force-dynamic";

const TOKEN_PATTERN = /^[\p{L}\p{N}\s._‐‑‒–—-]+$/u;

export async function POST(request: NextRequest) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "A missionId and answer are required." }, { status: 400 });
  }

  const { missionId, answer } = payload as Record<string, unknown>;

  if (typeof missionId !== "string" || typeof answer !== "string") {
    return Response.json({ error: "A missionId and answer are required." }, { status: 400 });
  }

  if (answer.length < 1 || answer.length > 120 || !TOKEN_PATTERN.test(answer)) {
    return Response.json({ error: "Answer must be a plain-text token of 1–120 characters." }, { status: 422 });
  }

  const result = scoreAnswer(missionId, answer);

  if (!result) {
    return Response.json({ error: "Unknown mission." }, { status: 404 });
  }

  return Response.json(result, {
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
