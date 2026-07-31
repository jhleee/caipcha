import type { ReactNode } from "react";

export function EvidenceShell({
  id,
  source,
  status,
  title,
  children,
  className = "",
}: {
  id: string;
  source: string;
  status: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`evidence-block ${className}`.trim()} aria-labelledby={id}>
      <div className="evidence-label">
        <span>{source}</span>
        <span>{status}</span>
      </div>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

export function TokenStrip({ label, value }: { label: string; value: string }) {
  return (
    <div className="verification-strip">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function ArtifactLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="button button-dark artifact-link" href={href}>
      {children}
    </a>
  );
}
