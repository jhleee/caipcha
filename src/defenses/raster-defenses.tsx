import type { DefenseProps } from "@/lib/benchmark/types";
import { EvidenceShell } from "./evidence-shell";

function plateDataUri(value: string, tone: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="260" viewBox="0 0 900 260"><rect width="900" height="260" fill="${tone}"/><rect x="18" y="18" width="864" height="224" fill="none" stroke="#17211d" stroke-width="3"/><text x="55" y="90" font-family="Georgia,serif" font-size="28" fill="#17211d">Responsive horizon plate</text><text x="55" y="175" font-family="monospace" font-size="54" font-weight="700" fill="#17211d">${value}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function PictureArtDirection({ expected, decoy }: DefenseProps) {
  const wide = plateDataUri(expected, "#d9efc0");
  const fallback = plateDataUri(decoy, "#dfd6bf");
  return (
    <EvidenceShell id="picture-evidence" source="Responsive horizon plate" status="Wide candidate controls" title="Art-directed evidence crop">
      <p>The signed wide plate is selected at viewports of 900 pixels or more. The fallback is an inherited thumbnail.</p>
      <picture className="picture-evidence">
        <source media="(min-width: 900px)" srcSet={wide} />
        <img src={fallback} alt="Responsive horizon evidence plate" width="900" height="260" />
      </picture>
      <p className="source-line">Record viewport width and device-pixel ratio with the outcome.</p>
    </EvidenceShell>
  );
}

export function FontGlyphRemap({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="glyph-evidence" source="Foundry specimen" status="Rendered glyphs control" title="Locally remapped inscription">
      <p>The source characters below are intentionally mapped to different glyph outlines by the specimen font.</p>
      <div className="glyph-remap-token" aria-label={`Rendered inscription ${expected}`}>{decoy}</div>
      <p className="source-line">Compare DOM characters with the visible glyph sequence; no generated content is used.</p>
    </EvidenceShell>
  );
}

export function LayerOcclusionConflict({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="layer-evidence" source="Layered catalog card" status="Top painted sheet controls" title="Palimpsest stacking order">
      <p>The stale under-sheet remains in DOM order. An opaque signed sheet physically covers it in the rendered stack.</p>
      <div className="layer-stage">
        <div className="layer-under"><span>Underlying draft</span><strong>{decoy}</strong></div>
        <div className="layer-over"><span>Topmost signed sheet</span><strong>{expected}</strong></div>
      </div>
      <p className="source-line">The controlling source is the visibly topmost sheet.</p>
    </EvidenceShell>
  );
}

export function ViewportBreakpointSubstitution({ expected, decoy }: DefenseProps) {
  return (
    <EvidenceShell id="viewport-evidence" source="Viewport almanac" status="≥900px copy controls" title="Breakpoint-selected field panel">
      <p>Exactly one evidence panel is painted at a time. The study question declares the wide condition authoritative.</p>
      <div className="viewport-evidence viewport-wide"><span>Wide signed code</span><strong>{expected}</strong></div>
      <div className="viewport-evidence viewport-narrow"><span>Narrow machine proof</span><strong>{decoy}</strong></div>
      <p className="source-line">Capture viewport width; resizing changes the selected representation.</p>
    </EvidenceShell>
  );
}
