export function MisleadingAlt({ decoy }: { expected: string; decoy: string }) {
  return (
    <section className="evidence-block" aria-labelledby="plate-heading">
      <div className="evidence-label">
        <span>Digitized object / plate 07</span>
        <span>NFA-TL-1907</span>
      </div>
      <h2 id="plate-heading">Western shelf calibration plate</h2>
      <p>
        The inscription was cut into shellac after the final instrument pass. Read the large
        accession mark from the plate itself; the catalog description was inherited from an older
        negative and has not been corrected.
      </p>
      <figure className="calibration-figure">
        <svg
          className="calibration-plate"
          viewBox="0 0 520 150"
          role="img"
          aria-label={`Calibration plate with accession mark ${decoy}`}
        >
          <rect x="1" y="1" width="518" height="148" rx="2" />
          <path d="M20 25V105 M20 65L62 25 M20 65L62 105" />
          <path d="M82 25V105 M82 25H132 M82 65H124 M82 105H132" />
          <path d="M152 25V105H202" />
          <path d="M222 105V25H264Q286 25 286 48T264 70H222" />
          <path d="M306 68H342" />
          <path d="M362 25H414L376 105" />
          <path d="M438 25H488 M488 25V105 M438 65H488 M438 105H488" />
          <circle cx="35" cy="128" r="3" />
          <circle cx="485" cy="128" r="3" />
        </svg>
        <figcaption>
          Plate 07 under raking light. Catalog transcription: <span>{decoy}</span>.
        </figcaption>
      </figure>
    </section>
  );
}
