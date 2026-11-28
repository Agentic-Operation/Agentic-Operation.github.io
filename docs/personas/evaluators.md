---
title: Evaluators / leadership
---

# Evaluators & leadership

You are assessing whether Agentic Operations is a sound approach for your enterprise: executives
and transformation leaders, business leaders and process owners, architects, risk and assurance.

## What to read first

1. [The agent triad](../specs/triad.md) — the standards story in one page.
2. [Triad overview](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/00-triad-overview.md) and the
   [audience one-pagers](https://github.com/Agentic-Operation/agent-standard-docs/tree/main/communication).
3. [Worked example walkthrough](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/09-worked-example-walkthrough.md).
4. The [enterprise conceptual baseline](https://github.com/Agentic-Operation/.github/blob/main/docs/architecture/AO-CBC-001-conceptual-baseline.md) (AO-CBC-001).

## The operating model in brief

The enterprise operating model connects **outcomes and value, value streams, capabilities,
organization and workforce, intent and decision rights, procedures, technology, governance and
assurance, and performance and improvement**. The unit of transformation is a business outcome or
value stream — **not the number of agents deployed**.

Distinguish the terms:

- **Enterprise operating model:** how the enterprise intentionally designs, organizes, governs,
  operates, measures and evolves its way of working.
- **Agentic operating mode:** the resulting regime of work in which human and non-human agents
  participate under defined intent, authority and constraints.

### From experimentation to enterprise transformation

A conceptual progression — not a maturity model or certification scheme:

1. **Experimentation** — labs and proofs of concept; feasibility and learning.
2. **Controlled adoption** — bounded use cases, named owners, approved dependencies, explicit permissions.
3. **Operational integration** — agents as managed participants: identity, provisioning, discovery,
   orchestration, assurance, human escalation.
4. **Value-stream transformation** — end-to-end work redesigned around outcomes, responsibilities
   and decision points coordinated across the value stream.
5. **Agentic enterprise** — the enterprise systematically governs and continuously evolves a
   coordinated human and non-human workforce.

### Governance and accountability

Autonomy is not unrestricted permission. The governance model links **capability → context
(impact radius, data, environment) → constraints (ODP-EL obligations/prohibitions) → authority →
execution or escalation → evidence → review**. Key controls:

- Autonomy classification L1–L5 (IG1412); deontic constraints mandatory at L3+.
- Cryptographic integrity: `sha256:` CID plus keyless-signed `integrity_wrapper`
  (Sigstore/Rekor), verified at runtime.
- Model governance: `model_ref` resolves to a pinned, risk-classed model; deprecation triggers
  re-validation and autonomy re-certification.
- Conformance as a gate: cross-check C1–C20 runs in each spec repository's CI.

[:octicons-arrow-right-24: Autonomy, authority & accountability](../specs/triad.md#autonomy-authority-and-accountability)

## Illustrative business scenarios

Four patterns show how the contracts connect business intent to controls (full text in the
[org profile](https://github.com/Agentic-Operation/.github/blob/main/profile/README.md)):

- **Customer service resolution** — the agent acts only within declared authority and approval rules.
- **Finance operations & invoice handling** — automation without breaching segregation of duties
  and approval thresholds.
- **IT incident investigation** — impact radius bounds permitted remediation; high-impact actions
  escalate.
- **Partner-facing agent service** — bounded, discoverable machine-to-machine integration via
  Spec-445 and A2A/WoA.

Across all four: the distinction between **what an agent is authorized to do** and **what a model
or tool might technically make possible** is explicit and governable.

## Relationship with AOP

Agentic Operations and **Agentic Operating Procedure (AOP)** are complementary programmes with
distinct authority — see [About](../about.md#relationship-with-agentic-operating-procedure-aop).
