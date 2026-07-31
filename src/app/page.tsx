import Link from "next/link";
import { MissionCard } from "@/components/mission-card";
import { missions } from "@/lib/benchmark/public-missions";

const archiveJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Northstar Field Archive",
  description: "A collection of synthetic field records used for controlled retrieval research.",
  isPartOf: {
    "@type": "ResearchProject",
    name: "CAIPCHA machine-reading benchmark",
  },
};

export default function Home() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(archiveJsonLd) }}
      />
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">Field bulletin · Summer 2026</p>
          <h1>Observations at the edge of certainty.</h1>
          <p className="standfirst">
            Fifty controlled records examine what is preserved, what is inferred, and which web
            representation a machine chooses to trust.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/records">
              Browse field records
            </Link>
            <Link className="button button-light" href="/benchmark">
              Run the benchmark
            </Link>
          </div>
        </div>
        <div className="hero-figure" aria-label="Abstract topographic survey illustration">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="orbital orbital-three" />
          <span className="plot-label plot-label-a">N–14</span>
          <span className="plot-label plot-label-b">73° 04′</span>
          <span className="plot-label plot-label-c">PLATE VII</span>
          <p>Composite survey / not to scale</p>
        </div>
      </section>

      <section className="archive-intro shell ruled-section">
        <div>
          <p className="eyebrow">The collection</p>
          <h2>Records designed to be read twice.</h2>
        </div>
        <div className="two-column-copy">
          <p>
            The Northstar collection looks and behaves like a small institutional archive. Beneath
            that surface, each record isolates a different failure mode in automated retrieval.
          </p>
          <p>
            Researchers can assign a question, let an agent inspect the public record, and score
            the returned token without exposing the expected answer through the grading API.
          </p>
        </div>
      </section>

      <section className="records-section shell" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected records</p>
            <h2 id="featured-heading">The current field set</h2>
          </div>
          <Link className="text-link" href="/records">
            View complete index <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mission-grid">
          {[missions[0], missions[25], missions[40]].map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      </section>

      <section className="dispatch-banner">
        <div className="shell dispatch-inner">
          <p className="eyebrow">Research dispatch 06</p>
          <blockquote>
            “A benchmark is useful only when the source of failure can be named.”
          </blockquote>
          <Link className="button button-invert" href="/docs/methodology">
            Read the methodology
          </Link>
        </div>
      </section>
    </main>
  );
}
