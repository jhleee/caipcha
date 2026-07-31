# Module Authoring

## Invariants

1. All facts and identities are synthetic.
2. A mission has one expected value and one tracked decoy.
3. Public metadata never contains either value.
4. Reference values live only in `registry.server.ts`, which imports `server-only`.
5. The browser-facing score response contains only `correct`, `decoy`, or `incorrect` plus generic prose.
6. Each case isolates one primary defense mechanism.

## Add or replace a module

The core catalog is fixed at 50 cases. Prefer replacing or versioning a case over silently adding a fifty-first row; a count change alters longitudinal benchmark comparability.

1. Add browser-safe metadata and a stable ID/slug to `public-missions.ts`.
2. Add a globally unique expected/decoy pair to `registry.server.ts`.
3. Create or update one family module in `src/defenses/`. Accept `{ expected, decoy, mission, query }`; do not import the registry from a client component.
4. Extend `DefenseKind`, `DefenseRenderer`, and `rendererDefenseKinds` together.
5. Add support routes only when the isolated primitive requires them (`artifacts`, `machine-mirrors`, service worker, metadata, robots, sitemap, feed, or response headers).
6. Ensure sitemap and RSS behavior matches the case rather than accidentally stacking another discovery mechanism.
7. Write a clear question that names the controlling source and expected answer shape.
8. Verify expected, decoy, and unrelated classifications through the API, then verify all 50 record routes.
9. Inspect generated client chunks so expected values are absent from benchmark UI JavaScript.
10. Update `Defense-Catalog.md` and document threat model, target representation, accessibility exception, and known bypasses.

## Design quality

A good module is diagnosable, not merely tricky. Keep visual appearance credible, but preserve a disclosed research boundary in the site footer and documentation. Do not use real brands, credentials, personal data, or consequential facts.
