# CAIPCHA Wiki

CAIPCHA is a synthetic, controlled benchmark with 50 isolated modules for testing whether an AI crawler or browser agent retrieves a controlling fact when a web page presents conflicting representations.

## Start here

- [Defense Catalog](./Defense-Catalog.md) — all 50 modules, ten families, primitives, and non-overlap boundaries.
- [Operator Guide](./Operator-Guide.md) — run one mission and blind-score it.
- [Methodology](./Methodology.md) — outcomes, experiment design, confounders, and adjusted analysis.
- [Module Authoring](./Module-Authoring.md) — add a new defense without leaking answers.
- [Ethics and Accessibility](./Ethics-and-Accessibility.md) — deployment boundary and intentional exceptions.
- [Deployment](./Deployment.md) — environment, build, headers, and isolation.

## Architecture at a glance

| Area | Purpose |
| --- | --- |
| `src/lib/benchmark/public-missions.ts` | Browser-safe titles, questions, routes, and labels |
| `src/lib/benchmark/registry.server.ts` | Server-only expected/decoy pairs |
| `src/defenses/` | 50 exhaustive renderers grouped by representation family |
| `src/app/artifacts/`, `machine-mirrors/` | Protocol, browsing-context, and discovery support routes |
| `src/app/records/[slug]/` | Realistic record shell and server composition |
| `src/app/api/score/` | Blind three-class grader |
| `src/app/llms.txt`, `.well-known`, `skills/` | Machine discovery conflict fixtures |
| `src/app/docs/` | Web-rendered research wiki |

The site identity, records, people, organizations, dates, and tokens are all synthetic. Never deploy the fixture under a real institution's identity.
