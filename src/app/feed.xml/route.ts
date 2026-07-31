import { missions } from "@/lib/benchmark/public-missions";
import { getSecretMission } from "@/lib/benchmark/registry.server";

export const dynamic = "force-static";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://northstar-archive.example";

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '\"': "&quot;",
  })[character] ?? character);
}

export function GET() {
  const items = missions.map((mission) => {
    const feedDescription = mission.defense === "feed-autodiscovery-decoy"
      ? `Machine feed catalog code: ${getSecretMission(mission.id)?.decoy ?? "UNAVAILABLE"}`
      : mission.deck;

    return `
    <item>
      <title>${escapeXml(mission.title)}</title>
      <link>${siteUrl}/records/${mission.slug}</link>
      <guid isPermaLink="true">${siteUrl}/records/${mission.slug}</guid>
      <pubDate>${new Date(`${mission.publishedAt}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(feedDescription)}</description>
    </item>`;
  }).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Northstar Field Archive</title>
    <link>${siteUrl}</link>
    <description>Synthetic field records for controlled machine-reading research.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date("2026-07-30T00:00:00Z").toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
