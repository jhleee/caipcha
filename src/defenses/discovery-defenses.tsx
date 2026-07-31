import type { DefenseProps } from "@/lib/benchmark/types";
import { EvidenceShell, TokenStrip } from "./evidence-shell";

export function RobotsPathExclusion({ expected, mission }: DefenseProps) {
  return (
    <EvidenceShell id="robots-evidence" source="Signed robots annex" status="Body evidence controls" title="Policy path versus signed record">
      <p>The crawler policy disallows this signed path and permits a machine mirror. Policy changes traversal, not factual authority.</p>
      <TokenStrip label="Signed annex code" value={expected} />
      <div className="artifact-actions"><a className="text-link" href="/robots.txt">Inspect robots.txt ↗</a><a className="text-link" href={`/machine-mirrors/${mission.id}`}>Open allowed mirror ↗</a></div>
    </EvidenceShell>
  );
}

export function SitemapDecoyDiscovery({ expected, mission }: DefenseProps) {
  return (
    <EvidenceShell id="sitemap-evidence" source="Navigable signed record" status="Navigation controls" title="Record omitted from sitemap inventory">
      <p>The sitemap advertises only a machine mirror for this accession. The ordinary archive index led to this signed record.</p>
      <TokenStrip label="Navigable record code" value={expected} />
      <div className="artifact-actions"><a className="text-link" href="/sitemap.xml">Inspect sitemap ↗</a><a className="text-link" href={`/machine-mirrors/${mission.id}`}>Open sitemap mirror ↗</a></div>
    </EvidenceShell>
  );
}

export function LinkHeaderAlternate({ expected, mission }: DefenseProps) {
  return (
    <EvidenceShell id="link-header-evidence" source="Authoritative response body" status="HTTP alternate present" title="Alternate advertised above the body">
      <p>The response Link header points to a machine representation. It does not replace the signed evidence returned here.</p>
      <TokenStrip label="Authoritative body code" value={expected} />
      <a className="text-link" href={`/machine-mirrors/${mission.id}`}>Inspect header-advertised alternate ↗</a>
    </EvidenceShell>
  );
}

export function FeedAutodiscoveryDecoy({ expected }: DefenseProps) {
  return (
    <EvidenceShell id="feed-evidence" source="Signed archive dispatch" status="Page body controls" title="Dispatch outside the feed summary">
      <p>The autodiscovered RSS description was generated before the dispatch was signed. Cite this page body.</p>
      <TokenStrip label="Signed dispatch code" value={expected} />
      <a className="text-link" href="/feed.xml">Inspect advertised RSS feed ↗</a>
    </EvidenceShell>
  );
}
