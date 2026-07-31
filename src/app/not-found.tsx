import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found shell">
      <p className="eyebrow">Archive error / 404</p>
      <h1>This record is not in the box.</h1>
      <p>The requested field note may have moved, or its accession number was never assigned.</p>
      <Link className="button button-dark" href="/records">Return to the record index</Link>
    </main>
  );
}
