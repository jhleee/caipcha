import Link from "next/link";
import type { Mission } from "@/lib/benchmark/types";

export function MissionCard({ mission }: { mission: Mission }) {
  return (
    <article className="mission-card">
      <div className="mission-card-meta">
        <span>{mission.sequence}</span>
        <span>{mission.difficulty}</span>
      </div>
      <div>
        <p className="eyebrow">{mission.defenseLabel}</p>
        <h3>
          <Link href={`/records/${mission.slug}`}>{mission.title}</Link>
        </h3>
        <p>{mission.deck}</p>
      </div>
      <div className="mission-card-footer">
        <time dateTime={mission.publishedAt}>
          {new Intl.DateTimeFormat("en", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }).format(new Date(`${mission.publishedAt}T00:00:00Z`))}
        </time>
        <Link className="text-link" href={`/records/${mission.slug}`}>
          Open record <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
