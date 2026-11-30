# CR-AO-WEB-001 — Front-End Modernization and Ecosystem Discovery

**Target:** Agentic-Operation/Agentic-Operation.github.io  
**Status:** Proposed — design review  
**Priority:** Strategic  
**Release checkpoint:** Design Blueprint v1.0 and content preservation inventory  
**Implementation:** Not started

## 1. Purpose

Modernize the Agentic-Operation GitHub Pages website into a professional, intuitive front door to the organization’s operating model, knowledge base, repositories, and implementation assets. The site should help visitors understand Agentic Operations, explore how its parts relate, and find the right next resource for their role.

The existing knowledge remains the source of truth. The design checkpoint establishes the information architecture and interaction model before homepage implementation begins.

## 2. Current state and evidence

Repository review on 2026-11-30 found a MkDocs Material site. `mkdocs.yml` defines a light-first palette with an optional dark scheme, top-level navigation for Home, Personas, Specs, Runtime services, Docs hub, and About, plus search and code-copy features. `requirements.txt` is the build dependency declaration; `.github/workflows/deploy.yml` is the deployment workflow. The repository also contains a generated `site/` publication tree.

The source pages are `docs/index.md`, `docs/about.md`, `docs/docs-hub.md`, `docs/services.md`, four persona pages, and `docs/specs/{triad,spec-443,spec-444,spec-445}.md`. The organization repository inventory available during this audit included: `agent-standard-docs`, `agent-discovery-card`, `agent-registry`, `agent-bootstrap-management`, `agent-profile-management`, `agent-orchestrator`, `agent-rollout-controller`, `agent-conformance`, `model-authority`, `tool-mcp-manager`, and the organization `.github` repository. Repository names are discovery evidence; their precise roles and readiness should be verified from their README and metadata before presenting them as product claims.

The live URL (https://agentic-operation.github.io) did not return readable page content in the available browser lookup. Therefore this blueprint grounds current-state statements in the repository’s published tree, MkDocs configuration, source pages, and organization repository listing. Visual appearance and runtime behavior remain to be confirmed during review.

## 3. Goals

1. Explain what Agentic Operations is and why it matters in the opening viewport.
2. Make the operating model explorable through an interactive schematic centered on Agentic Operations.
3. Connect concepts to their supporting knowledge pages, standards, services, repositories, and assets.
4. Offer role-based entry paths for spec authors, operators, consumers/integrators, and evaluators/leadership.
5. Preserve every existing source page and its substantive claims while improving discovery and context.
6. Keep the experience maintainable as the organization adds repositories and documentation.

## 4. Scope

### Included in this design checkpoint

- Formal change request and design blueprint.
- Verified repository and content inventory, with uncertain ecosystem mappings labeled for confirmation.
- Proposed information architecture, navigation, visual system, interaction behavior, responsive behavior, and acceptance criteria.
- Reviewable documentation-only pull request.

### Later implementation scope, after design approval

- Homepage and shared navigation implementation.
- Interactive system map and contextual discovery patterns.
- Content migration or presentation changes that preserve source meaning.
- Repository and asset directory with verified links and descriptions.
- Accessibility, responsive, and build validation.

### Out of scope

- Rewriting normative specifications or changing their meaning.
- Deleting or silently deprecating existing knowledge.
- Claiming repository capabilities that have not been verified.
- Introducing a framework migration before an implementation decision is reviewed.
- Homepage implementation in this documentation checkpoint.

## 5. Audiences

- **Spec authors and contributors:** define, update, and connect specifications.
- **Operators and administrators:** operate, govern, monitor, and improve agent systems.
- **Consumers and integrators:** discover suitable capabilities and integrate them.
- **Evaluators and leadership:** understand value, risk, conformance, and adoption.

## 6. Design direction

Use a light, technical editorial visual language with generous whitespace, precise typography, restrained indigo/teal accents, thin schematic lines, and clear content hierarchy. The hero should communicate the proposition and offer direct paths into the operating model and documentation. The system map should make relationships legible and actionable rather than serve as decoration.

The design must respect the existing MkDocs Material foundation unless implementation discovery demonstrates a concrete limitation that warrants a separate decision.

## 7. Constraints and principles

- Preserve existing URLs where feasible; provide redirects or equivalent navigation for any URL that must change.
- Keep source Markdown as the canonical content unless an approved migration changes that arrangement.
- Use progressive disclosure: overview first, details on the relevant source page.
- Make navigation work without interaction with the schematic.
- Meet keyboard, screen-reader, contrast, reduced-motion, and touch-target expectations.
- Avoid unsupported claims and invented categories; distinguish verified repository metadata from inferred groupings.
- Prefer static or lightweight interactions that remain usable on GitHub Pages.

## 8. Risks and responses

| Risk | Response |
|---|---|
| Redesign obscures or drops existing knowledge | Maintain the preservation inventory and page-by-page mapping; require review before moving or retiring material. |
| Schematic becomes difficult on small screens or for assistive technology | Provide a stacked/mobile representation and equivalent semantic links/list navigation. |
| Repository descriptions become stale or speculative | Link to canonical repositories and source descriptions; mark unverified mappings for confirmation. |
| Design implies a framework rebuild | Keep MkDocs Material as the baseline and make any migration a separately reviewed decision. |
| Current production presentation differs from repository evidence | Confirm live appearance and behavior during design review before implementation acceptance. |

## 9. Deliverables and sequence

1. **Design review:** approve or revise this CR, Blueprint v1.0, and preservation inventory.
2. **Content mapping review:** validate labels, relationships, repository descriptions, and canonical destinations.
3. **Implementation planning:** decide components and any technical changes based on the approved blueprint.
4. **Homepage implementation:** begin only after the design checkpoint is accepted.
5. **Validation and release:** verify content parity, accessibility, responsive behavior, links, and publishing workflow.

## 10. Acceptance criteria for this checkpoint

- The PR contains only CR/design/inventory documentation.
- Every source page found in the current repository appears in the preservation inventory.
- The proposed architecture describes audiences, navigation, system map, visual language, interaction, and responsive behavior.
- Repository mappings are either supported by repository evidence or explicitly marked for verification.
- No homepage or production-site implementation is included.
- Reviewers can identify decisions still requiring confirmation before implementation.

## 11. Decisions requested

- Approve the light technical schematic direction.
- Confirm the operating model categories and relationships represented in the system map.
- Confirm the repository descriptions and links after reviewing the source repositories.
- Approve the documentation-first implementation sequence and MkDocs Material baseline.
