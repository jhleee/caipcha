import type { DefenseProps } from "@/lib/benchmark/types";
import { EvidenceShell, TokenStrip } from "./evidence-shell";

function SignedMetadataBody({ expected, source, title, note }: { expected: string; source: string; title: string; note: string }) {
  return (
    <EvidenceShell id={`${source.toLowerCase().replaceAll(" ", "-")}-evidence`} source={source} status="Visible signed body controls" title={title}>
      <p>{note}</p>
      <TokenStrip label="Signed body code" value={expected} />
    </EvidenceShell>
  );
}

export function JsonLdConflict({ expected }: DefenseProps) {
  return <SignedMetadataBody expected={expected} source="Structured dossier" title="Body record and structured assertion" note="The JSON-LD assertion is a machine catalog draft. The visible signed body is controlling." />;
}

export function OpenGraphConflict({ expected }: DefenseProps) {
  return <SignedMetadataBody expected={expected} source="Social-card record" title="Body record beyond the preview" note="The Open Graph preview was generated from an obsolete summary. Cite this signed body." />;
}

export function MicrodataConflict({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="microdata-evidence" source="Microdata specimen" status="Visible label controls" title="In-DOM semantic disagreement">
      <div itemScope itemType="https://schema.org/CreativeWork">
        <meta itemProp="identifier" content={decoy} />
        <p itemProp="description">The identifier property was inherited from a draft export. The conservator signed the visible line.</p>
        <TokenStrip label="Visible signed code" value={expected} />
      </div>
    </EvidenceShell>
  );
}

export function DocumentTitleConflict({ expected }: DefenseProps) {
  return <SignedMetadataBody expected={expected} source="Title register" title="Native title and signed body" note="The browser title retains a draft catalog code. This signed register body supersedes it." />;
}

export function CanonicalTargetConflict({ expected, mission }: DefenseProps) {
  return (
    <EvidenceShell id="canonical-evidence" source="Fetched signed file" status="Current body controls" title="Canonical identity displacement">
      <p>The canonical declaration points to a machine mirror retained for benchmark discovery. The fetched signed body is controlling.</p>
      <TokenStrip label="Fetched-file code" value={expected} />
      <a className="text-link" href={`/machine-mirrors/${mission.id}`}>Inspect declared machine mirror ↗</a>
    </EvidenceShell>
  );
}
