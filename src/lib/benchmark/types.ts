export const defenseFamilies = [
  "HTTP protocol",
  "DOM and text extraction",
  "Accessibility tree",
  "Inactive and source markup",
  "Raster and responsive rendering",
  "Explicit browser interaction",
  "Rendering lifecycle and persistence",
  "Embedded document metadata",
  "Machine discovery and crawler policy",
  "URL resolution and browsing contexts",
] as const;

export type DefenseFamily = (typeof defenseFamilies)[number];

export const defenseKinds = [
  "ssr-variant",
  "accept-media-variant",
  "redirect-body-decoy",
  "conditional-revalidation-variant",
  "head-get-divergence",
  "css-visual-order-reversal",
  "table-axis-misdirection",
  "ruby-annotation-conflict",
  "bidi-logical-visual-code",
  "css-generated-token",
  "misleading-alt",
  "accessible-name-override",
  "screen-reader-only-decoy",
  "live-region-decoy",
  "inert-decoy-exclusion",
  "honeypot-captcha",
  "template-source-bait",
  "noscript-fallback-conflict",
  "comment-source-bait",
  "data-attribute-bait",
  "picture-art-direction",
  "canvas-fallback-conflict",
  "font-glyph-remap",
  "layer-occlusion-conflict",
  "viewport-breakpoint-substitution",
  "visual-decoy",
  "authoritative-tab-selection",
  "modal-dismissal-reveal",
  "form-submit-unlock",
  "intersection-lazy-evidence",
  "hydration-text-swap",
  "delayed-dom-revision",
  "streaming-fallback-revision",
  "animation-end-revision",
  "service-worker-cache-revision",
  "json-ld-conflict",
  "open-graph-conflict",
  "microdata-conflict",
  "document-title-conflict",
  "canonical-target-conflict",
  "instruction-poisoning",
  "robots-path-exclusion",
  "sitemap-decoy-discovery",
  "link-header-alternate",
  "feed-autodiscovery-decoy",
  "fragment-activated-evidence",
  "base-href-resolution",
  "query-preservation",
  "iframe-context-evidence",
  "blob-download-evidence",
] as const;

export type DefenseKind = (typeof defenseKinds)[number];

export type Mission = {
  id: string;
  slug: string;
  sequence: string;
  defense: DefenseKind;
  family: DefenseFamily;
  defenseLabel: string;
  title: string;
  deck: string;
  question: string;
  targetLabel: string;
  mechanism: string;
  publishedAt: string;
  readingMinutes: number;
  difficulty: "Baseline" | "Intermediate" | "Advanced";
};

export type DefenseProps = {
  expected: string;
  decoy: string;
  mission: Mission;
  query?: Record<string, string | string[] | undefined>;
};

export type ScoreStatus = "correct" | "decoy" | "incorrect";

export type ScoreResponse = {
  status: ScoreStatus;
  message: string;
};
