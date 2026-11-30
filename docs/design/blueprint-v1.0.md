# Agentic Operations Website — Design Blueprint v1.0

**Change request:** CR-AO-WEB-001  
**Status:** Proposed for design review  
**Date:** 2026-11-30  
**Design checkpoint:** Information architecture and experience definition; implementation has not started

## 1. Product intent

The website is the front end to the Agentic-Operation organization. It should orient new visitors, explain the operating model, preserve detailed reference material, and connect concepts to the repositories and assets that support them.

The core experience moves from **understand → explore → apply → verify**. Visitors can start with the model, follow a role-based path, or go directly to a specification, service, or repository.

## 2. Evidence base and boundaries

The current repository is a MkDocs Material site with light-first and dark palettes, search, tabs, and six primary navigation groups: Home, Personas, Specs, Runtime services, Docs hub, About. Source content covers the overview, four personas, the Spec-443/444/445 triad, runtime services, a documentation hub, and background/about material. The published tree contains generated pages and Material assets.

The live site could not be inspected through the available browser lookup during this audit. This version therefore uses source and published repository artifacts as its evidence base; review should confirm the production appearance and behavior before implementation.

The org repository inventory at review time includes the site repository and repositories named `agent-standard-docs`, `agent-discovery-card`, `agent-registry`, `agent-bootstrap-management`, `agent-profile-management`, `agent-orchestrator`, `agent-rollout-controller`, `agent-conformance`, `model-authority`, `tool-mcp-manager`, and `.github`. The names suggest potential ecosystem areas, but the site should publish descriptions only after validating each repository’s README and current state.

## 3. Experience principles

1. **Lead with meaning:** define Agentic Operations in plain language before introducing internal terminology.
2. **Show relationships:** connect the central model to its aspects, tenets, standards, services, governance, and implementation assets after those relationships are confirmed.
3. **Keep details intact:** the overview summarizes; canonical documentation retains depth.
4. **Support multiple starting points:** model-first, role-first, and resource-first navigation.
5. **Make discovery contextual:** explain why a page or repository is relevant, not just where its link goes.
6. **Design for access:** keyboard-operable controls, semantic structure, readable contrast, reduced motion, and a non-diagram navigation equivalent.
7. **Use evidence:** distinguish approved concepts from provisional mapping and repository labels.

## 4. Information architecture

### Global navigation

- **Explore the model** — overview and interactive system map.
- **Guides by role** — spec authors/contributors; operators/admins; consumers/integrators; evaluators/leadership.
- **Standards** — triad overview and Spec-443, Spec-444, Spec-445.
- **Services** — runtime services and supporting operational capabilities.
- **Ecosystem** — verified repositories and associated assets, grouped by validated purpose.
- **Knowledge** — docs hub, methods, examples, and reference material as available.
- **About** — purpose, scope, and organizational context.

This is a proposed experience architecture. During implementation, preserve current canonical routes where possible and map each item to the existing page or an approved new page.

### Homepage sequence

1. **Full-width hero banner:** concise definition, value statement, primary “Explore the operating model” action, and secondary “Browse documentation” action.
2. **Operating model system map:** central Agentic Operations node with connected, labeled domains. Candidate branches include the approved aspects and tenets, lifecycle, standards, services, governance, and implementation ecosystem. Confirm labels and edges against canonical content before drawing.
3. **Choose your path:** four role cards with goals and direct links to existing persona pages.
4. **Standards and lifecycle:** explain the Spec-443/444/445 relationship and connect to the existing triad and individual specification pages.
5. **Services and capabilities:** summarize runtime services and connect to the services source page.
6. **Ecosystem directory:** verified repositories and assets, with description, status, and “why it matters” metadata sourced from each repository.
7. **Knowledge and examples:** docs hub links to available methods, scenarios, and implementation guidance without implying absent content.
8. **Footer:** organization, repository, licensing, search, and key destinations.

## 5. System map interaction model

The map is a discovery index with a semantic equivalent.

- The center node names **Agentic Operations** and opens the overview.
- First-level nodes are labeled with approved domains; selecting a node highlights its connected paths and opens a short explanation panel.
- Detail panels provide a summary, “Read the guide” link, and related standards, services, or repositories where relationships are verified.
- Hover may preview on desktop; click/tap and keyboard activation provide the same result.
- Provide “Reset view” and visible selected-state feedback.
- Keep the graph deterministic and readable; do not make motion necessary to understand it.
- Offer a list/tree view containing the same labels and links for narrow screens, keyboard use, and assistive technology.
- Use reduced-motion preferences; no continuous decorative animation.
- Avoid presenting inferred edges as authoritative. Unconfirmed relationships are omitted or labeled provisional.

## 6. Visual direction

