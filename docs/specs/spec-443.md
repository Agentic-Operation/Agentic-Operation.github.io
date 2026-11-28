---
title: Spec-443 — AI Agent Profile (Define)
---

# Spec-443 — AI Agent Profile · **Define**

Repo: [Agentic-Operation/agent-profile-management](https://github.com/Agentic-Operation/agent-profile-management) · Status: Draft v1.0.0-alpha · License: Apache-2.0

Spec-443 is the *define* contract of the agent triad: the human-readable profile stating what an AI
agent **is**, what it **may do**, and under which **constraints**:

- Classification — autonomy L1–L5 (IG1412), agency class, role, mobility, ODA relationship
- Scope and assumptions
- Architecture — 8 IG1412 components, 4-layer memory hierarchy, control flow, interface table
- Capabilities — core tasks ↔ skills (`TMF-OASF <n>` / `TMF-GB1033 F-xxxx`)
- Data ecosystem
- Coordination & multi-agent behavior — Solo / Participates / Orchestrates, protocols, §6.4
  machine-readable topology block for swarms/hierarchies
- UX, discovery & invocation
- Security & governance — ODP-EL deontic constraints, NIST AI RMF risk mapping, impact radius
- Performance metrics and deployment considerations

## Key artifacts

| Directory | Purpose |
|---|---|
| `spec/SPEC-443.md` | Normative Spec-443 v1.0.0-alpha + annexes (delta vs TMF443, cross-check manifest C1–C20, self-check) |
| `schemas/` | Machine-readable profile schema + valid/invalid test vectors |
| `examples/loyalty-agent/` | Worked example instance |
| `conformance-kit/` | Validators, test suites, CI templates, runtime integrity check |
| `api/openapi/` | Profile publication & validation API |
| `tools/cli/` | `spec443 lint/publish` CLI |
| `integrations/` | Model authority refs, ODA/eTOM/SID mappings |
| `user-tools/` | Authoring templates, SDK snippets |

## Relationship to TM Forum

Successor of **TMF443 v1.0.0** (alpha). Extensions are tracked in
`spec/annexes/delta-vs-TMF44X.md`; authority precedence preserved (IG1412 for autonomy framework,
Spec-443 prevails for its own extensions).

## Start here

- [Quickstart: author a profile](https://github.com/Agentic-Operation/agent-profile-management/blob/main/docs/guides/quickstart-author-a-profile.md)
- [One-pager: 01 define your agent](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/01-define-your-agent.md)
- [Triad overview & join keys](triad.md)
