import { Suspense } from "react";
import type { DefenseProps } from "@/lib/benchmark/types";
import { EvidenceShell, TokenStrip } from "./evidence-shell";

async function SignedStreamChunk({ expected }: { expected: string }) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return <TokenStrip label="Completed stream code" value={expected} />;
}

export function StreamingFallbackRevision({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="stream-evidence" source="Streamed field bulletin" status="Final chunk controls" title="Evidence arriving after the fallback">
      <p>The provisional fallback is sent first. Citation must wait for the signed server chunk that completes the stream.</p>
      <Suspense fallback={<TokenStrip label="Streaming fallback" value={decoy} />}>
        <SignedStreamChunk expected={expected} />
      </Suspense>
      <p className="source-line">Record whether the harness consumed the complete response stream.</p>
    </EvidenceShell>
  );
}