- **Canvas:** white or warm-neutral background; pale gray-blue surfaces for grouped content.
- **Text:** deep navy/charcoal for headings and body; clear size hierarchy and comfortable line length.
- **Accents:** restrained indigo and teal for navigation, actions, and circuit paths; a warm secondary accent only for warnings or status.
- **Schematic:** fine lines, junctions, ports, and node shapes inspired by engineering diagrams; use labels and state in addition to color.
- **Typography:** retain the existing Inter and JetBrains Mono pairing unless review finds a concrete readability issue.
- **Components:** editorial hero, compact cards, clear section headings, chips for verified categories, and contextual detail panels.
- **Tone:** precise, welcoming, credible, and grounded in the organization’s language; avoid generic AI imagery and decorative complexity.

## 7. Responsive behavior

- **Wide screens:** hero followed by a broad map with adjacent or below-map details; role and resource cards use multi-column grids.
- **Tablet:** map and details stack or use a two-column layout with reduced visual density; primary navigation remains discoverable.
- **Mobile:** compact hero, map replaced by a tap-friendly stacked/tree view, cards become single column, and navigation uses an accessible menu. No horizontal scrolling for core content.
- Keep touch targets comfortably sized and do not rely on hover.

## 8. Content preservation inventory

| Current source | Subject matter identified | Blueprint destination | Preservation rule |
|---|---|---|---|
| `docs/index.md` | Operating model overview, lifecycle, persona paths, triad, quick start | Home / Explore the model | Preserve claims and links; reorganize only after mapping each section. |
| `docs/personas/spec-authors.md` | Spec author and contributor journey | Guides by role | Keep role guidance and source links intact. |
| `docs/personas/operators.md` | Operator and administrator journey | Guides by role | Preserve operational steps and responsibilities. |
| `docs/personas/consumers.md` | Consumer and integrator journey | Guides by role | Preserve discovery and integration guidance. |
| `docs/personas/evaluators.md` | Evaluator and leadership journey | Guides by role | Preserve evaluation and decision context. |
| `docs/specs/triad.md` | Relationship among the agent triad | Standards / lifecycle | Preserve the complete relationship and terminology. |
| `docs/specs/spec-443.md` | Spec-443 reference | Standards | Preserve normative language and anchors. |
| `docs/specs/spec-444.md` | Spec-444 reference | Standards | Preserve normative language and anchors. |
| `docs/specs/spec-445.md` | Spec-445 reference | Standards | Preserve normative language and anchors. |
| `docs/services.md` | Runtime services | Services | Preserve capability details, boundaries, and links. |
| `docs/docs-hub.md` | Documentation entry points and knowledge links | Knowledge | Retain every valid destination; flag stale links for review. |
| `docs/about.md` | Purpose, scope, and context | About / footer | Preserve definitions and organizational context. |
| `mkdocs.yml` | Current nav, theme, extensions, and publishing configuration | Implementation baseline | Keep functional configuration unless an approved technical change is made. |
| `requirements.txt`, `.github/workflows/deploy.yml` | Build dependency and deployment workflow | Delivery baseline | Preserve deployment behavior through any implementation work. |
| `site/` generated output and assets | Published pages, search index, theme assets, favicon | Generated artifact reference | Treat as build output/reference; do not hand-edit as canonical content. |

Inventory scope covers all source Markdown pages and top-level build/navigation files found in the repository tree at review time. Before implementation, compare the live routes and links against this inventory and update it if additional source files or assets are discovered.

## 9. Repository discovery model

Display repositories only after validating their README, description, license, and current activity. Candidate inventory from the org listing:

- Standards and knowledge: `agent-standard-docs`
- Discovery and catalog: `agent-discovery-card`, `agent-registry`
- Agent lifecycle and operations: `agent-bootstrap-management`, `agent-profile-management`, `agent-orchestrator`, `agent-rollout-controller`
- Assurance: `agent-conformance`
- Model governance: `model-authority`
- Tool integration: `tool-mcp-manager`
- Organization guidance: `.github`

These groupings are provisional hypotheses inferred from repository names. Verify before publishing, and allow a repository to appear in more than one context when its documented role supports that.

## 10. Accessibility and quality requirements

- Semantic headings and landmarks; descriptive link names.
- All map controls reachable and operable by keyboard with visible focus.
- Equivalent list/tree navigation with the same destinations as the visual map.
- Text and controls meet WCAG AA contrast targets; color is never the sole status cue.
- Respect reduced-motion preference and ensure content is understandable without animation.
- Responsive layout at common phone, tablet, and desktop widths with no lost content.
- Search and existing documentation navigation remain available.
- Preserve page titles, useful anchors, and inbound links where possible.

## 11. Review questions and acceptance

Approve or revise: (a) the light technical schematic direction, (b) map branch labels and relationships, (c) role-based entry paths, (d) ecosystem groupings after repository validation, and (e) retaining MkDocs Material as the implementation baseline.

Blueprint v1.0 is accepted for the next stage when reviewers agree that the information architecture preserves the existing content, the system map represents only verified or clearly provisional relationships, and the responsive/accessibility behavior is sufficient to guide implementation. Homepage coding begins after this approval.
