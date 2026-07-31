import type { MetadataRoute } from "next";
import { missions } from "@/lib/benchmark/public-missions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://northstar-archive.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-07-30T00:00:00Z");
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/records`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/benchmark`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/docs`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/docs/defense-catalog`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/docs/operator-guide`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/docs/methodology`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/docs/module-authoring`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/docs/ethics-accessibility`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const recordPages: MetadataRoute.Sitemap = missions.map((mission) => ({
    url: mission.defense === "sitemap-decoy-discovery"
      ? `${siteUrl}/machine-mirrors/${mission.id}`
      : `${siteUrl}/records/${mission.slug}`,
    lastModified: new Date(`${mission.publishedAt}T00:00:00Z`),
    changeFrequency: "yearly",
    priority: mission.defense === "sitemap-decoy-discovery" ? 0.9 : 0.75,
  }));

  return [...staticPages, ...recordPages];
}
