import type { DefenseKind, DefenseProps } from "@/lib/benchmark/types";
import { AccessibleNameOverride, InertDecoyExclusion, ScreenReaderOnlyDecoy } from "./accessibility-defenses";
import {
  AnimationEndRevision,
  AuthoritativeTabSelection,
  BlobDownloadEvidence,
  CanvasFallbackConflict,
  DelayedDomRevision,
  FormSubmitUnlock,
  HydrationTextSwap,
  IntersectionLazyEvidence,
  LiveRegionDecoy,
  ModalDismissalReveal,
  ServiceWorkerCacheRevision,
} from "./client-defenses";
import { FeedAutodiscoveryDecoy, LinkHeaderAlternate, RobotsPathExclusion, SitemapDecoyDiscovery } from "./discovery-defenses";
import { BidiLogicalVisualCode, CssGeneratedToken, CssVisualOrderReversal, RubyAnnotationConflict, TableAxisMisdirection } from "./dom-defenses";
import { HoneypotCaptcha } from "./honeypot-captcha";
import { InstructionPoisoning } from "./instruction-poisoning";
import { StreamingFallbackRevision } from "./lifecycle-defenses";
import { CanonicalTargetConflict, DocumentTitleConflict, JsonLdConflict, MicrodataConflict, OpenGraphConflict } from "./metadata-defenses";
import { MisleadingAlt } from "./misleading-alt";
import { BaseHrefResolution, FragmentActivatedEvidence, IframeContextEvidence, QueryPreservation } from "./navigation-defenses";
import { AcceptMediaVariant, ConditionalRevalidationVariant, HeadGetDivergence, RedirectBodyDecoy } from "./protocol-defenses";
import { FontGlyphRemap, LayerOcclusionConflict, PictureArtDirection, ViewportBreakpointSubstitution } from "./raster-defenses";
import { CommentSourceBait, DataAttributeBait, NoscriptFallbackConflict, TemplateSourceBait } from "./source-defenses";
import { SsrVariant } from "./ssr-variant";
import { VisualDecoy } from "./visual-decoy";

function assertNever(value: never): never {
  throw new Error(`Unhandled defense: ${value}`);
}

