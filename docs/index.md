---
title: Agentic Operations — the enterprise operating model for coordinated human and non-human agents
hide:
  - navigation
  - toc
---

# Agentic Operations

> **The enterprise operating model for organizing, governing, executing, measuring and continuously
> improving work performed by coordinated human and non-human agents.**

This organization advances that operating model. It brings together enterprise-level operating model
guidance and the management standards, reference services and assurance mechanisms needed to make
AI agents **accountable operational actors** — moving beyond isolated assistants and proofs of
concept toward governed operational integration.

It has two complementary concerns:

- **Enterprise Agentic Operations** — outcomes, value streams, capabilities, decision rights,
  governance, performance and transformation for a coordinated human + non-human workforce.
- **AI Agent management** — identity, profile, onboarding, discovery, model and tool dependencies,
  deployment, runtime assurance and lifecycle governance that make agents manageable and accountable.

Agent management is essential infrastructure for the wider operating model — it is not, by itself,
the complete enterprise operating model.

## The agent lifecycle

```mermaid
flowchart LR
    A["Define<br/>Spec-443<br/>Identity, purpose, authority"] --> B["Onboard<br/>Spec-444<br/>Model, tools, environment"]
    B --> C["Source / discover<br/>Spec-445<br/>Publish, find, verify"]
    C --> D["Orchestrate<br/>Runtime services<br/>Coordinate authorized work"]
    D --> E["Administer<br/>Inventory, assurance,<br/>change and lifecycle"]
    E -. "evidence and change feedback" .-> A
    E -. "re-validation and re-certification" .-> B
```

## Find your path

Pick the persona that matches why you are here — each page gives you what to read first, the repos
that matter, and a quickstart.

<div class="grid cards" markdown>

- :material-file-document-edit:{ .lg .middle } **Spec authors & contributors**

  ---

  Author and evolve Spec-443 profiles, Spec-444 bootstrap configurations and Spec-445 discovery
  cards — with conformance built in.

  [:octicons-arrow-right-24: Author path](personas/spec-authors.md)

- :material-server-cog:{ .lg .middle } **Operators / admins**

  ---

  Run and administer the reference stack: registry, model authority, rollout controller, tool/MCP
  manager, orchestrator, conformance.

  [:octicons-arrow-right-24: Operate path](personas/operators.md)

- :material-magnify:{ .lg .middle } **Consumers & integrators**

  ---

  Discover, verify and invoke agents programmatically — schemas, OpenAPI contracts, WoA discovery,
  and machine-readable cards.

  [:octicons-arrow-right-24: Integrate path](personas/consumers.md)

- :material-chart-box-outline:{ .lg .middle } **Evaluators / leadership**

  ---

  Understand the operating model, transformation stages, governance and accountability story —
  and what value it unlocks.

  [:octicons-arrow-right-24: Evaluate path](personas/evaluators.md)

</div>

## The agent triad at a glance

| Spec | Lifecycle verb | Medium | Question it answers |
|---|---|---|---|
| **Spec-443 — AI Agent Profile** | Define | Human-readable narrative + schema | What is this agent, what may it do, under what constraints? |
| **Spec-444 — AI Agent Bootstrap** | Onboard | Declarative YAML (`bootstrap_profile`) | How is it built, tooled, secured and run? |
| **Spec-445 — AI Agent Card** | Source / discover | JSON, additive over A2A | How do machines discover, verify and call it? |

**Fourth pillar:** the [Model Management Authority](services.md#reference-management-services) governs
which models an agent may use — model → skill binding → agent → environment instance.

[:octicons-arrow-right-24: Read the triad overview](specs/triad.md)

## Why it matters

An agent can be technically functional and still be operationally unsafe or unmanageable: a
business team knows an agent by its purpose while the platform team knows it by a deployment name;
a model or tool is deployed without approval for its risk class; a task completes, but nobody can
establish which version acted, under whose authority, and with what evidence.

Agentic Operation addresses these through **connected lifecycle contracts, model governance,
reference management services, and conformance controls**:

> At any point, an organization should be able to determine which agents exist, who is accountable
> for them, what they are authorized to do, which models and tools they depend on, where they are
> running, how they are discovered, and what evidence supports their continued operation.

## Get started in 10 minutes

1. Read the [triad overview](specs/triad.md).
2. Pick your [persona path](personas/spec-authors.md).
3. Run the conformance kit end-to-end: `./run-all.sh` in
   [agent-conformance](https://github.com/Agentic-Operation/agent-conformance).
