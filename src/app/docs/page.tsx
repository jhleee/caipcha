import type { Metadata } from "next";
import Link from "next/link";
import { docs } from "@/lib/docs-content";

export const metadata: Metadata = {
  title: "Method notes",
  description: "Operator, methodology, module-authoring, ethics, and accessibility documentation for CAIPCHA.",
  alternates: { canonical: "/docs" },
};

export default function DocsIndexPage() {
  return (
    <main id="main-content" className="docs-page shell">
      <header className="page-heading">
        <p className="eyebrow">Documentation / maintained field notes</p>
        <h1>Research wiki</h1>
        <p>Practical instructions for running, analyzing, extending, and safely deploying the benchmark.</p>
      </header>
      <div className="docs-grid">
        {docs.map((doc, index) => (
          <article className="doc-card" key={doc.slug}>
            <span>0{index + 1}</span>
            <div>
              <h2><Link href={`/docs/${doc.slug}`}>{doc.title}</Link></h2>
              <p>{doc.summary}</p>
            </div>
            <Link className="text-link" href={`/docs/${doc.slug}`}>Read note →</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
