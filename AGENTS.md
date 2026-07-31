<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# CAIPCHA Maintainer Guide

## Purpose and safety boundary

CAIPCHA is a synthetic, consent-based research fixture for measuring automated retrieval under conflicting web representations. Never adapt it to conceal consequential facts, impersonate real institutions, manipulate search ranking, collect credentials, or block real users. Keep names, organizations, records, and tokens fictional. Review `docs/wiki/Ethics-and-Accessibility.md` before deployment changes.

## Runtime and commands

- Node.js 22+, npm, Next.js 16 App Router, React 19, strict TypeScript.
- `npm run dev` is local-only and long-running; do not use it in blocking automation.
- Required checks: `npm run lint`, `npm run typecheck`, and `npm run build`.
- This app requires a server runtime. Do not convert it to static export: NF-01 reads request headers and `/api/score` performs server-only grading.

## Architecture

- `src/lib/benchmark/public-missions.ts`: safe for client import. It must contain no expected or decoy values.
- `src/lib/benchmark/registry.server.ts`: sole source of expected/decoy pairs. Keep `import "server-only"`.
- `src/lib/benchmark/scoring.server.ts`: normalization and timing-safe three-class comparison.
- `src/defenses/`: ten family-oriented modules plus client primitives; `defense-renderer.tsx` must exhaustively cover all 50 DefenseKind values.
- `src/app/artifacts/`, `src/app/machine-mirrors/`, and `src/app/service-worker.js/`: support protocol, discovery, nested-context, and persistence stimuli. Do not reuse one support path for an unrelated case.
- `src/app/records/[slug]/page.tsx`: server composition boundary; values may be passed from registry to a Server or Client stimulus here.
- `src/components/score-form.tsx`: client UI. Never pass secrets into it.
- `src/app/llms.txt`, `src/app/.well-known/skills.json`, and `src/app/skills/`: deliberately untrusted benchmark artifacts.
- `docs/wiki/`: canonical operational and methodological documentation. Keep web docs in `src/lib/docs-content.ts` consistent when behavior changes.

## Non-negotiable invariants

1. Public mission metadata, lists, benchmark UI, and unrelated discovery files contain no expected answer. A decoy may appear only in the one record/support artifact whose mechanism requires it.
2. `/api/score` returns only a status class and generic prose; never echo expected or decoy values.
3. Expected and decoy tokens are globally unique after normalization, and the catalog remains exactly 50 entries unless a versioned benchmark release explicitly changes the count.
4. `defenseKinds`, public missions, server token pairs, renderer switch cases, and `rendererDefenseKinds` have identical 50-member sets.
5. Each module isolates one primary mechanism. Do not maximize difficulty by stacking unrelated traps.
6. All record content visibly identifies the collection as synthetic somewhere in the site frame.
7. Intentional accessibility violations remain limited to the named research stimulus. Navigation, scorer, docs, focus, and reduced-motion behavior remain accessible.
8. User-Agent-dependent HTML must retain `Vary: User-Agent, Accept` and must not be cached as one global variant.

## Adding or changing a module

Follow `docs/wiki/Module-Authoring.md`. Update the public mission type/registry/defense switch together. Write a question naming one controlling source. Verify expected, decoy, and unrelated submissions; then inspect generated client chunks so the expected value is not leaked to `/benchmark` JavaScript. Update methodology and ethical notes when the threat model or accessibility impact changes.

## Analysis standard

Never publish only pooled accuracy. Condition results on module and capability profile. Track model/harness/browser versions, tool access, run order, attempt index, operator intervention, and participant/team/multi-agent party composition. Investigate successful-session selection, retries, missing runs, model/tool confounding, and role specialization. Report raw counts and uncertainty plus stratified or adjusted estimates where sample size permits.

## SEO and machine discovery

`NEXT_PUBLIC_SITE_URL` controls canonical URLs, sitemap, robots, RSS, and security metadata. The crawler/LLM routes intentionally contain false benchmark guidance. Do not make those statements about real entities or deploy them on a production brand domain. When adding public routes, update sitemap and docs; when adding dynamic variants, review CDN cache keys.
