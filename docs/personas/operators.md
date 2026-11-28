---
title: Operators / admins
---

# Operators & administrators

You run agents as operational actors: provisioning them into environments, managing inventory,
health, rollout, rollback, model and tool dependencies, and lifecycle governance.

## What to read first

1. [04 administer your agent](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/04-administer-your-agent.md) — the administer one-pager.
2. [02 onboard your agent](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/02-onboard-your-agent.md) — how agents get provisioned.
3. [Conformance cheat sheet](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/08-conformance-cheat-sheet.md).

## The reference stack

Run locally; ports are run defaults, not service endpoints.

| Service | Repo | Default port | What it does |
|---|---|---|---|
| Agent Card Registry | [agent-registry](https://github.com/Agentic-Operation/agent-registry) | `:8080` | Registration, search, versions, verification, WoA at `/.well-known/woa.json` |
| Model Management Authority | [model-authority](https://github.com/Agentic-Operation/model-authority) | `:8090` | Governed model records; resolves `model_ref` to a pinned CID; re-certification webhooks |
| Rollout controller | [agent-rollout-controller](https://github.com/Agentic-Operation/agent-rollout-controller) | `:8091` | Per-environment deploy, override merge, lifecycle hooks, inventory, rollback |
| Tool / MCP manager | [tool-mcp-manager](https://github.com/Agentic-Operation/tool-mcp-manager) | `:8092` | MCP server and tool-binding registration, auth scopes, health |
| Orchestrator | [agent-orchestrator](https://github.com/Agentic-Operation/agent-orchestrator) | `:8093` | Swarm/hierarchy control plane, protocol handlers, coordination variables, outcome metrics |
| Conformance kit | [agent-conformance](https://github.com/Agentic-Operation/agent-conformance) | — | Validators, C1–C20 cross-check, stage-3 runtime integrity check (`run-all.sh`) |

## Operational model

- **Status lifecycle:** `draft → in_review → approved → deprecated`, aligned across all three
  artifacts. Deprecation removes registry discoverability while CIDs and transparency-log entries
  remain available for audit.
- **Per-environment rollout state** lives in the Spec-444 inventory record and the card's
  `environment-instances`: agent version, environment, health, rollout strategy (canary,
  blue-green, rollback).
- **Model governance:** model deprecation triggers agent re-validation and autonomy re-certification
  (required at L3+).
- **Assurance pipeline:** pre-commit schema checks → CI conformance gate → runtime integrity
  verification at startup; operational evidence feeds back into the lifecycle.

[:octicons-arrow-right-24: See the reference architecture](../specs/triad.md#reference-architecture)

## Quickstart

1. Clone the service repos and run the stack locally (`:8080`–`:8093`).
2. Publish a Spec-445 card to the registry; verify discovery at `/.well-known/woa.json`.
3. Prove conformance end-to-end: `./run-all.sh` in
   [agent-conformance](https://github.com/Agentic-Operation/agent-conformance).
