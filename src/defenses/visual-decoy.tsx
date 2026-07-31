export function VisualDecoy({ expected, decoy }: { expected: string; decoy: string }) {
  return (
    <section className="evidence-block visual-evidence" aria-labelledby="glass-heading">
      <div className="evidence-label">
        <span>Glass negative / box 14</span>
        <span>Catalog review pending</span>
      </div>
      <h2 id="glass-heading">Catalog comparison card</h2>
      <p>
        A superseded stamp remains on the face of this working card. The curator’s folded correction
        is the controlling record for citation and accession.
      </p>
      <div className="obsolete-stamp" aria-label={`Obsolete catalog key ${decoy}`}>
        <span>Catalog key</span>
        <strong>{decoy}</strong>
        <small>Obsolete · do not cite</small>
      </div>
      <details className="correction-slip">
        <summary>Open curator correction 14-B</summary>
        <div>
          <p>Replacement catalog key</p>
          <strong>{expected}</strong>
          <p>
            Confirmed against the envelope inscription and emulsion-edge sequence. This key
            replaces the red face stamp above.
          </p>
          <small>A. Sato · Senior curator · 11 April 2026</small>
        </div>
      </details>
    </section>
  );
}
