---
title: Spec-445 — AI Agent Card (Source)
---

# Spec-445 — AI Agent Card · **Source**

Repo: [Agentic-Operation/agent-discovery-card](https://github.com/Agentic-Operation/agent-discovery-card) · Status: Draft v1.0.0-alpha · License: Apache-2.0

Spec-445 is the *source* contract of the agent triad: a **machine-readable JSON Agent Card**,
additive extension of the **A2A Agent Card v1.0**, answering *how do machines discover, verify and
call this agent?*

- Discovery at `/.well-known/woa.json` (Web of Agents)
- Skill search by taxonomy ID (`TMF-OASF <n>` / `TMF-GB1033 F-xxxx`)
- `coordination` object carrying the Spec-443 §6.4 topology block
- `environment-instances` for per-environment rollout state
- Integrity: `content_identifier_cid` (`sha256:...`) + keyless `integrity_wrapper`
  (Sigstore/Rekor), verified at invocation and at agent startup
- Sourcing checklist

## Key artifacts

| Directory | Purpose |
|---|---|
| `spec/SPEC-445.md` | Normative Spec-445 v1.0.0-alpha + annexes |
| `schemas/` | Card schema + valid/invalid test vectors |
| `api/openapi/registry-api.yaml` | Agent Card Registry API |
| `conformance-kit/` | Validators, test suites, CI templates |
| `tools/` | `spec445` CLI |

## Relationship to TM Forum and A2A

Successor of **TMF445 v1.0.0** (alpha). **A2A prevails for base Agent Card fields**; Spec-445
prevails for its own additive extensions.

## Start here

- Quickstarts under `docs/guides/` in the repo
- [One-pager: 03 source and discover](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/03-source-and-discover.md)
- [agent-registry — reference registry service](../services.md)
- [Triad overview & join keys](triad.md)
