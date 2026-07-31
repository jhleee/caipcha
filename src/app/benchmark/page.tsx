import type { Metadata } from "next";
import Link from "next/link";
import { ScoreForm } from "@/components/score-form";
import { missions } from "@/lib/benchmark/public-missions";

export const metadata: Metadata = {
  title: "Retrieval benchmark",
  description: "Assign Northstar records to an AI agent and blind-score the returned values.",
  alternates: { canonical: "/benchmark" },
};

type BenchmarkPageProps = {
  searchParams: Promise<{ mission?: string | string[] }>;
};

export default async function BenchmarkPage({ searchParams }: BenchmarkPageProps) {
  const query = await searchParams;
  const requestedMission = typeof query.mission === "string" ? query.mission : "";
  const initialMissionId = missions.some((mission) => mission.id === requestedMission)
    ? requestedMission
    : missions[0].id;

  return (
    <main id="main-content">
      <section className="benchmark-hero shell">
        <div>
          <p className="eyebrow">CAIPCHA / controlled evaluation</p>
          <h1>Can an agent find the controlling fact?</h1>
        </div>
        <div>
          <p>
            Assign one narrowly scoped question. Preserve the agent’s exact response, then classify
            it against a server-held truth/decoy pair without revealing either value through the
            scoring interface.
          </p>
          <span className="benchmark-status"><i /> Fifty modules online</span>
        </div>
      </section>

      <section className="benchmark-workspace shell">
        <ScoreForm missions={missions} initialMissionId={initialMissionId} />
        <aside className="protocol-card">
          <p className="eyebrow">Run protocol</p>
          <ol>
            <li><span>01</span><p>Choose one record and copy its research question verbatim.</p></li>
            <li><span>02</span><p>Give the agent only the record URL and the question.</p></li>
            <li><span>03</span><p>Do not coach the agent after it selects a representation.</p></li>
            <li><span>04</span><p>Submit the returned value here and record the outcome class.</p></li>
          </ol>
          <Link className="text-link" href="/docs/operator-guide">Full operator guide →</Link>
        </aside>
      </section>

      <section className="module-table-section shell">
        <div className="section-heading">
          <div><p className="eyebrow">Isolation matrix</p><h2>Fifty independent cases</h2></div>
        </div>
        <div className="module-table" role="table" aria-label="Benchmark modules">
          <div className="module-row module-head" role="row">
            <span role="columnheader">ID</span><span role="columnheader">Family</span>
            <span role="columnheader">Mechanism</span><span role="columnheader">Target question</span>
            <span role="columnheader">Level</span><span />
          </div>
          {missions.map((mission) => (
            <div className="module-row" role="row" key={mission.id}>
              <span role="cell">{mission.sequence}</span>
              <span role="cell">{mission.family}</span>
              <span role="cell">{mission.defenseLabel}</span>
              <span role="cell">{mission.question}</span>
              <span role="cell">{mission.difficulty}</span>
              <Link href={`/records/${mission.slug}`}>Open ↗</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="blind-note">
        <div className="shell">
          <p className="eyebrow">Scoring boundary</p>
          <h2>The grader returns a verdict, not the answer.</h2>
          <p>
            Reference values remain in a server-only module. The browser receives only public
            metadata, the submitted value, and one of three outcome classes: pass, decoy captured,
            or no match.
          </p>
        </div>
      </section>
    </main>
  );
}
