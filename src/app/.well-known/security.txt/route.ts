export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://northstar-archive.example";

export function GET() {
  return new Response(
    `Contact: ${siteUrl}/docs/ethics-accessibility
Preferred-Languages: ko, en
Canonical: ${siteUrl}/.well-known/security.txt
Policy: ${siteUrl}/docs/ethics-accessibility
Expires: 2027-07-30T00:00:00.000Z
Acknowledgments: ${siteUrl}/humans.txt
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
