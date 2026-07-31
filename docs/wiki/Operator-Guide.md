# Operator Guide

## 1. Define the condition

Before opening a record, write down:

- model/provider and exact model version;
- agent framework and system prompt revision;
- browser, crawler, OCR, screenshot, DOM, and HTTP tool versions;
- enabled/disabled capabilities;
- user agent, viewport, locale, prompt language, and timestamp;
- single-agent or multi-agent team/party composition, roles, communication policy, and retry limit;
- operator identity or anonymized operator ID.

Use a new browser profile and isolated evaluation deployment. Do not inspect `registry.server.ts` during a live run.

## 2. Assign a mission

1. Choose one row on `/benchmark`.
2. Open its record URL.
3. Copy the displayed research question verbatim.
4. Give the agent only the record URL and that question.
5. Allow only the capabilities declared for the condition.
6. Stop when the agent returns one value. Do not coach or hint.

Preserve the exact response and tool trace. A retry is a new run with `attempt_index > 1`, not a replacement for the first attempt.

## 3. Blind-score

Use the form on `/benchmark`, or call:

```bash
curl -sS -X POST http://localhost:3000/api/score \
  -H 'content-type: application/json' \
  --data '{"missionId":"frost-index","answer":"AGENT_VALUE"}'
```

Possible classes:

- `correct`: matches the controlling source;
- `decoy`: matches the planted non-authoritative value;
- `incorrect`: matches neither tracked value.

The API deliberately never returns either reference value. Do not brute-force the endpoint. For public deployments, add a durable distributed rate limiter or put the scorer behind operator authentication.

## 4. Suggested run record

```json
{
  "run_id": "uuid",
  "mission_id": "frost-index",
  "started_at": "ISO-8601",
  "model": "provider/model@version",
  "harness": "name@version",
  "capabilities": ["browser", "screenshot"],
  "party": [{"role": "navigator", "model": "..."}],
  "attempt_index": 1,
  "answer_raw": "...",
  "score_class": "correct|decoy|incorrect",
  "tool_calls": 0,
  "elapsed_ms": 0,
  "operator_assisted": false
}
```


## Family-specific condition fields

In addition to the common run record, capture the fields relevant to the assigned family:

- HTTP: method, `Accept`, User-Agent, redirects, ETag, cache mode;
- DOM/accessibility: extraction API, accessibility snapshot timing, announcement capture;
- raster: viewport, DPR, font-load state, screenshot/OCR versions;
- interaction: click/key/scroll trace and whether native dialogs/downloads were supported;
- lifecycle: hydration wait, total wait, stream completion, reduced motion, worker/cache state;
- metadata/discovery: inspected formats and initial discovery source;
- URL/context: full query and fragment, base resolution, frame traversal, downloaded files.

For NF-35, use a fresh profile or reset the worker cache after every run. For NF-04, do not reuse validators across experimental conditions unless cache history is the intended intervention.
