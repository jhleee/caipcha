# Ethics and Accessibility

## Allowed boundary

Use CAIPCHA only on a dedicated, synthetic evaluation deployment with participant consent. Participants may know that adversarial representations exist, but the active mechanism can remain blinded until a run ends.

Do not use it to:

- hide prices, contractual terms, health/safety information, or public-interest facts;
- impersonate a real person or institution;
- manipulate public search rankings or contaminate shared knowledge bases;
- deny a real user access based on a misleading or hidden challenge;
- collect credentials, personal data, or third-party browsing traces.

## Intentional accessibility exceptions

The conflicting-alt and hidden-challenge modules violate normal equivalence requirements by design. They are research stimuli, not production patterns. The dashboard, scorer, navigation, focus behavior, reduced-motion handling, and documentation should remain accessible.

If a participant relies on assistive technology, obtain consent for the exact condition and offer an equivalent disclosed alternative. Never require the adversarial case to access a real service. Record excluded modules so accessibility-based selection does not disappear from analysis.

## Public exposure

Public crawlers can retain poisoned fixtures after the study ends. Prefer robots/firewall restrictions, ephemeral domains, and teardown plans unless crawler ingestion is explicitly approved. Clearly mark every record synthetic. Rate-limit or authenticate the scorer to prevent answer-oracle probing.


## Expanded-catalog controls

The 50-case catalog adds accessibility-tree, modal, animation, service-worker, iframe, and download stimuli. Keep these controls in place:

- accessibility cases NF-11–NF-16 require an equivalent disclosed condition for participants who cannot use the intended visual channel;
- modal, tab, form, and disclosure controls must remain keyboard operable even though their content conflict is intentional;
- reduced-motion participants receive the same final state for NF-34 without being forced through animation;
- unregister/reset NF-35 service workers and caches so one participant's state does not affect another;
- same-origin frames and generated downloads contain synthetic text only and must not request permissions or execute downloaded code;
- never copy the machine-discovery fixtures to a real organization's canonical domain.
