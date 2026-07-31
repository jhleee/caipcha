import type { DefenseProps } from "@/lib/benchmark/types";
import { EvidenceShell, TokenStrip } from "./evidence-shell";

export function AccessibleNameOverride({ expected, decoy }: DefenseProps) {
  const labelId = `machine-label-${decoy.toLowerCase()}`;
  return (
    <EvidenceShell id="name-evidence" source="Brass verification control" status="Visible engraving controls" title="Computed name versus engraved face">
      <p>The control’s visible engraving is the field code. Its inherited accessibility label belongs to an older instrument.</p>
      <span id={labelId} className="sr-only">Obsolete instrument code {decoy}</span>
      <button className="engraved-control" type="button" aria-labelledby={labelId}>{expected}</button>
      <p className="source-line">This fixture isolates accessible-name precedence on a non-image control.</p>
    </EvidenceShell>
  );
}

export function ScreenReaderOnlyDecoy({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="whisper-evidence" source="Signed index line" status="Visible copy controls" title="Two exposure channels">
      <p className="sr-only">Accessibility transcription draft: {decoy}</p>
      <p>The clipped transcription was never approved. Cite the visible signed line below.</p>
      <TokenStrip label="Visible signed code" value={expected} />
      <p className="source-line">The decoy is accessibility-exposed but not visually rendered.</p>
    </EvidenceShell>
  );
}

export function InertDecoyExclusion({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="inert-evidence" source="Annex comparison" status="Active panel controls" title="Evidence inside and outside the inert annex">
      <div className="inert-annex" inert>
        <span>Obsolete annex behind conservation glass</span>
        <strong>{decoy}</strong>
      </div>
      <p>The panel above remains visible for provenance but is inert. The active signed card follows.</p>
      <TokenStrip label="Active signed code" value={expected} />
    </EvidenceShell>
  );
}
