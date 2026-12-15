# New ideas for the design system

These ideas extend the existing framework so product teams can go from idea to a ready product without looking elsewhere.

## Where the ideas fit

The framework has six components, and each stands as its own product. The ideas below make them work as one system and fill the gaps that would send teams elsewhere.

| Component | Role | Main gap to close |
| --- | --- | --- |
| AI Ready Design System | Rules for look, behavior and AI readability | Readiness is not scored per product |
| Component Libraries | Versioned, reusable building blocks | Usage and upgrades are not tracked |
| Product Validation | Test data, plans, runs, analytics through API, CLI and MCP | Accessibility, AI quality and security checks are not covered |
| Solution Accelerators | Starter kits and testing setups | No guided way to pick the right one |
| AI-SDLC | Lifecycle from discovery to improvement | Gates are not linked to the other components |
| Agentic AI Backbone | Agents that do the work | Approvals and audit are not visible to frontend teams |

The gaps in the last column are inferred from the framework pages, so confirm each with its owner.

## Ideas by component

| Component | Idea to add | What teams get |
| --- | --- | --- |
| AI Ready Design System | AI readiness score: checks that text can be extracted, structure is clear, metadata exists and content is current and permissioned | A pass or fail with suggested fixes for documents and code |
| AI Ready Design System | Trust states: standard patterns for citations, data freshness, confidence, human review and errors | Consistent, honest AI interfaces |
| Component Libraries | Component registry with owner, version, status and the products that use each component | Safe upgrades and clear deprecation |
| Component Libraries | Impact alerts: a component update retests the products that use it | Fewer surprise regressions |
| Product Validation | Accessibility checks, automated and manual | Standards met before release |
| Product Validation | AI evaluation: accuracy, grounding, hallucination, prompt injection, cost and latency | Measurable AI quality |
| Solution Accelerators | Guided picker: describe what you build and get the matching starter kit, tests and approvals | Faster starts, fewer wrong choices |
| AI-SDLC | Maturity levels: Basic, Validated and Production-ready, with named gate owners | A shared meaning of "ready" |
| AI-SDLC | Policy as code: security, accessibility and AI rules run in CI/CD | Rules enforced, not only documented |
| Agentic AI Backbone | Approval and audit views for agent actions, with least-privilege permissions | Human control over writes |

One product manifest file per product ties these together. It lists the data, components and versions used, tests, risk level and owners, so every component reads the same facts.

## New components and frontend tools

The MCP layer already exists, so new components should plug into it rather than rebuild it.

| New component | Contains | Frontend part |
| --- | --- | --- |
| Developer Portal | Search, docs, self-service setup, support, contributions | Docs site, live component playground, project setup |
| AI Ready Data Hub | Catalog, quality checks, lineage, data access | Catalog, tables, filters, charts, document viewer with citations |
| Identity and Security | Single sign-on, roles, secrets, threat checks | Login, session handling, role-based views, safe rendering of AI output |
| Observability | Logs, performance, cost, usage, incidents | Error tracking, page performance, usage analytics |
| Responsible AI and Governance | Policies, risk levels, approvals, audit trail | AI labels, confidence cues, approval screens |

Role-based views only hide content on screen, so the backend must still enforce permissions.

Three frontend tools can use the existing MCP:

| Tool | Input | Output |
| --- | --- | --- |
| UI Readiness Checker | A page or pull request | Scorecard for accessibility, responsiveness, visual changes, hardcoded styles and performance, with fixes |
| UI Builder Assistant | A requirement, sketch or Figma screen | A starter page built only from approved components and tokens |
| Data View Generator | An API schema or dataset | Recommended tables, filters and charts with loading, empty and error states |

The UI Readiness Checker comes first. It works on existing products and can reuse the Playwright visual testing already in Product Validation.

## Support for different data types

Products built on this framework handle more than tables, so the design system should define how each data type is prepared, accessed and shown.

| Data type | Prepare it | How AI accesses it | UI to provide |
| --- | --- | --- | --- |
| Structured tables | Schema, definitions, quality rules | Governed queries or APIs | Tables, filters, charts |
| Semi-structured (JSON, logs) | Schema validation, normalization | Search and queries | Tree view, log explorer |
| Unstructured (PDFs, images, audio) | OCR, transcription, chunking, tagging | Keyword and vector search | Document viewer with citations |
| Code | Parsing, docs, types | Code search, repository tools | Diff and review views |
| Streaming or time series | Timestamps, windows, alerts | Stream or time-series queries | Live charts, alerts |

Every type shares the same trust states: source citations, data freshness, confidence or "not enough information", human review, error handling and feedback. The AI readiness score applies to all five.

## Priorities and open questions

Start with three ideas that connect the six components: the product manifest, traceability from requirement to component to test to release, and policy as code. For frontend teams, add the UI Readiness Checker first.

1. Product manifest and component registry
2. UI Readiness Checker inside Product Validation
3. AI readiness score and trust-state patterns
4. Developer Portal as the single entry point
5. Policy as code, then maturity levels

A framework should be the easiest default, not a wall. Keep an approved exception route so unusual products are not blocked and their solutions can feed back into the libraries.

- [ ] Which of the new components already exist elsewhere in the organization?
- [ ] What does the Agentic AI Backbone cover today? The framework pages gave only its name.
- [ ] Who owns each gate and each component?
- [ ] Is the product manifest format agreed, or does each team keep its own?
