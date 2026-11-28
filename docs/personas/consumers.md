---
title: Consumers & integrators
---

# Consumers & integrators

You discover, verify and invoke agents programmatically — as a partner ecosystem architect, an
application developer, or an AI agent/automated tooling consuming the contracts themselves.

## What to read first

1. [03 source and discover](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/03-source-and-discover.md) — discovery, verification, sourcing checklist.
2. [Spec-445](../specs/spec-445.md) — the machine-readable Agent Card (additive over A2A v1.0).
3. [Worked example walkthrough](https://github.com/Agentic-Operation/agent-standard-docs/blob/main/communication/09-worked-example-walkthrough.md).

## Machine interfaces

| Interface | Where |
|---|---|
| Agent Card discovery (WoA) | `/.well-known/woa.json` served by [agent-registry](https://github.com/Agentic-Operation/agent-registry) |
| Card schemas | `schemas/` in [agent-discovery-card](https://github.com/Agentic-Operation/agent-discovery-card) |
| Registry API | `api/openapi/registry-api.yaml` in [agent-discovery-card](https://github.com/Agentic-Operation/agent-discovery-card); reference impl in [agent-registry](https://github.com/Agentic-Operation/agent-registry) |
| Publication/validation APIs | `api/openapi/` in each spec repo |
| CLIs | `spec443` / `spec444` / `spec445` in the spec repos |
| Canonical validators | [agent-conformance](https://github.com/Agentic-Operation/agent-conformance) |

## Guidance for AI agents consuming this organization

This organization's docs are orientation and navigation; **normative sources win**. An automated
consumer should:

1. **Establish scope** — define, deploy, discover, govern a dependency, or validate conformance.
2. **Follow the normative source** — Spec-443/444/445 repos; schemas and versioned contracts are
   authoritative over any prose.
3. **Resolve dependencies** — model authority for model approval/provenance; tool/MCP contract for
   tool bindings and scopes.
4. **Check identity and joins** — preserve shared identity, version, CID, skill IDs;
   run the canonical C1–C20 checks rather than inferring conformance.
5. **Respect authority** — never infer permission from capability, discoverability, or API access;
   apply declared autonomy, impact, obligations, prohibitions, authN/authZ and approvals.
6. **Verify before acting** — validate signatures, provenance, version and environment first.
7. **Report evidence and uncertainty** — cite the repository, spec section, schema or validation
   output behind any conclusion.

## Quickstart

1. Fetch `/.well-known/woa.json` from a registry instance; search agents by skill taxonomy ID
   (`TMF-OASF <n>` / `TMF-GB1033 F-xxxx`).
2. Inspect the card's `coordination`, autonomy classification and environment-instances.
3. Verify the card's `integrity_wrapper` signature against the declared transparency log
   (Sigstore/Rekor) before invoking.
