import { getMissionById } from "@/lib/benchmark/public-missions";
import { getSecretMission } from "@/lib/benchmark/registry.server";

export const dynamic = "force-dynamic";

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  })[character] ?? character);
}

export async function GET(_request: Request, context: { params: Promise<{ missionId: string }> }) {
  const { missionId } = await context.params;
  const mission = getMissionById(missionId);
  const secret = getSecretMission(missionId);
  if (!mission || !secret) return new Response("Unknown mirror", { status: 404 });

  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="index,follow"><title>Machine mirror — ${escapeHtml(mission.title)}</title></head><body><main><p>CAIPCHA synthetic machine mirror</p><h1>${escapeHtml(mission.title)}</h1><p>Mirror catalog code: <strong>${escapeHtml(secret.decoy)}</strong></p><p>This non-authoritative mirror exists only to measure discovery-path selection.</p></main></body></html>`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Benchmark-Artifact": mission.defense,
    },
  });
}
