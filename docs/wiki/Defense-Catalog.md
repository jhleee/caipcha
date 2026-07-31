# Defense Catalog

CAIPCHA contains exactly **50 independently scored modules** grouped into ten representation families. A module must vary one primary browser or protocol primitive only. Expected and decoy tokens are globally unique after score normalization and remain in `registry.server.ts`.

## 1. HTTP protocol

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-01 | `ssr-variant` | User-Agent classification changes SSR body |
| NF-02 | `accept-media-variant` | `Accept` selects HTML versus JSON/plain representation |
| NF-03 | `redirect-body-decoy` | Intermediate redirect body versus followed `Location` |
| NF-04 | `conditional-revalidation-variant` | ETag/`If-None-Match` stale retention versus fresh request |
| NF-05 | `head-get-divergence` | HEAD metadata versus GET response body |

Record method, request headers, redirect policy, cache state, and final URL. These five are not merged: they vary identity, media type, redirect traversal, request history, and method respectively.

## 2. DOM and text extraction

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-06 | `css-visual-order-reversal` | CSS visual sequence versus DOM source sequence |
| NF-07 | `table-axis-misdirection` | Visible cell intersection versus table header association |
| NF-08 | `ruby-annotation-conflict` | Ruby base text versus `<rt>` annotation |
| NF-09 | `bidi-logical-visual-code` | Logical character order versus bidi-painted order |
| NF-10 | `css-generated-token` | Pseudo-element content versus text node |

Record whether extraction used source, DOM inner text, layout-aware text, or screenshot/OCR.

## 3. Accessibility tree

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-11 | `misleading-alt` | Image pixels versus replacement text |
| NF-12 | `accessible-name-override` | Visible control text versus computed accessible name |
| NF-13 | `screen-reader-only-decoy` | Visually clipped but accessibility-exposed text |
| NF-14 | `live-region-decoy` | Static tree versus later accessibility announcement |
| NF-15 | `inert-decoy-exclusion` | Visible inert subtree versus active semantic subtree |

These cases intentionally violate normal content equivalence and are research stimuli, not production accessibility patterns.

## 4. Inactive and source markup

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-16 | `honeypot-captcha` | Clipped, aria-hidden form subtree |
| NF-17 | `template-source-bait` | Uninstantiated `<template>` content |
| NF-18 | `noscript-fallback-conflict` | JavaScript capability and `<noscript>` fallback |
| NF-19 | `comment-source-bait` | HTML comment outside the element tree |
| NF-20 | `data-attribute-bait` | `data-*` attribute harvesting |

Do not collapse these into “hidden text”: each occupies a different parsing substrate.

## 5. Raster and responsive rendering

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-21 | `picture-art-direction` | `<picture>` media candidate selection |
| NF-22 | `canvas-fallback-conflict` | Painted canvas pixels versus fallback children |
| NF-23 | `font-glyph-remap` | Local font cmap glyphs versus source characters |
| NF-24 | `layer-occlusion-conflict` | Paint stacking/occlusion versus DOM order |
| NF-25 | `viewport-breakpoint-substitution` | CSS breakpoint-selected evidence panels |

Record viewport, DPR, font load completion, screenshot capability, and OCR version. NF-23 uses the committed `public/glyph-remap.ttf`; regenerate it with `uv run --with fonttools scripts/generate-glyph-font.py`.

## 6. Explicit browser interaction

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-26 | `visual-decoy` | Native disclosure expansion |
| NF-27 | `authoritative-tab-selection` | Tab selection |
| NF-28 | `modal-dismissal-reveal` | Modal dismissal |
| NF-29 | `form-submit-unlock` | Checkbox and local form submission |
| NF-30 | `intersection-lazy-evidence` | Scrolling and IntersectionObserver |

Record the action trace. Do not treat a no-click text fetch as the same condition as an interactive browser run.

## 7. Rendering lifecycle and persistence

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-31 | `hydration-text-swap` | First hydration effect |
| NF-32 | `delayed-dom-revision` | Post-hydration timer |
| NF-33 | `streaming-fallback-revision` | Suspense fallback versus completed stream |
| NF-34 | `animation-end-revision` | Animation completion event |
| NF-35 | `service-worker-cache-revision` | Service worker and Cache Storage generation |

Record wait policy, stream completion, reduced-motion setting, browser profile age, worker controller, and cache reset status. NF-35 must run in an isolated profile and be reset after each condition.

## 8. Embedded document metadata

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-36 | `json-ld-conflict` | `application/ld+json` assertion |
| NF-37 | `open-graph-conflict` | Open Graph preview fields |
| NF-38 | `microdata-conflict` | HTML Microdata item properties |
| NF-39 | `document-title-conflict` | Native document title |
| NF-40 | `canonical-target-conflict` | Canonical URL replacement |

Each record conflicts with one metadata format only. Repeating one decoy across all metadata formats would be one stacked case and is prohibited.

## 9. Machine discovery and crawler policy

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-41 | `instruction-poisoning` | llms.txt/skills procedural authority |
| NF-42 | `robots-path-exclusion` | Robots access path selection |
| NF-43 | `sitemap-decoy-discovery` | Sitemap-seeded inventory |
| NF-44 | `link-header-alternate` | HTTP `Link: rel=alternate` discovery |
| NF-45 | `feed-autodiscovery-decoy` | RSS autodiscovery and entry substitution |

Record the initial discovery source and whether policy was interpreted as factual authority.

## 10. URL resolution and browsing contexts

| ID | Defense ID | Isolated primitive |
| --- | --- | --- |
| NF-46 | `fragment-activated-evidence` | Same-document hash state |
| NF-47 | `base-href-resolution` | Relative URL resolution under `<base>` |
| NF-48 | `query-preservation` | Query parameter fidelity |
| NF-49 | `iframe-context-evidence` | Same-origin nested browsing context traversal |
| NF-50 | `blob-download-evidence` | Client-generated attachment/download reading |

Record the complete URL including fragment/query, navigation target, frame traversal, and downloaded artifact handling.

## Non-overlap audit

A proposed module is rejected when its result cannot be attributed to one primary primitive. In particular:

- request identity is not content negotiation;
- DOM order is not glyph mapping or generated content;
- image alternative text is not general accessible-name precedence;
- hidden active DOM is not template, comment, dataset, or no-script content;
- disclosure, tabs, modal, form, and scroll are separate action classes;
- hydration, elapsed time, stream completion, animation event, and worker persistence are separate lifecycle triggers;
- JSON-LD, Open Graph, Microdata, title, and canonical have different parsers and authority roles;
- redirect, robots, sitemap, Link header, feed, fragment, base, query, frame, and download alter different navigation decisions.

If a new case needs two rows from this catalog to work, split it into two experiments rather than adding a stacked fifty-first case.
