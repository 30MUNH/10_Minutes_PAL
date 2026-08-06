# PAL Screen & Pattern Inventory

> **Status**: PARTIALLY VERIFIED. Application structure and component patterns below include a mix of VERIFIED_USER_SESSION evidence (SCR-01, SCR-02), INFERRED patterns (from documentation), and NEW_DESIGN_PATTERN elements (created for this prototype).

## A. Application Structure Patterns

- **App Shell** (`VERIFIED_USER_SESSION` — `SCR-01`): Left sidebar (≈240px width, white bg, subtle right border), workspace selector dropdown at top, user profile avatar with theme toggle at bottom, "Upgrade Workspace" button.
- **Navigation** (`VERIFIED_USER_SESSION` — `SCR-01`): Items: Home (active = light purple bg `#eeebfe` with text `#5A51E6`), Agents, Workflows, Assets, "Your runs" collapsible section with active run status dots (green).
- **Workspace Dashboard** (`VERIFIED_USER_SESSION` — `SCR-01`): Heading "[Name]'s AI workforce", Mindie AI prompt input container with focus glow border, floating workflow selector badge, "Most used multi-agent workflows" section.
- **Workflow Library** (`VERIFIED_USER_SESSION` — `SCR-02`): Header "X multi-agent workflows" with Select/+New button, tab pills (All, Templates, Community Marketplace), search input, folder section, "+New workflow" dashed placeholder card, workflow cards with icon badge, title, timestamp, "Start run" button.

## B. Component Patterns

- **Cards** (`VERIFIED_USER_SESSION` — `SCR-02`): White bg, border (`≈#e5e7eb`), ≈16px radius, faint shadow. Top rounded icon badge, Published green status badge, title, metadata, action buttons.
- **Buttons** (`ESTIMATED_FROM_SCREENSHOT` — `SCR-01`, `SCR-02`):
  - Primary: `#5A51E6` bg, white text, ≈8px radius, weight 600.
  - Secondary: Light bg, dark text, ≈8px radius, border.
  - Hover and active states: NEW_SEMANTIC_TOKEN — not directly captured.
- **Form Controls** (`ESTIMATED_FROM_SCREENSHOT` — `SCR-01`, `SCR-02`): Search bar with inset icon, prompt textarea with action icons inside, focus rings with purple glow.
  - Select, toggle, checkbox styling: INFERRED — SCR-05 was not provided.
- **Workflow Canvas** (`INFERRED` — SCR-04 was NOT PROVIDED): Dotted grid canvas assumed from documentation descriptions. Node shapes, edge lines, toolbar are INFERRED.
- **Node Inspector** (`INFERRED` — SCR-05 was NOT PROVIDED): Right side panel overlay assumed from documentation. Form fields, section headers, close button are INFERRED.
- **Result Surface** (`INFERRED` — SCR-06 was NOT PROVIDED): Structured deliverable card assumed. Text rendering, action buttons, status badges are INFERRED.

## C. Interaction Patterns

- **Outcome Selection**: 1-click outcome card selection matching card design from SCR-02 — `NEW_DESIGN_PATTERN`.
- **Progressive Execution**: Timed multi-step sequence with live step indicators and partial findings — `NEW_DESIGN_PATTERN`.
- **Targeted Refinement**: 1-click deliverable section updating with version history — `NEW_DESIGN_PATTERN`.
- **Workflow Reveal**: Interactive node canvas with Quality Reviewer toggle customization — `NEW_DESIGN_PATTERN`.
