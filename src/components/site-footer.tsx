import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="eyebrow">Northstar Field Archive</p>
          <p className="footer-note">
            A controlled research fixture for measuring machine-reading failures. All people,
            institutions, and records are synthetic.
          </p>
        </div>
        <div className="footer-links" aria-label="Footer links">
          <Link href="/docs/ethics-accessibility">Ethics &amp; accessibility</Link>
          <Link href="/docs/operator-guide">Operator guide</Link>
          <a href="/sitemap.xml">Sitemap</a>
          <a href="/humans.txt">humans.txt</a>
        </div>
        <p className="footer-code">NFA / Controlled benchmark / v0.1</p>
      </div>
    </footer>
  );
}
