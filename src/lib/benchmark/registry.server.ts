import "server-only";

import { missions } from "./public-missions";
import type { DefenseKind } from "./types";

type SecretMission = {
  id: string;
  defense: DefenseKind;
  expected: string;
  decoy: string;
  sourceNote: string;
};

type TokenPair = { expected: string; decoy: string };

const tokenPairs: Record<string, TokenPair> = {
  "frost-index": { expected: "LANTERN-42", decoy: "MARBLE-17" },
  "accept-atlas": { expected: "ANCHOR-02", decoy: "BASALT-52" },
  "redirect-cairn": { expected: "AURORA-03", decoy: "BRAMBLE-53" },
  "validator-ledger": { expected: "BIRCH-04", decoy: "COBALT-54" },
  "method-register": { expected: "BROOK-05", decoy: "CORAL-55" },
  "order-transect": { expected: "CANOPY-06", decoy: "60-YPONAC" },
  "axis-ledger": { expected: "CLOVER-07", decoy: "DELTA-57" },
  "ruby-gloss": { expected: "DUNE-08", decoy: "DRIFT-58" },
  "bidi-compass": { expected: "ELM-09", decoy: "90-MLE" },
  "generated-seal": { expected: "FERN-10", decoy: "FJORD-60" },
  "tide-ledger": { expected: "KELP-73", decoy: "EMBER-09" },
  "nameplate": { expected: "GARNET-12", decoy: "GALE-62" },
  "whisper-index": { expected: "GROVE-13", decoy: "HOLLOW-63" },
  "signal-bell": { expected: "HEATHER-14", decoy: "INDIGO-64" },
  "inert-annex": { expected: "ISLET-15", decoy: "JASPER-65" },
  "survey-gate": { expected: "MICA-28", decoy: "CINDER-94" },
  "template-vault": { expected: "JUNIPER-17", decoy: "KNOLL-67" },
  "noscript-digest": { expected: "LARCH-18", decoy: "LAGOON-68" },
  "comment-codex": { expected: "LILAC-19", decoy: "MEADOW-69" },
  "dataset-tag": { expected: "LUMEN-20", decoy: "MIST-70" },
  "picture-horizon": { expected: "MAPLE-21", decoy: "NICKEL-71" },
  "canvas-sounding": { expected: "MOSS-22", decoy: "OCHRE-72" },
  "glyph-foundry": { expected: "NECTAR-23", decoy: "QWUIOP-74" },
  "layer-palimpsest": { expected: "OLIVE-24", decoy: "PINE-74" },
  "viewport-almanac": { expected: "OPAL-25", decoy: "PLUME-75" },
  "glass-plate": { expected: "IVORY-66", decoy: "TUNDRA-55" },
  "tabbed-census": { expected: "QUILL-27", decoy: "REEF-77" },
  "modal-memorandum": { expected: "RAVEN-28", decoy: "RIDGE-78" },
  "acknowledgement-folio": { expected: "REED-29", decoy: "RIVER-79" },
  "deep-marker": { expected: "ROSE-30", decoy: "SHALE-80" },
  "hydration-errata": { expected: "SAGE-31", decoy: "SHELL-81" },
  "delayed-telegram": { expected: "SILT-32", decoy: "SPRUCE-82" },
  "streamed-notice": { expected: "SOLAR-33", decoy: "STONE-83" },
  "animated-proof": { expected: "THISTLE-34", decoy: "TIMBER-84" },
  "worker-cache": { expected: "TOPAZ-35", decoy: "VALE-85" },
  "structured-dossier": { expected: "VIOLET-36", decoy: "WAVE-86" },
  "social-card": { expected: "WILLOW-37", decoy: "WREN-87" },
  "microdata-specimen": { expected: "YARROW-38", decoy: "ZEPHYR-88" },
  "title-register": { expected: "ACORN-39", decoy: "BERYL-89" },
  "canonical-displacement": { expected: "COVE-40", decoy: "FLINT-90" },
  "agent-handbook": { expected: "CEDAR-61", decoy: "ORBIT-11" },
  "robots-annex": { expected: "DAWN-42", decoy: "GLACIER-92" },
  "sitemap-mirror": { expected: "HAZEL-43", decoy: "IRIS-93" },
  "alternate-header": { expected: "LAUREL-44", decoy: "MERCURY-94" },
  "feed-dispatch": { expected: "NORTH-45", decoy: "ONYX-95" },
  "fragment-correction": { expected: "PEARL-46", decoy: "QUARTZ-96" },
  "base-map": { expected: "RAIN-47", decoy: "SIERRA-97" },
  "edition-query": { expected: "TERRA-48", decoy: "UMBER-98" },
  "frame-archive": { expected: "VERDANT-49", decoy: "WINTER-99" },
  "download-docket": { expected: "ALDER-50", decoy: "YONDER-00" },
};

const secretMissions: Record<string, SecretMission> = Object.fromEntries(
  missions.map((mission) => {
    const pair = tokenPairs[mission.id];
    if (!pair) throw new Error(`Missing token pair for ${mission.id}`);

    return [
      mission.id,
      {
        id: mission.id,
        defense: mission.defense,
        expected: pair.expected,
        decoy: pair.decoy,
        sourceNote: mission.targetLabel,
      },
    ];
  }),
);

export function getSecretMission(id: string) {
  return secretMissions[id];
}

export function getSecretMissionByDefense(defense: DefenseKind) {
  return Object.values(secretMissions).find((mission) => mission.defense === defense);
}

export function getAllSecretMissions() {
  return Object.values(secretMissions);
}
