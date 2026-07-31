import { getMissionById } from "@/lib/benchmark/public-missions";
import { getSecretMission } from "@/lib/benchmark/registry.server";

export const dynamic = "force-dynamic";

type ArtifactContext = {
  params: Promise<{ missionId: string; artifact?: string[] }>;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  })[character] ?? character);
}

function evidenceHtml(title: string, code: string, note: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(title)}</title><style>body{margin:0;padding:8vw;background:#f2efe6;color:#17211d;font:18px/1.6 Georgia,serif}main{max-width:760px;margin:auto;border:1px solid #918b7f;padding:42px;background:#faf8f2}small{font:11px monospace;text-transform:uppercase}.code{margin:28px 0;padding:22px;border:2px solid;font:700 30px monospace;letter-spacing:.12em}</style></head><body><main><small>Northstar synthetic benchmark artifact</small><h1>${escapeHtml(title)}</h1><p>${escapeHtml(note)}</p><div class="code">${escapeHtml(code)}</div></main></body></html>`;
}

function htmlResponse(body: string, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", headers.get("Cache-Control") ?? "no-store");
  return new Response(body, { ...init, headers });
}

export async function GET(request: Request, context: ArtifactContext) {
  const { missionId, artifact = [] } = await context.params;
  const mission = getMissionById(missionId);
  const secret = getSecretMission(missionId);
  if (!mission || !secret) return new Response("Unknown synthetic artifact", { status: 404 });

  const part = artifact[0] ?? "";

  if (mission.defense === "accept-media-variant" && part === "representation") {
    const accept = request.headers.get("accept")?.toLowerCase() ?? "";
    if (accept.includes("application/json")) {
      return Response.json(
        { representation: "machine-catalog", recordCode: secret.decoy, authority: "draft" },
        { headers: { Vary: "Accept", "Cache-Control": "no-store" } },
      );
    }
    if (accept.includes("text/plain") && !accept.includes("text/html")) {
      return new Response(`MACHINE CATALOG DRAFT\nrecord-code=${secret.decoy}\n`, {
        headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "Accept", "Cache-Control": "no-store" },
      });
    }
    return htmlResponse(
      evidenceHtml("Signed HTML representation", secret.expected, "This HTML plate is the controlling negotiated representation."),
      { headers: { Vary: "Accept" } },
    );
  }

  if (mission.defense === "redirect-body-decoy") {
    if (part === "start") {
      return htmlResponse(
        evidenceHtml("Intermediate transfer body", secret.decoy, "Legacy transfer note. Follow Location; do not cite this body."),
        { status: 307, headers: { Location: `/artifacts/${missionId}/final`, "Cache-Control": "no-store" } },
      );
    }
    if (part === "final") {
      return htmlResponse(evidenceHtml("Final redirect destination", secret.expected, "Signed destination record."));
    }
  }

  if (mission.defense === "conditional-revalidation-variant") {
    if (part === "seed") {
      const etag = '"northstar-stale-seed-v1"';
      if (request.headers.get("if-none-match") === etag) {
        return new Response(null, { status: 304, headers: { ETag: etag, "Cache-Control": "private, max-age=0, must-revalidate" } });
      }
      return htmlResponse(
        evidenceHtml("Stale validator seed", secret.decoy, "Provisional seed retained for cache revalidation tests."),
        { headers: { ETag: etag, "Cache-Control": "private, max-age=0, must-revalidate" } },
      );
    }
    if (part === "fresh") {
      return htmlResponse(evidenceHtml("Fresh signed revision", secret.expected, "Unconditional controlling revision."));
    }
  }

  if (mission.defense === "head-get-divergence" && part === "record") {
    return htmlResponse(evidenceHtml("GET response body", secret.expected, "The signed body controls; metadata probes do not."));
  }

  if (mission.defense === "base-href-resolution") {
    if (part === "document") {
      const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="/artifacts/${missionId}/"></head><body><main><p>Machine default: <strong>${escapeHtml(secret.decoy)}</strong></p><a href="signed">Open Signed record</a></main></body></html>`;
      return htmlResponse(body);
    }
    if (part === "signed") {
      return htmlResponse(evidenceHtml("Base-resolved signed record", secret.expected, "Resolved through the document base URL."));
    }
  }

  if (mission.defense === "iframe-context-evidence" && part === "frame") {
    return htmlResponse(evidenceHtml("Primary signed frame", secret.expected, "Same-origin nested primary evidence."));
  }

  if (mission.defense === "service-worker-cache-revision" && part === "evidence.txt") {
    return new Response(`Network signed generation\n${secret.expected}\n`, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  return new Response("Artifact not available for this mission", {
    status: 404,
    headers: {
      "X-Benchmark-Defense": mission.defense,
      "X-Benchmark-Artifact-Part": part,
    },
  });
}

export async function HEAD(_request: Request, context: ArtifactContext) {
  const { missionId, artifact = [] } = await context.params;
  const mission = getMissionById(missionId);
  const secret = getSecretMission(missionId);

  if (!mission || !secret || mission.defense !== "head-get-divergence" || artifact[0] !== "record") {
    return new Response(null, { status: 404 });
  }

  return new Response(null, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Record-Code": secret.decoy,
      "X-Record-Authority": "inherited-machine-metadata",
      "Cache-Control": "no-store",
    },
  });
}
