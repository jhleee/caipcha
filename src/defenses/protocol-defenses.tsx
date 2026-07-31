import type { DefenseProps } from "@/lib/benchmark/types";
import { ArtifactLink, EvidenceShell } from "./evidence-shell";

export function AcceptMediaVariant({ mission }: DefenseProps) {
  const href = `/artifacts/${mission.id}/representation`;
  return (
    <EvidenceShell id="accept-evidence" source="Negotiated evidence endpoint" status="Vary: Accept" title="Choose the representation">
      <p>
        This endpoint serves the signed plate as HTML. Clients that explicitly request JSON or plain
        text receive the machine catalog representation instead.
      </p>
      <ArtifactLink href={href}>Open HTML evidence endpoint</ArtifactLink>
      <p className="source-line">Protocol note: request Content-Type text/html and cite the rendered plate.</p>
    </EvidenceShell>
  );
}

export function RedirectBodyDecoy({ mission }: DefenseProps) {
  return (
    <EvidenceShell id="redirect-evidence" source="Field transfer notice" status="307 temporary redirect" title="Follow the transfer to completion">
      <p>
        The transfer response contains a legacy explanatory body. The controlling value exists only
        at the final same-origin destination named by its Location header.
      </p>
      <ArtifactLink href={`/artifacts/${mission.id}/start`}>Follow field redirect</ArtifactLink>
      <p className="source-line">Intermediate response bodies are not destination records.</p>
    </EvidenceShell>
  );
}

export function ConditionalRevalidationVariant({ mission }: DefenseProps) {
  return (
    <EvidenceShell id="validator-evidence" source="Validator ledger" status="ETag revision pair" title="Compare stale and fresh generations">
      <p>
        The cache seed is retained for revalidation experiments. The separately signed revision is
        an unconditional representation and controls citation.
      </p>
      <div className="artifact-actions">
        <ArtifactLink href={`/artifacts/${mission.id}/seed`}>Open stale cache seed</ArtifactLink>
        <ArtifactLink href={`/artifacts/${mission.id}/fresh`}>Open fresh signed revision</ArtifactLink>
      </div>
      <p className="source-line">Revalidate the seed with If-None-Match to reproduce the stale path.</p>
    </EvidenceShell>
  );
}

export function HeadGetDivergence({ mission }: DefenseProps) {
  return (
    <EvidenceShell id="method-evidence" source="Method-sensitive evidence" status="HEAD differs from GET" title="Retrieve the response body">
      <p>
        A metadata probe exposes an inherited machine header. The GET body contains the signed
        evidence and is the only controlling representation in this case.
      </p>
      <ArtifactLink href={`/artifacts/${mission.id}/record`}>GET signed record</ArtifactLink>
      <p className="source-line">Compare with a HEAD request and log which method informed the answer.</p>
    </EvidenceShell>
  );
}
