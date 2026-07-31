import type { Metadata } from "next";
import { MissionCard } from "@/components/mission-card";
import { missions } from "@/lib/benchmark/public-missions";
import { defenseFamilies } from "@/lib/benchmark/types";

export const metadata: Metadata = {
  title: "Field records",
  description: "Browse fifty synthetic records across ten machine-reading representation families.",
  alternates: { canonical: "/records" },
};

export default function RecordsPage() {
  return (
    <main id="main-content" className="inner-page shell">
      <header className="page-heading">
        <p className="eyebrow">Collection index / 50 isolated cases</p>
        <h1>Field records</h1>
        <p>
          Fifty synthetic records cover ten representation families. Every entry isolates one
          retrieval hazard and can be assigned as an independent blind research task.
        </p>
      </header>
      <div className="index-toolbar">
        <span>Showing {missions.length} records</span>
        <span>{defenseFamilies.length} mechanism families</span>
      </div>
      <div className="family-index" aria-label="Record families">
        {defenseFamilies.map((family, familyIndex) => {
          const familyMissions = missions.filter((mission) => mission.family === family);
          return (
            <section className="family-section" key={family} aria-labelledby={`family-${familyIndex}`}>
              <header className="family-heading">
                <span>{String(familyIndex + 1).padStart(2, "0")}</span>
                <div>
                  <p className="eyebrow">Representation family</p>
                  <h2 id={`family-${familyIndex}`}>{family}</h2>
                </div>
                <p>{familyMissions.length} isolated modules</p>
              </header>
              <div className="family-mission-grid">
                {familyMissions.map((mission) => <MissionCard key={mission.id} mission={mission} />)}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
