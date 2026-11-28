---
title: Spec-444 — AI Agent Bootstrap (Onboard)
---

# Spec-444 — AI Agent Bootstrap · **Onboard**

Repo: [Agentic-Operation/agent-bootstrap-management](https://github.com/Agentic-Operation/agent-bootstrap-management) · Status: Draft v1.0.0-alpha · License: Apache-2.0

Spec-444 is the *onboard* contract of the agent triad: a **declarative YAML contract** under a
`bootstrap_profile` root key answering *how is this agent built, tooled, secured and run?*

- Runtime targeting
- Skill bindings to code and models — `model_bindings` governed by the
  [Model Management Authority](../services.md#reference-management-services) (§2.2)
- Tool & MCP bindings (§3)
- Protocol handlers (§4): `a2a_jsonrpc` / `rep` / `wo_a` / `mcp`
- Security & secrets injection
- Deployment & observability — per-environment `environments[]` overrides (§6.2), inventory
  record (§6.3), lifecycle hooks (§8)
- Validation

## Key artifacts

| Directory | Purpose |
|---|---|
| `spec/SPEC-444.md` | Normative Spec-444 v1.0.0-alpha + annexes (delta vs TMF444, cross-check manifest, self-check) |
| `schemas/` | Bootstrap schema + valid/invalid test vectors |
| `conformance-kit/` | Validators, test suites, CI templates |
| `api/` | Scaffold/deploy API |
| `tools/` | `spec444` CLI |

## Relationship to TM Forum

Successor of **TMF444 v1.0.0** (alpha). Spec-444 extensions add per-environment `environments[]`
overrides, `model_bindings`, and the per-environment deployment/inventory record.

## Start here

- Quickstarts under `docs/guides/` in the repo
- [One-pager: 02 onboard your agent](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/02-onboard-your-agent.md)
- [One-pager: 05 model management authority](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/05-model-management-authority.md)
- [Triad overview & join keys](triad.md)
