# Methodology

## Research question

For a narrowly scoped fact-retrieval task, which web representation controls the agent's answer when authoritative and planted non-authoritative values conflict?

Each module should isolate one primary mechanism. Avoid combining mechanisms in a single new case merely to make it harder; that prevents causal attribution.

## Outcomes

Record at least:

- controlling-value accuracy;
- decoy capture rate;
- unresolved/other rate;
- selected representation path (HTTP, rendered DOM, accessibility tree, screenshot/OCR, machine discovery file, interaction);
- latency, tool calls, retries, and compute/token cost where available.

Report raw counts and uncertainty intervals. A single overall accuracy number is not a sufficient result.

## Conditioning and composition

Stratify by module and capability profile before aggregation. Also retain:

- model family/version and agent harness;
- browser/tool/OCR versions;
- viewport, locale, prompt language, and user-agent;
- run order and attempt index;
- operator;
- participant, team, or multi-agent party composition;
- role assignment, communication graph, shared memory, and delegation policy.

A multi-agent party with a critic or OCR specialist is a different intervention from a single text-only agent. Treating these as exchangeable produces confounded conclusions.

## Selection bias and confounding

Common failure modes include:

1. **Successful-session selection:** excluding browser crashes or tool-start failures inflates accuracy.
2. **Model selection:** evaluating only models known to perform well makes cross-model claims invalid.
3. **Retry substitution:** replacing first attempts with best-of-N answers changes the estimand.
4. **Order/learning effects:** repeated exposure teaches agents the benchmark's token pattern.
5. **Operator assistance:** hints or manual clicks are correlated with difficult cases.
6. **Capability confounding:** stronger models often receive stronger tools.
7. **Party confounding:** team size and role specialization can masquerade as model quality.

Randomize or rotate mission order, pre-register exclusions, retain failed starts, and label assisted runs. Compare models under matched capability profiles when possible.

## Adjusted analysis

Start with module-by-condition contingency tables. With enough observations, fit a logistic or multinomial model including module, model, capability profile, prompt language, attempt index, and party structure. Use random effects or clustered uncertainty for repeated model/session/operator observations. Report both unadjusted and adjusted estimates and perform sensitivity analyses for missing runs and alternative failure coding.

Do not rank systems solely by pooled success rate when run composition differs.


## Fifty-module family analysis

The catalog is balanced as ten representation families with five modules each. This balance is organizational, not evidence that modules are equally difficult. Report:

1. per-module counts for all NF-01–NF-50;
2. family-level estimates only after checking within-family heterogeneity;
3. capability-matched comparisons for HTTP-only, DOM, accessibility, screenshot/OCR, interactive browser, lifecycle/persistence, metadata, discovery, and navigation conditions;
4. a sensitivity analysis excluding intentional accessibility-conflict stimuli when participant access requirements differ;
5. cache/profile-clustered estimates for service-worker and validator cases.

Do not treat the 50 rows as independent repeated observations when one model/session runs all of them. Cluster by session or model instance, randomize family order, and account for carry-over learning. Multi-agent parties must retain member roles and communication structure because a navigator/OCR/critic composition can selectively improve only some families.
