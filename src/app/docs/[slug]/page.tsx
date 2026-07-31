import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { docs, getDoc } from "@/lib/docs-content";

type DocPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) return {};
  return { title: doc.title, description: doc.summary, alternates: { canonical: `/docs/${doc.slug}` } };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  return (
    <main id="main-content" className="doc-layout shell">
      <aside className="docs-nav">
        <p className="eyebrow">Research wiki</p>
        <nav aria-label="Documentation">
          {docs.map((item) => (
            <Link key={item.slug} href={`/docs/${item.slug}`} aria-current={item.slug === slug ? "page" : undefined}>
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>
      <article className="doc-article">
        <header>
          <Link className="doc-back" href="/docs">← All method notes</Link>
          <h1>{doc.title}</h1>
          <p>{doc.summary}</p>
          <time dateTime={doc.updated}>Updated {doc.updated}</time>
        </header>
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
            {section.code ? <pre><code>{section.code}</code></pre> : null}
          </section>
        ))}
      </article>
    </main>
  );
}
