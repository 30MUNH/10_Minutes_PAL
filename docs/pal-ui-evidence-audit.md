# PAL UI Evidence Audit

> **Status**: PARTIALLY VERIFIED. Only SCR-01 and SCR-02 are available as VERIFIED_USER_SESSION evidence. SCR-03 through SCR-06 were not provided.

## Available Evidence

| ID | Source | Area | Pattern / Finding | Classification | Confidence | Allowed Use | Prohibited Use |
|----|--------|------|-------------------|----------------|------------|-------------|----------------|
| UI-01 | docs.mindpal.space/agent | Architecture | Agent concept (System Instructions, LLM, Knowledge, Tools, Sub-agents, MCP) | VERIFIED_OFFICIAL_REFERENCE | High | State machine, types, mock engine, analytics | Product visual styling |
| UI-02 | docs.mindpal.space/workflow | Architecture | Multi-Agent Workflow concept (17+ node types, canvas) | VERIFIED_OFFICIAL_REFERENCE | High | Node list, engine, reveal logic | Node visual design |
| UI-03 | docs.mindpal.space/workflow/run | Execution | In-App & Form execution modes | VERIFIED_OFFICIAL_REFERENCE | High | Execution state machine | Execution progress UI design |
| UI-04 | docs.mindpal.space/workspace | Billing | Workspace plans, pooled credits, BYOK mode | VERIFIED_OFFICIAL_REFERENCE | High | Credit model, pricing data | Settings page styling |
| UI-05 | SCR-01-workspace-home.png | App Shell | Sidebar (≈240px), Home/Agents/Workflows nav, Mindie prompt box, Workspace selector, user avatar, upgrade button | VERIFIED_USER_SESSION | High | App shell, navigation, typography, buttons, surface colors | Speculated mobile layouts |
| UI-06 | SCR-02-workflow-library.png | Workflows | Card layout, Select/+New button, search bar, tab pills (All/Templates/Community), published badge, "Start run" button, folder section | VERIFIED_USER_SESSION | High | Workflow cards, outcome cards, header layout, grid pattern | N/A |
| UI-07 | docs.mindpal.space CSS | Doc site | `--nextra-primary-hue: 212deg` | VERIFIED_OFFICIAL_REFERENCE — DOC SITE ONLY | High | None (doc site theme only) | Product app shell, buttons, cards, controls |
| UI-08 | docs.mindpal.space SVG logo | Brand | Logo fill color `#5A51E6` | VERIFIED_BRAND_ASSET | High | Logo rendering, brand reference | Claiming this is the exact primary interaction color without product confirmation |

## Missing Evidence (Not Provided)

| ID | Screen | Priority | Status | Impact |
|----|--------|----------|--------|--------|
| SCR-03 | Create Workflow dialog | Required | MISSING — NOT PROVIDED | Dialog/modal styling, creation options, icon style remain unverified |
| SCR-04 | Workflow builder canvas | Required | MISSING — NOT PROVIDED | Canvas background, node shapes, edge lines, toolbar remain unverified |
| SCR-05 | Node inspector panel | Required | MISSING — NOT PROVIDED | Inspector layout, form field styling, selected-node treatment remain unverified |
| SCR-06 | Completed run output | Required | MISSING — NOT PROVIDED | Result surface, text formatting, action buttons, status badges remain unverified |
| SCR-07 | Execution in progress | Useful | MISSING — NOT PROVIDED | Progress indicators, step list design remain unverified |
| SCR-08 | Toast notification | Useful | MISSING — NOT PROVIDED | Toast position, styling remain unverified |
| SCR-09 | Empty state | Useful | MISSING — NOT PROVIDED | Empty-state illustration, CTA placement remain unverified |

## Classification Rules Applied

1. Only SCR-01 and SCR-02 are classified as **VERIFIED_USER_SESSION**.
2. No evidence rows were created for unavailable screenshots.
3. Documentation-site Nextra tokens are classified as **VERIFIED_OFFICIAL_REFERENCE — DOC SITE ONLY** and are not used for product styling.
4. The SVG logo color `#5A51E6` is classified as **VERIFIED_BRAND_ASSET** — its use as the primary product interaction color is estimated but not confirmed from product source code.
