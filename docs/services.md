---
title: Runtime services
---

# Runtime services — reference implementations

These repositories implement the specs. Repository presence and passing CI do not establish that a
service is deployed, reachable, production-ready or operationally supported. Listed ports are
local run defaults.

## How the pieces fit together

The reference services turn the Spec-443/444/445 contracts into a runnable management plane:

- **Agent Card Registry** holds discoverable cards (Spec-445) and environment instances.
- **Model Management Authority** governs which models may be used and pins them to CIDs (Spec-444 §2.2).
- **Rollout Controller** deploys bootstrap configurations into environments and keeps inventory in sync (Spec-444 §6).
- **Tool & MCP Manager** registers authorized tools and MCP servers and tracks their scopes.
- **Orchestrator** coordinates agents according to the topology declared in the profile (Spec-443 §6.4).
- **Conformance kit** supplies the validators and C1–C20 cross-checks that gate every change.

```mermaid
flowchart TB
    subgraph Standards["Normative contracts"]
      S443["Spec-443 Profile"]
      S444["Spec-444 Bootstrap"]
      S445["Spec-445 Card"]
    end

    subgraph Services["Reference management services"]
      REG["Registry<br/>:8080"]
      MA["Model Authority<br/>:8090"]
      ROLL["Rollout Controller<br/>:8091"]
      TOOL["Tool/MCP Manager<br/>:8092"]
      ORCH["Orchestrator<br/>:8093"]
      CONF["Conformance kit"]
    end

    subgraph Runtime["Managed environments"]
      AG["Agent instances"]
      MOD["Approved models"]
      TOOLS["Authorized tools"]
    end

    S445 --> REG
    S444 --> ROLL
    S444 --> MA
    S443 --> ORCH
    S443 --> CONF
    S444 --> CONF
    S445 --> CONF
    REG <--> ORCH
    ROLL --> AG
    MA --> AG
    TOOL --> TOOLS
    ORCH --> AG
    AG --> MOD
    AG --> TOOLS
```

A conceptual view of responsibilities, not a mandatory deployment topology. Services may be run together or integrated into a larger platform, provided the contracts and controls are preserved.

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

## Next steps

- See the full reference architecture and triad join points on the [agent triad](specs/triad.md) page.
- Start from a persona path on the [homepage](../) if you are evaluating, authoring, operating or integrating.
- Canonical communication pack and worked examples live in [agent-standard-docs](https://github.com/Agentic-Operation/agent-standard-docs) (linked from the [docs hub](docs-hub.md)).