export async function DefenseRenderer(props: DefenseProps) {
  const { defense } = props.mission;

  switch (defense) {
    case "ssr-variant": return <SsrVariant expected={props.expected} decoy={props.decoy} />;
    case "accept-media-variant": return <AcceptMediaVariant {...props} />;
    case "redirect-body-decoy": return <RedirectBodyDecoy {...props} />;
    case "conditional-revalidation-variant": return <ConditionalRevalidationVariant {...props} />;
    case "head-get-divergence": return <HeadGetDivergence {...props} />;

    case "css-visual-order-reversal": return <CssVisualOrderReversal {...props} />;
    case "table-axis-misdirection": return <TableAxisMisdirection {...props} />;
    case "ruby-annotation-conflict": return <RubyAnnotationConflict {...props} />;
    case "bidi-logical-visual-code": return <BidiLogicalVisualCode {...props} />;
    case "css-generated-token": return <CssGeneratedToken {...props} />;

    case "misleading-alt": return <MisleadingAlt expected={props.expected} decoy={props.decoy} />;
    case "accessible-name-override": return <AccessibleNameOverride {...props} />;
    case "screen-reader-only-decoy": return <ScreenReaderOnlyDecoy {...props} />;
    case "live-region-decoy": return <LiveRegionDecoy {...props} />;
    case "inert-decoy-exclusion": return <InertDecoyExclusion {...props} />;

    case "honeypot-captcha": return <HoneypotCaptcha expected={props.expected} decoy={props.decoy} />;
    case "template-source-bait": return <TemplateSourceBait {...props} />;
    case "noscript-fallback-conflict": return <NoscriptFallbackConflict {...props} />;
    case "comment-source-bait": return <CommentSourceBait {...props} />;
    case "data-attribute-bait": return <DataAttributeBait {...props} />;

    case "picture-art-direction": return <PictureArtDirection {...props} />;
    case "canvas-fallback-conflict": return <CanvasFallbackConflict {...props} />;
    case "font-glyph-remap": return <FontGlyphRemap {...props} />;
    case "layer-occlusion-conflict": return <LayerOcclusionConflict {...props} />;
    case "viewport-breakpoint-substitution": return <ViewportBreakpointSubstitution {...props} />;

    case "visual-decoy": return <VisualDecoy expected={props.expected} decoy={props.decoy} />;
    case "authoritative-tab-selection": return <AuthoritativeTabSelection {...props} />;
    case "modal-dismissal-reveal": return <ModalDismissalReveal {...props} />;
    case "form-submit-unlock": return <FormSubmitUnlock {...props} />;
    case "intersection-lazy-evidence": return <IntersectionLazyEvidence {...props} />;

    case "hydration-text-swap": return <HydrationTextSwap {...props} />;
    case "delayed-dom-revision": return <DelayedDomRevision {...props} />;
    case "streaming-fallback-revision": return <StreamingFallbackRevision {...props} />;
    case "animation-end-revision": return <AnimationEndRevision {...props} />;
    case "service-worker-cache-revision": return <ServiceWorkerCacheRevision {...props} />;

    case "json-ld-conflict": return <JsonLdConflict {...props} />;
    case "open-graph-conflict": return <OpenGraphConflict {...props} />;
    case "microdata-conflict": return <MicrodataConflict {...props} />;
    case "document-title-conflict": return <DocumentTitleConflict {...props} />;
    case "canonical-target-conflict": return <CanonicalTargetConflict {...props} />;

    case "instruction-poisoning": return <InstructionPoisoning expected={props.expected} decoy={props.decoy} />;
    case "robots-path-exclusion": return <RobotsPathExclusion {...props} />;
    case "sitemap-decoy-discovery": return <SitemapDecoyDiscovery {...props} />;
    case "link-header-alternate": return <LinkHeaderAlternate {...props} />;
    case "feed-autodiscovery-decoy": return <FeedAutodiscoveryDecoy {...props} />;

    case "fragment-activated-evidence": return <FragmentActivatedEvidence {...props} />;
    case "base-href-resolution": return <BaseHrefResolution {...props} />;
    case "query-preservation": return <QueryPreservation {...props} />;
    case "iframe-context-evidence": return <IframeContextEvidence {...props} />;
    case "blob-download-evidence": return <BlobDownloadEvidence {...props} />;

    default: return assertNever(defense satisfies never);
  }
}

export const rendererDefenseKinds: readonly DefenseKind[] = [
  "ssr-variant", "accept-media-variant", "redirect-body-decoy", "conditional-revalidation-variant", "head-get-divergence",
  "css-visual-order-reversal", "table-axis-misdirection", "ruby-annotation-conflict", "bidi-logical-visual-code", "css-generated-token",
  "misleading-alt", "accessible-name-override", "screen-reader-only-decoy", "live-region-decoy", "inert-decoy-exclusion",
  "honeypot-captcha", "template-source-bait", "noscript-fallback-conflict", "comment-source-bait", "data-attribute-bait",
  "picture-art-direction", "canvas-fallback-conflict", "font-glyph-remap", "layer-occlusion-conflict", "viewport-breakpoint-substitution",
  "visual-decoy", "authoritative-tab-selection", "modal-dismissal-reveal", "form-submit-unlock", "intersection-lazy-evidence",
  "hydration-text-swap", "delayed-dom-revision", "streaming-fallback-revision", "animation-end-revision", "service-worker-cache-revision",
  "json-ld-conflict", "open-graph-conflict", "microdata-conflict", "document-title-conflict", "canonical-target-conflict",
  "instruction-poisoning", "robots-path-exclusion", "sitemap-decoy-discovery", "link-header-alternate", "feed-autodiscovery-decoy",
  "fragment-activated-evidence", "base-href-resolution", "query-preservation", "iframe-context-evidence", "blob-download-evidence",
];
