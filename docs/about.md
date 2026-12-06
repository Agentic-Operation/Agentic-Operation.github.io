---
title: About
---

# About Agentic Operation

**Agentic Operations** is the enterprise operating model through which an organization organizes,
governs, executes, measures and continuously improves its work using coordinated human and
non-human agents operating within defined intent, context, authority, constraints and
accountability. Full framing: the
[org profile](https://github.com/Agentic-Operation/.github/blob/main/profile/README.md).

## Getting started

1. Open the [homepage system map](../) and pick a persona path (Author, Operate, Integrate, or Evaluate).
2. Read the [agent triad](specs/triad.md) for the three contracts and how they join.
3. See the [runtime services](services.md) for the reference management plane and how the pieces fit.
4. Follow the matching one-pager in the [docs hub](docs-hub.md).

## What this organization provides

- **Agentic AI Management Standards** — the agent triad (Spec-443/444/445): machine-readable
  contracts for describing an agent, provisioning it, making it discoverable, and governing its
  model and tool dependencies.
- **Reference management services** — registry, model authority, rollout controller, tool/MCP
  manager, orchestrator ([runtime services](services.md)).
- **Assurance mechanisms** — conformance validators, cross-check C1–C20, three-stage validation
  from pre-commit to runtime integrity.
- **Enterprise operating model guidance** — conceptual baseline, transformation playbooks and a
  worked architecture application in the [.github repo](https://github.com/Agentic-Operation/.github).

## Relationship with Agentic Operating Procedure (AOP)

Agentic Operations and **Agentic Operating Procedure** are **complementary programmes with
distinct authority**:

- **Agentic Operations** (this organization) addresses the enterprise operating model: why and
  where work changes, what outcomes are sought, how capabilities and responsibilities are
  organized, how governance, performance and accountability are maintained.
- **Agentic Operating Procedure** (the [agentic-operating-procedure org](https://github.com/agentic-operating-procedure))
  is the structured operational specification governing how agents interpret intent, make
  decisions, coordinate capabilities and execute actions within explicit operational boundaries.
  Its six-level conceptual hierarchy is owned by AOP Foundations and is **not** redefined here.

Integration between the programmes is by explicit, versioned contracts and references. Agentic
Operations may **leverage** AOP as part of its operating model; it does not replace or revise it.

| Need | Consult |
|---|---|
| AOP normative requirements, schemas, conformance | [`aop-spec`](https://github.com/agentic-operating-procedure/aop-spec) |
| AOP concepts and six-level hierarchy | [`aop-foundations`](https://github.com/agentic-operating-procedure/aop-foundations) |
| AOP programme change authority | [`aop-governance`](https://github.com/agentic-operating-procedure/aop-governance) |

## Licensing

All repositories in this organization are public and licensed under **Apache-2.0**
(recorded in [CR-AO-ORG-002](https://github.com/Agentic-Operation/.github/tree/main/change-requests)).
The licence is stated identically in every repository; each repository's `LICENSE` file is
authoritative — verify before reuse.

## Contributing

Each repository has its own `CONTRIBUTING.md`. Conventions:

- Branch naming `vibe/<slug>-…`
- Draft PRs
- Conformance-gated CI

Read the relevant repository guidance before proposing normative or implementation changes.

## External foundations

The standards build on and acknowledge: **IG1412** (L1–L5 autonomy framework, 8-component agent
model), **A2A Agent Card v1.0**, **Web of Agents (WoA)** discovery, **MCP**, **ODP-EL** deontic
constraints, **NIST AI RMF** risk mapping, and **Sigstore/Rekor** transparency-log signing. These
support interoperability and traceability; they are not claimed as part of the normative contract.
