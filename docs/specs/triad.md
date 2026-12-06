---
title: The agent triad
---

# The agent triad — Spec-443 / Spec-444 / Spec-445

One AI agent, three contracts. Together they let an organization **define, source, onboard and
administer** AI agents.

## Start here by role

- **Evaluating for the enterprise** → read the table and the first Mermaid diagram below, then the [Evaluators path](../personas/evaluators.md).
- **Authoring or contributing to specs** → start with Spec-443 (Define), then the join keys section, then the [Spec authors path](../personas/spec-authors.md).
- **Operating or administering agents** → focus on Spec-444 (Onboard) + the [Runtime services](../services.md) page, then the [Operators path](../personas/operators.md).
- **Integrating or consuming agents** → start with Spec-445 (Source) and the registry, then the [Consumers path](../personas/consumers.md).

| Spec | Repository | Lifecycle verb | Medium | Question it answers |
|---|---|---|---|---|
| **Spec-443 — AI Agent Profile** | [agent-profile-management](https://github.com/Agentic-Operation/agent-profile-management) | **Define** | Human-readable narrative (Markdown/Word) | What is this agent, what may it do, under what constraints? |
| **Spec-444 — AI Agent Bootstrap** | [agent-bootstrap-management](https://github.com/Agentic-Operation/agent-bootstrap-management) | **Onboard** | Declarative YAML (`bootstrap_profile`) | How is it built, tooled, secured and run? |
| **Spec-445 — AI Agent Card** | [agent-discovery-card](https://github.com/Agentic-Operation/agent-discovery-card) | **Source** | JSON, additive extension of the A2A Agent Card | How do machines discover, verify and call it? |

**Fourth pillar — the [Model Management Authority](../services.md#reference-management-services)**
governs which models an agent may use. Assignment chain: **model → skill binding → agent →
environment instance**.

```mermaid
flowchart TB
    P["Spec-443<br/>AI Agent Profile<br/>Purpose, identity, authority"] <-->|"shared identity<br/>and conformance"| B["Spec-444<br/>AI Agent Bootstrap<br/>Configuration, dependencies, environment"]
    B <-->|"shared identity<br/>and conformance"| C["Spec-445<br/>AI Agent Card<br/>Discovery, interfaces, invocation"]
    P <-->|"shared identity<br/>and conformance"| C
    M["Model Management Authority<br/>Approved model, version, provenance,<br/>evaluation evidence and risk class"] --> B
    M --> P
    G["Conformance and integrity controls<br/>C1-C20 · schema validation · signatures"] --- P
    G --- B
    G --- C
```

## Relationship to TM Forum

Spec-443 / 444 / 445 are successors of TM Forum **TMF443 / TMF444 / TMF445 v1.0.0** (alpha). Each
`Spec-44X` = `TMF44X` + extensions; every extension is mapped to the original in
`spec/annexes/delta-vs-TMF44X.md`. Authority precedence: **IG1412** prevails for the L1–L5
autonomy framework and 8-component agent model; **A2A** prevails for base Agent Card fields; each
`Spec-44X` prevails for its own extensions.

## The join keys that hold the triad together

- **Identity fields** identical across all three artifacts: `id`, `uuid`, `version`, `provider`,
  plus production-bound `content_identifier_cid` (`sha256:...`) and `integrity_wrapper`
  (keyless signing: `signature_type`, `issuer`, `transparency_log`, e.g. Sigstore/Rekor).
- **Skill IDs** are string-equality join keys: `TMF-OASF <number>` / `TMF-GB1033 F-xxxx`.
  The TMF prefix is part of the identifier — never stripped. New skills: `EXTENSION-<proposed-id>`.
- **Companion pointers are bidirectional** (profile ↔ bootstrap ↔ card). A one-way pointer is
  non-conformant.
- The **cross-check validators** in each repo's `conformance-kit/` enforce these joins in CI.

## Classification snapshot (carried on all three artifacts)

`autonomy_level` L1–L5 (L1 Operator, L2 Collaborator, L3 Consultant, L4 Approver, L5 Observer —
IG1412); `agency_class` Agentic AI / Non-Agentic AI (Non-Agentic cannot exceed L2);
`intelligence_class` (Simple Reflex … Utility-Based Learning); `automation_role` Worker / Planner /
Orchestrator Agent; `mobility` Static / Single-Environment / Cross-Environment;
`oda_relationship` Standalone / Agentified ODA Component / ODA-Adjacent (drives conditional data
contracts on the card).

## Three-stage validation (every production-bound artifact)

1. **Pre-commit** — schema validator + secret-leak detector; failure aborts the commit.
2. **CI gate** — schema validator + cross-check validator + test suites; failure blocks merge.
3. **Runtime** — verify the `integrity_wrapper` signature against the declared transparency log at
   agent startup; failure aborts startup.

## Lifecycle verbs → repositories

- **Define → Spec-443 (profile):** classification, scope, operational architecture (8 IG1412
  components, 4-layer memory hierarchy, control flow, interface table), core tasks ↔ skills, data
  ecosystem, coordination, UX & discovery/invocation, security & governance (ODP-EL deontic
  constraints, NIST AI RMF risk mapping, impact radius), performance metrics, deployment.
- **Source → Spec-445 (card) + registry:** discovery at `/.well-known/woa.json`, skill search by
  taxonomy ID, Sigstore integrity verification, sourcing checklist.
- **Onboard → Spec-444 (bootstrap):** runtime targeting, skill bindings, tool & MCP bindings,
  protocol handlers, security/secrets injection, deployment & observability, validation, lifecycle
  hooks — plus per-environment `environments[]` overrides, `model_bindings`, and the
  per-environment deployment/inventory record.
- **Administer → all three:** status lifecycle (draft / in_review / approved / deprecated),
  maintenance plan, model-drift cadence, autonomy-certificate renewal (required at L3+),
  re-validation on any change, per-environment rollout state.

## Multi-agent systems

Coordination posture is one of **Solo / Participates / Orchestrates** ("Orchestrates" requires
`automation_role = Orchestrator Agent`). Coordination protocols: A2A JSON-RPC 2.0, REP, WoA, MCP.
Coordination variables have an explicit publisher and consumer; sensitivity signals are conditional
("If X, then I will Y"). Spec-443 adds a machine-readable **topology block** for swarms/hierarchies;
Spec-445 carries it in the `coordination` object. A mesh has no single autonomy level — each agent
keeps its own L1–L5.

## Reference architecture

```mermaid
flowchart TB
    subgraph Standards["Normative contracts and governance"]
      S443["Spec-443<br/>Agent Profile"]
      S444["Spec-444<br/>Agent Bootstrap"]
      S445["Spec-445<br/>Agent Card"]
      MA["Model Management Authority"]
      CONF["Agent Conformance<br/>schemas · C1-C20 · CI gates"]
    end

    subgraph Services["Reference management services"]
      REG["Agent Registry<br/>register · search · verify"]
      ROLL["Agent Rollout Controller<br/>deploy · inventory · rollback"]
      TOOL["Tool / MCP Manager<br/>tool bindings · scopes · health"]
      ORCH["Agent Orchestrator<br/>coordination · topology · outcomes"]
    end

    subgraph Runtime["Managed environments"]
      AG["Agent instances"]
      MOD["Approved model instances"]
      TOOLS["Authorized tools and MCP servers"]
      ENV["Environment controls<br/>identity · network · policy"]
    end

    S443 --> REG
    S445 --> REG
    S444 --> ROLL
    MA --> ROLL
    MA --> CONF
    S443 --> CONF
    S444 --> CONF
    S445 --> CONF
    REG <--> ORCH
    ROLL --> AG
    TOOL --> TOOLS
    ORCH --> AG
    AG --> MOD
    AG --> TOOLS
    ENV --- AG
    ENV --- MOD
    ENV --- TOOLS
    AG -. "health and execution evidence" .-> REG
    AG -. "lifecycle and outcome signals" .-> ORCH
```

A conceptual view of repository responsibilities, not a mandatory deployment topology — services may
be deployed separately or integrated into a broader platform, provided the applicable contracts and
controls are preserved. See also the [runtime services overview](../services.md) for the reference implementations and their default ports.

## Autonomy, authority and accountability

Technical capability alone does not establish authorization:

```mermaid
flowchart TD
    A["Declared agent capability<br/>and autonomy level"] --> B["Assess action context<br/>impact radius · data · environment"]
    B --> C["Apply constraints<br/>obligations · prohibitions · policy"]
    C --> D{"Within declared<br/>authority?"}
    D -->|"Yes"| E["Execute permitted action"]
    D -->|"No"| F["Stop, seek approval,<br/>or escalate"]
    E --> G["Verify resulting state"]
    F --> H["Record decision and escalation"]
    G --> I["Record evidence and outcome"]
    H --> I
    I --> J["Review performance,<br/>risk and continued authorization"]
```
