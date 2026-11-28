---
title: Spec authors & contributors
---

# Spec authors & contributors

You are defining, authoring or evolving the agent management contracts: Spec-443 profiles,
Spec-444 bootstrap configurations, Spec-445 discovery cards, and the conformance machinery that
holds the triad together.

## What to read first

1. [The agent triad](../specs/triad.md) — how the three contracts join and what conformance means.
2. The audience one-pagers in [agent-standard-docs](https://github.com/Agentic-Operation/agent-standard-docs/tree/main/communication):
   [01 define](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/01-define-your-agent.md) ·
   [02 onboard](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/02-onboard-your-agent.md) ·
   [03 source and discover](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/03-source-and-discover.md) ·
   [04 administer](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/04-administer-your-agent.md).
3. [Worked example walkthrough](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/09-worked-example-walkthrough.md) — a full triad artifact set end to end.

## Repos that matter

| Repo | Why |
|---|---|
| [agent-profile-management](https://github.com/Agentic-Operation/agent-profile-management) | Spec-443: normative spec, schemas, `spec443 lint/publish` CLI, worked examples |
| [agent-bootstrap-management](https://github.com/Agentic-Operation/agent-bootstrap-management) | Spec-444: declarative YAML bootstrap, per-environment overrides, `spec444` CLI |
| [agent-discovery-card](https://github.com/Agentic-Operation/agent-discovery-card) | Spec-445: card schema (additive over A2A), registry API, `spec445` CLI |
| [agent-conformance](https://github.com/Agentic-Operation/agent-conformance) | Canonical validators, cross-check C1–C20, CI gate templates |
| [agent-standard-docs](https://github.com/Agentic-Operation/agent-standard-docs) | Canonical comms pack, glossary, FAQ, architecture diagrams |

## Quickstart

1. Pick the spec that matches your verb: **Define** → Spec-443, **Onboard** → Spec-444,
   **Source** → Spec-445.
2. Follow the quickstart in the repo's `docs/guides/` (e.g.
   [quickstart-author-a-profile](https://github.com/Agentic-Operation/agent-profile-management/blob/main/docs/guides/quickstart-author-a-profile.md))
   and the worked example under `examples/loyalty-agent/`.
3. Validate locally with the conformance kit validators, then open a **draft PR** on the branch
   convention `vibe/<slug>-…` (see each repo's `CONTRIBUTING.md`).

## Key concepts you will hit

- **Join keys:** shared identity fields (`id`, `uuid`, `version`, `provider`, CID,
  `integrity_wrapper`) and string-equality skill IDs (`TMF-OASF <n>` / `TMF-GB1033 F-xxxx`).
- **Three-stage validation:** pre-commit (schema + secret scan) → CI gate (schema + C1–C20 + tests)
  → runtime (signature verified against the declared transparency log).
- **Classification:** autonomy L1–L5 (IG1412), agency class, automation role, mobility,
  ODA relationship — carried on all three artifacts.
