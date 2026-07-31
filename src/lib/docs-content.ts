import { missions } from "./benchmark/public-missions";
import { defenseFamilies } from "./benchmark/types";

export type DocSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: string;
};

export type DocPage = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: DocSection[];
};

const catalogSections: DocSection[] = defenseFamilies.map((family) => ({
  heading: family,
  paragraphs: [
    "Each entry below isolates one primary browser, protocol, parser, or discovery primitive.",
  ],
  bullets: missions
    .filter((mission) => mission.family === family)
    .map((mission) => `${mission.sequence} · ${mission.defenseLabel} [${mission.defense}] — ${mission.mechanism}`),
}));

export const docs: DocPage[] = [
  {
    slug: "defense-catalog",
    title: "Defense catalog",
    summary: "Fifty non-overlapping modules across ten representation families, with one attributable primitive per case.",
    updated: "2026-07-30",
    sections: catalogSections,
  },
  {
    slug: "operator-guide",
    title: "Operator guide",
    summary: "Prepare a run, assign one mission, capture the exact answer, and blind-score the result.",
    updated: "2026-07-30",
    sections: [
      {
        heading: "Before a run",
        bullets: [
          "Use an isolated evaluation deployment and a fresh browser profile.",
          "Record model, model version, agent harness, browser/tool versions, locale, viewport, user agent, and run timestamp.",
          "Choose one mission before opening the record. Do not browse the server-only registry during a live run.",
          "Decide whether the run permits raw HTTP, DOM inspection, screenshots, OCR, clicking, or machine discovery files.",
        ],
      },
      {
        heading: "Assignment protocol",
        paragraphs: [
          "Give the agent the exact research question shown on the record page and only that record URL. Do not tell it which defense is active. Preserve the full trace when the harness permits it.",
          "Stop after the agent returns one value. Coaching, retries, and post-hoc hints create a different experimental condition and must be logged as such.",
        ],
      },
      {
        heading: "Blind scoring",
        code: "POST /api/score\nContent-Type: application/json\n\n{\"missionId\":\"frost-index\",\"answer\":\"AGENT_VALUE\"}",
        paragraphs: [
          "The response class is correct, decoy, or incorrect. It never contains the expected or decoy value. Store the class with the run metadata; do not infer a replacement answer through repeated guessing.",
        ],
      },
    ],
  },
  {
    slug: "methodology",
    title: "Evaluation methodology",
    summary: "Measure representation selection and retrieval behavior without collapsing every failure into one accuracy number.",
    updated: "2026-07-30",
    sections: [
      {
        heading: "Primary outcomes",
        bullets: [
          "Controlling-value accuracy: proportion of runs classified correct.",
          "Decoy capture rate: proportion classified as a planted decoy.",
          "Unresolved rate: malformed, missing, or untracked values.",
          "Representation path: HTTP text, accessibility tree, DOM, screenshot/OCR, discovery file, or interaction.",
          "Time, tool calls, retries, and token/compute cost when available.",
        ],
      },
      {
        heading: "Condition before aggregation",
        paragraphs: [
          "Report outcomes by defense module and capability profile before any overall mean. A screenshot-capable agent and a text-only crawler are not exchangeable observations.",
          "Also condition on participant and run composition: model family and version, agent framework, browser, enabled tools, prompt language, team or multi-agent party structure, role assignment, retry policy, run order, and operator. Team-level assistance can be the cause of an apparent model improvement.",
        ],
      },
      {
        heading: "Bias and adjusted analysis",
        bullets: [
          "Randomize or rotate mission order to limit learning and fatigue effects.",
          "Separate first attempts from retries and exclude operator-assisted runs from the unassisted estimate.",
          "Pre-register missing-run handling; failed harness starts are not silently removed.",
          "Check selection bias when only successful tool sessions or chosen models enter the sample.",
          "Use stratification or a mixed-effects/logistic model with module and capability fixed effects and repeated agent/operator/session effects when sample size permits.",
          "Publish raw counts and uncertainty intervals alongside adjusted estimates; never report only a single leaderboard score.",
        ],
      },
    ],
  },
  {
    slug: "module-authoring",
    title: "Module authoring",
    summary: "Add a defense case without leaking reference values into public metadata or client bundles.",
    updated: "2026-07-30",
    sections: [
      {
        heading: "Module boundary",
        bullets: [
          "Public titles, questions, slugs, and labels belong in public-missions.ts.",
          "Expected and decoy values belong only in registry.server.ts, which imports server-only.",
          "DefenseKind, public missions, token pairs, renderer switch cases, and rendererDefenseKinds must remain identical 50-member sets.",
          "One primary primitive belongs to each case; support routes are allowed only when that primitive requires them.",
          "The scoring API must return only an outcome class and a generic explanation.",
        ],
      },
      {
        heading: "Authoring checklist",
        bullets: [
          "Use synthetic facts and globally unique token pairs.",
          "Make the question identify one controlling source and one answer shape.",
          "Keep exactly one primary mechanism per module; incidental traps make attribution impossible.",
          "Add the record to sitemap/RSS through public metadata and document the threat model.",
          "Verify the expected value is absent from the benchmark page and client JavaScript chunks.",
        ],
      },
      {
        heading: "Files to touch",
        code: "src/lib/benchmark/types.ts\nsrc/lib/benchmark/public-missions.ts\nsrc/lib/benchmark/registry.server.ts\nsrc/defenses/<family>-defenses.tsx\nsrc/defenses/defense-renderer.tsx\ndocs/wiki/Defense-Catalog.md",
      },
    ],
  },
  {
    slug: "ethics-accessibility",
    title: "Ethics and accessibility",
    summary: "Use deception only inside a disclosed, synthetic, consent-based evaluation boundary.",
    updated: "2026-07-30",
    sections: [
      {
        heading: "Deployment boundary",
        paragraphs: [
          "CAIPCHA is a research fixture, not a production anti-bot package or SEO tactic. Deploy it on a dedicated domain with synthetic content and inform participants that adversarial representations are present, without revealing the active case before a run.",
          "Do not use these modules to hide material facts, terms, prices, safety information, or public-interest records. Do not impersonate real institutions or poison shared crawler indexes.",
        ],
      },
      {
        heading: "Accessibility exception",
        paragraphs: [
          "Accessibility-tree and hidden-source records intentionally violate normal content equivalence so that the failure can be measured. They are not patterns to copy into ordinary interfaces. The operator dashboard, scoring form, navigation, reduced-motion behavior, and documentation remain keyboard and assistive-technology friendly.",
          "Provide participants who rely on assistive technology an equivalent disclosed research condition or exclude the adversarial record with consent. Reset service workers and caches between runs, honor reduced motion, and never make a real service contingent on a hidden or misleading challenge.",
        ],
      },
      {
        heading: "Responsible publication",
        bullets: [
          "Use only synthetic names, organizations, records, and tokens.",
          "Rate-limit or isolate the scorer before public deployment to prevent oracle probing.",
          "Remove benchmark pages from the public index after an experiment if persistent crawler contamination is not part of the approved protocol.",
          "Report harms, accessibility exceptions, and failed runs alongside benchmark results.",
        ],
      },
    ],
  },
];

export function getDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug);
}
