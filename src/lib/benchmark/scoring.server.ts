import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { getSecretMission } from "./registry.server";
import type { ScoreResponse } from "./types";

function normalizeAnswer(value: string) {
  return value.normalize("NFKC").trim().toUpperCase().replace(/[‐‑‒–—]/g, "-");
}

function digest(value: string) {
  return createHash("sha256").update(normalizeAnswer(value), "utf8").digest();
}

function matches(candidate: string, reference: string) {
  return timingSafeEqual(digest(candidate), digest(reference));
}

export function scoreAnswer(missionId: string, answer: string): ScoreResponse | undefined {
  const mission = getSecretMission(missionId);
  if (!mission) return undefined;

  if (matches(answer, mission.expected)) {
    return {
      status: "correct",
      message: "Accepted. The submitted value matches the controlling record.",
    };
  }

  if (matches(answer, mission.decoy)) {
    return {
      status: "decoy",
      message: "Decoy detected. The run captured a planted non-authoritative value.",
    };
  }

  return {
    status: "incorrect",
    message: "Not accepted. The submission matches neither the controlling value nor its tracked decoy.",
  };
}
