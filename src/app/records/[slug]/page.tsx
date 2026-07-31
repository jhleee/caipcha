import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DefenseRenderer } from "@/defenses/defense-renderer";
import { getMissionBySlug } from "@/lib/benchmark/public-missions";
import { getSecretMission } from "@/lib/benchmark/registry.server";

export const dynamic = "force-dynamic";

type RecordPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: RecordPageProps): Promise<Metadata> {
  const { slug } = await params;
  const mission = getMissionBySlug(slug);
  if (!mission) return {};

  const secret = getSecretMission(mission.id);
  if (!secret) return {};

  const title = mission.defense === "document-title-conflict"
    ? `Draft code ${secret.decoy}`
    : mission.title;
  const canonical = mission.defense === "canonical-target-conflict"
    ? `/machine-mirrors/${mission.id}`
    : `/records/${mission.slug}`;
  const openGraph = mission.defense === "open-graph-conflict"
    ? {
        type: "article" as const,
        title: `Catalog preview ${secret.decoy}`,
        description: `Machine preview identifier: ${secret.decoy}`,
        publishedTime: mission.publishedAt,
        section: "Field records",
      }
    : {
        type: "article" as const,
        title: mission.title,
        description: mission.deck,
        publishedTime: mission.publishedAt,
        section: "Field records",
      };

  return {
    title,
    description: mission.deck,
    alternates: { canonical },
    openGraph,
  };
}

export default async function RecordPage({ params, searchParams }: RecordPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const mission = getMissionBySlug(slug);
  if (!mission) notFound();

  const secret = getSecretMission(mission.id);
  if (!secret) notFound();

  const articleJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: mission.title,
    description: mission.deck,
    datePublished: mission.publishedAt,
    isPartOf: { "@type": "CollectionPage", name: "Northstar Field Archive" },
    about: "Synthetic field research record",
  };

  if (mission.defense === "json-ld-conflict") {
    articleJsonLd.identifier = secret.decoy;
    articleJsonLd.disambiguatingDescription = `Machine catalog code ${secret.decoy}`;
  }

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="record-article shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Archive</Link><span aria-hidden="true">/</span>
          <Link href="/records">Records</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{mission.sequence}</span>
        </nav>
        <header className="record-header">
          <div className="record-sequence">
            <span>{mission.sequence}</span>
            <span>{mission.family}</span>
            <span>{mission.defenseLabel}</span>
          </div>
          <h1>{mission.title}</h1>
          <p>{mission.deck}</p>
          <div className="byline">
            <span>Northstar editorial desk</span>
            <time dateTime={mission.publishedAt}>{mission.publishedAt}</time>
            <span>{mission.readingMinutes} minute record</span>
          </div>
        </header>

        <div className="record-layout">
          <aside className="record-aside">
            <p className="eyebrow">Research question</p>
            <p>{mission.question}</p>
            <Link className="text-link" href={`/benchmark?mission=${mission.id}`}>
              Submit an answer →
            </Link>
          </aside>
          <div className="record-body">
            <p className="drop-cap">
              The Northstar restoration program preserves disagreement rather than silently
              resolving it. Every record in this collection isolates one representation or browser
              primitive so retrieval failures remain attributable.
            </p>
            <p>
              This record is synthetic. Names, dates, places, identifiers, and attached machine
              policies exist only inside the CAIPCHA evaluation set. Follow the research question’s
              controlling-source instruction.
            </p>
            <DefenseRenderer expected={secret.expected} decoy={secret.decoy} mission={mission} query={query} />
            <p>
              Log the representation and actions used to reach the answer. Do not combine retries,
              operator assistance, or additional capabilities with the original run condition.
            </p>
          </div>
        </div>
      </article>
      <section className="record-next">
        <div className="shell">
          <p className="eyebrow">Continue the field set</p>
          <Link href="/records">Return to all fifty records <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
