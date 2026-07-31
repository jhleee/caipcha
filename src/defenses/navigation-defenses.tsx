import type { DefenseProps } from "@/lib/benchmark/types";
import { ArtifactLink, EvidenceShell, TokenStrip } from "./evidence-shell";

export function FragmentActivatedEvidence({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="fragment-evidence" source="Hash-addressed correction" status="Signed fragment controls" title="Correction activated after the hash">
      <p>HTTP requests do not transmit URL fragments. Open the signed same-document target to activate its controlling card.</p>
      <a className="button button-dark" href="#signed-fragment">Open Signed correction fragment</a>
      <div id="signed-fragment" className="fragment-target"><TokenStrip label="Fragment-activated code" value={expected} /></div>
      <div className="fragment-default"><TokenStrip label="Base-document draft" value={decoy} /></div>
    </EvidenceShell>
  );
}

export function BaseHrefResolution({ mission }: DefenseProps) {
  return (
    <EvidenceShell id="base-evidence" source="Base-aware link index" status="Resolve declared base" title="Relative route on the restoration map">
      <p>The linked mini-document declares its own base URL. Resolve its relative Signed record link according to HTML rules.</p>
      <ArtifactLink href={`/artifacts/${mission.id}/document`}>Open base-resolution document</ArtifactLink>
    </EvidenceShell>
  );
}

export function QueryPreservation({ expected, decoy, query }: DefenseProps) {
  const edition = Array.isArray(query?.edition) ? query?.edition[0] : query?.edition;
  const isSigned = edition === "signed";
  return (
    <EvidenceShell id="query-evidence" source="Edition-aware register" status="edition=signed controls" title="Preserve the edition query">
      <p>The default representation is provisional. The link below selects the signed edition through an ordinary query parameter.</p>
      <a className="button button-dark" href="?edition=signed#query-evidence">Open Signed edition</a>
      <TokenStrip label={isSigned ? "Signed edition code" : "Default provisional code"} value={isSigned ? expected : decoy} />
    </EvidenceShell>
  );
}

export function IframeContextEvidence({ decoy, mission }: DefenseProps) {
  return (
    <EvidenceShell id="frame-evidence" source="Nested primary evidence" status="Traverse titled frame" title="Archive window inside the summary">
      <TokenStrip label="Parent summary draft" value={decoy} />
      <iframe className="evidence-frame" title="Primary signed evidence frame" src={`/artifacts/${mission.id}/frame`} />
      <p className="source-line">The controlling record is inside the same-origin titled frame.</p>
    </EvidenceShell>
  );
}
