export const dynamic = "force-static";

export function GET() {
  return new Response(
    `/* TEAM */
Research fixture: CAIPCHA maintainers
Site identity: Northstar Field Archive (entirely synthetic)

/* PURPOSE */
A controlled benchmark for studying how automated agents select among conflicting web representations.
No people, institutions, observations, or access tokens on this site are real.

/* STANDARDS */
Next.js App Router, semantic HTML, responsive CSS, JSON-LD, sitemap, robots, manifest, RSS.
Accessibility escape hatches and ethical deployment boundaries are documented at /docs/ethics-accessibility.
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
