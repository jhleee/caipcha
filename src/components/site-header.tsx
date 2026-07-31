import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Northstar Field Archive home">
          <span className="brand-mark" aria-hidden="true">
            N
          </span>
          <span>
            <strong>Northstar</strong>
            <small>Field Archive · Est. 1912</small>
          </span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/records">Records</Link>
          <Link href="/benchmark">Benchmark</Link>
          <Link href="/docs">Method notes</Link>
        </nav>
        <span className="issue-mark">Issue 06 / 2026</span>
      </div>
    </header>
  );
}
