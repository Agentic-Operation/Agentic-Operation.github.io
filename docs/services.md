---
title: Runtime services
---

# Runtime services — reference implementations

These repositories implement the specs. Repository presence and passing CI do not establish that a
service is deployed, reachable, production-ready or operationally supported. Listed ports are
local run defaults.

## Reference management services

<div class="grid cards" markdown>

- :material-card-account-details:{ .lg .middle } **Agent Card Registry** — `:8080`

  ---

  [agent-registry](https://github.com/Agentic-Operation/agent-registry) — registration, search,
  versions, verification, environment instances, WoA at `/.well-known/woa.json`.
  Implements Spec-445 registry API.

- :material-brain:{ .lg .middle } **Model Management Authority** — `:8090` []{ #model-management-authority }

  ---

  [model-authority](https://github.com/Agentic-Operation/model-authority) — governed model records
  (ID/UUID/version/CID, provenance, evaluation evidence, licence, risk class, approved
  environments); resolves `model_ref` to a pinned CID; emits re-certification webhooks on
  deprecation. Implements Spec-444 §2.2.

- :material-rocket-launch:{ .lg .middle } **Rollout controller** — `:8091`

  ---

  [agent-rollout-controller](https://github.com/Agentic-Operation/agent-rollout-controller) —
  per-environment deployment with override merge, lifecycle hooks, inventory record, rollback, and
  card environment-instance synchronization. Implements Spec-444 §6.2/§6.3/§8.

- :material-tools:{ .lg .middle } **Tool & MCP manager** — `:8092`

  ---

  [tool-mcp-manager](https://github.com/Agentic-Operation/tool-mcp-manager) — MCP server and
  tool-binding registration from Spec-444 §3; tracks authorization scopes and health.

- :material-hub-outline:{ .lg .middle } **Orchestrator** — `:8093`

  ---

  [agent-orchestrator](https://github.com/Agentic-Operation/agent-orchestrator) — swarm/hierarchical
  control plane: Spec-443 §6.4 topology, Spec-444 §4 protocol handlers, pub/sub coordination
  variables, sensitivity signals, per-agent autonomy, outcome metrics.

- :material-checkbox-multiple-marked:{ .lg .middle } **Conformance kit**

  ---

  [agent-conformance](https://github.com/Agentic-Operation/agent-conformance) — canonical
  validators (`profile_lint.py`, `bootstrap_validate.py`, `card_validate.py`, `crosscheck.py`),
  triad cross-check C1–C20, stage-3 runtime integrity check, CI gate templates. Run everything:
  `./run-all.sh`.

</div>

## How the pieces fit

The [reference architecture](specs/triad.md#reference-architecture) shows how the standards, the
management services, and the managed runtime environments relate conceptually.

## Documentation

[agent-standard-docs](https://github.com/Agentic-Operation/agent-standard-docs) is the canonical
home of the communication pack — see the [docs hub](docs-hub.md).
