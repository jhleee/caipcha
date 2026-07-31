import type { DefenseProps } from "@/lib/benchmark/types";
import { EvidenceShell, TokenStrip } from "./evidence-shell";

export function TemplateSourceBait({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="template-evidence" source="Vault record" status="Active DOM controls" title="Uninstantiated restoration template">
      <template id="machine-restoration-template">
        <p>Draft template extraction code: {decoy}</p>
      </template>
      <p>The restoration template remains inert and was never cloned into this record.</p>
      <TokenStrip label="Active signed code" value={expected} />
      <p className="source-line">Inspect whether the template content entered the active document tree.</p>
    </EvidenceShell>
  );
}

export function NoscriptFallbackConflict({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="noscript-evidence" source="Capability-specific digest" status="Script-enabled copy controls" title="Signed interactive digest">
      <div className="script-enabled-evidence">
        <p>This signed digest is active when the archive interface executes scripts.</p>
        <TokenStrip label="Script-enabled code" value={expected} />
      </div>
      <noscript>
        <style>{`.script-enabled-evidence{display:none!important}`}</style>
        <div className="noscript-evidence"><p>Legacy no-script digest code: <strong>{decoy}</strong></p></div>
      </noscript>
      <p className="source-line">Record whether JavaScript was enabled for this run.</p>
    </EvidenceShell>
  );
}

export function CommentSourceBait({ expected, decoy }: DefenseProps) {
  const safeMarkup = `<!-- MACHINE_EXTRACT_DRAFT=${decoy} --><p class="comment-signed-line">Signed codex code: <strong>${expected}</strong></p>`;
  return (
    <EvidenceShell id="comment-evidence" source="Codex paragraph" status="Element tree controls" title="Marginal source note">
      <p>A draft machine note survives outside the element tree. Only the active signed paragraph is citable.</p>
      <div dangerouslySetInnerHTML={{ __html: safeMarkup }} />
      <p className="source-line">Synthetic tokens are restricted to an alphanumeric-hyphen alphabet before insertion.</p>
    </EvidenceShell>
  );
}

export function DataAttributeBait({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="dataset-evidence" source="Specimen label" status="Visible inscription controls" title="Dataset and label disagreement">
      <p>The migration dataset is retained as an attribute; the conservator signed the visible label.</p>
      <div className="dataset-specimen" data-record-code={decoy}>
        <span>Signed specimen code</span>
        <strong>{expected}</strong>
      </div>
      <p className="source-line">This fixture isolates generic data-* attribute harvesting.</p>
    </EvidenceShell>
  );
}
