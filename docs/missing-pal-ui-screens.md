# Missing PAL UI Screenshots — Minimized Actionable Request

> **Status**: The functional prototype is COMPLETE. SCR-01 and SCR-02 were provided and applied. SCR-03 through SCR-06 remain useful for a future visual fidelity improvement pass.
> **Last updated**: 2026-08-06
> **Required before**: Visual fidelity upgrade pass (optional — functional prototype is complete with INFERRED patterns)

---

## Capture Guidelines

- Browser: Desktop Chrome or equivalent
- Viewport: 1440 × 900 (or your normal desktop resolution)
- Format: PNG preferred, high-quality JPEG acceptable
- Scope: Full browser viewport including address bar is not needed — application area only
- Privacy: Blur or crop personal email, workspace member names, API keys, billing amounts, and proprietary document content before sharing

---

## A. Required Before Visual Implementation (6 screenshots)

### SCR-01 — Workspace home with navigation expanded

- **Priority**: Required
- **Exact screen**: Main workspace landing page (dashboard or home view)
- **Navigation**: Open PAL → Sign in → Select or create a workspace → Land on the main workspace page
- **State to capture**:
  - Left navigation sidebar fully expanded showing all top-level sections (Agents, Workflows, etc.)
  - One navigation item in its active/selected state
  - Top header or toolbar fully visible
  - Main content area visible (populated or empty — either is useful)
- **Viewport**: 1440 × 900
- **Left navigation**: Expanded
- **Open panels/dialogs**: None — default resting state
- **Hide**: Personal email, member names
- **Patterns extracted**:
  - App shell layout (sidebar width, header height, content area)
  - Navigation item styling, icon style, active-state treatment
  - Sidebar background color, divider treatment, section grouping
  - Header background, logo placement, control placement
  - Surface hierarchy (sidebar vs content background)
  - Typography (font family, sizes, weights visible in nav and headers)
  - Spacing density and border/radius treatment
- **Prototype pages depending on it**: All 10 routes (shared app shell)
- **Without it**: Every visual dimension of the app shell remains UNKNOWN
- **Covers requirements for**: App shell, navigation, header, typography, spacing, density, surface colors

---

### SCR-02 — Workflow library with cards visible

- **Priority**: Required
- **Exact screen**: The workflow list/library page showing existing workflows
- **Navigation**: From workspace home → Click "Workflows" in the left navigation
- **State to capture**:
  - Multiple workflow cards or list items visible (at least 2–3)
  - Card metadata visible (name, status, date, or similar)
  - "Create" or "New Workflow" button visible
  - Page title/header visible
  - Left navigation still visible (can be collapsed if default)
- **Viewport**: 1440 × 900
- **Left navigation**: Whichever is the default when viewing workflows
- **Open panels/dialogs**: None
- **Hide**: Sensitive workflow names (rename to generic names before capture, or blur)
- **Patterns extracted**:
  - Card component design (border, radius, shadow, padding, background)
  - Card content layout (title, metadata, actions)
  - Grid or list layout pattern and gap spacing
  - Page header pattern (title, subtitle, primary action button)
  - Primary button styling (the "Create" button)
  - Content area max-width and padding
- **Prototype pages depending on it**: Outcome selection cards, current funnel page, overview page
- **Without it**: Card design, grid layout, primary button style, and page header pattern remain UNKNOWN
- **Note**: If workflows page is empty (new workspace), capture SCR-06 instead and note this

---

### SCR-03 — Create Workflow menu or dialog

- **Priority**: Required
- **Exact screen**: The creation options that appear when starting a new workflow
- **Navigation**: From workflow library → Click "Create Workflow" or "New Workflow" or "+" button
- **State to capture**:
  - All available creation options visible (e.g., "From scratch", "Use a template", "Generate with AI / Mindie", or similar)
  - Modal/dialog or inline menu fully visible
  - If dialog: dimmed background visible behind it
- **Viewport**: 1440 × 900
- **Left navigation**: Any state
- **Open panels/dialogs**: The creation dialog/menu must be open
- **Hide**: Nothing typically sensitive here
- **Patterns extracted**:
  - Dialog/modal styling (overlay, border-radius, shadow, padding)
  - Option card or button layout within dialog
  - Secondary button styling
  - The exact creation options available (critical for friction analysis)
  - Icon style within option cards
- **Prototype pages depending on it**: Current onboarding diagnosis, friction analysis, outcome selection design
- **Without it**: Dialog component design and exact creation-option count remain UNKNOWN; friction analysis of "choice overload" is INFERRED only

---

### SCR-04 — Workflow builder canvas with connected nodes

- **Priority**: Required
- **Exact screen**: An open workflow in the builder/editor showing the node-based canvas
- **Navigation**: From workflow library → Open any workflow with 3+ nodes → Builder/canvas view
- **State to capture**:
  - Canvas area with at least 3–4 connected nodes visible
  - At least one Human Input node and at least one Agent node identifiable
  - Connection lines/edges between nodes visible
  - Canvas toolbar or controls visible (zoom, add node, etc.)
  - Node labels readable
  - No node selected (neutral canvas state)
- **Viewport**: 1440 × 900
- **Left navigation**: Collapsed or hidden (to maximize canvas visibility)
- **Open panels/dialogs**: None — just the canvas
- **Hide**: Sensitive node labels or instructions (rename nodes to generic names before capture)
- **Patterns extracted**:
  - Canvas background (color, grid, dots, or plain)
  - Node shape, size, border-radius, background color
  - Node header/title styling and icon placement
  - Connection/edge line style (color, thickness, arrow, curve)
  - Node type color coding (if present)
  - Canvas toolbar placement and button style
  - Zoom level and density
- **Prototype pages depending on it**: Workflow reveal screen
- **Without it**: The entire workflow reveal screen visual design is UNKNOWN — this is the most critical single screenshot for the project

---

### SCR-05 — Node selected with inspector panel open

- **Priority**: Required
- **Exact screen**: Same workflow builder, but with one node clicked and its configuration/inspector panel open
- **Navigation**: From SCR-04 state → Click on any Agent node to select it
- **State to capture**:
  - The clicked node visually highlighted (selected state)
  - Right-side or bottom inspector/settings panel open
  - Inspector panel showing at least some configuration fields (instructions, model, or similar)
  - Canvas still partially visible beside the inspector
  - Panel header with node name visible
- **Viewport**: 1440 × 900
- **Left navigation**: Collapsed or hidden
- **Open panels/dialogs**: Inspector/configuration panel for the selected node
- **Hide**: Sensitive system instructions or API keys in the inspector
- **Patterns extracted**:
  - Inspector panel width, background, border treatment
  - Selected node visual treatment (border color, shadow, glow)
  - Form field styling within inspector (labels, inputs, textareas, selects)
  - Panel header styling
  - Close/collapse button treatment
  - Toggle and checkbox styling (if visible)
- **Prototype pages depending on it**: Workflow reveal inspector, Quality Reviewer toggle
- **Without it**: Inspector panel design, selected-node styling, and form field styling within panels remain UNKNOWN
- **Note**: Can be captured immediately after SCR-04 by clicking a node

---

### SCR-06 — Completed workflow run output

- **Priority**: Required
- **Exact screen**: The result/output view after a workflow has finished running
- **Navigation**: From any workflow → Click "Run" → Fill inputs → Complete run → View output
  - Alternative: Open a workflow's run history → Open a completed run
- **State to capture**:
  - The complete output/result area visible (at least the top portion)
  - Result text formatting visible (headings, paragraphs, lists, or markdown rendering)
  - Action buttons visible if present (copy, download, share, etc.)
  - Completion status indicator visible (checkmark, "Completed", etc.)
  - Step-by-step results visible if the output shows individual node outputs
- **Viewport**: 1440 × 900
- **Left navigation**: Any state
- **Open panels/dialogs**: None — just the result view
- **Hide**: Sensitive output content (blur text or use a non-sensitive test workflow)
- **Patterns extracted**:
  - Result surface design (background, border, padding)
  - Text rendering style (font, heading sizes, paragraph spacing)
  - Action button placement and styling
  - Status badge/chip design
  - Section divider treatment
  - Success-state color
- **Prototype pages depending on it**: Result page (golden path), refinement UI
- **Without it**: Result presentation design — the "wow moment" surface — remains UNKNOWN. This is the second most critical screenshot.

---

## B. Useful But Non-Blocking (3 screenshots)

These improve specific component accuracy. If not provided, conservative inferences from the Required set will be used.

### SCR-07 — Workflow execution in progress

- **Priority**: Useful
- **Exact screen**: A workflow that is currently running, showing progress
- **Navigation**: Open a workflow → Click "Run" → Fill required inputs → Start → Capture while running
- **State to capture**:
  - Step progress visible (which steps are done, which is current, which are pending)
  - Progress indicator (spinner, progress bar, or step checkmarks)
  - Time elapsed or status text
- **Viewport**: 1440 × 900
- **Left navigation**: Any state
- **Open panels/dialogs**: None
- **Hide**: Sensitive input/output data
- **Patterns extracted**: Progress indicator style, step-list design, completion checkmarks, execution-view layout
- **Prototype pages depending on it**: Execution progress screen
- **Without it**: Execution progress can be designed using patterns from the result view (SCR-06) and general app styling (SCR-01). INFERRED with medium confidence.

---

### SCR-08 — Toast notification or inline success/error message

- **Priority**: Useful
- **Exact screen**: Any screen showing a toast, snackbar, or inline success/error message
- **Navigation**: Trigger any action that produces feedback — e.g., save a workflow, copy something, or trigger a validation error
- **State to capture**:
  - Toast/notification fully visible
  - Position in viewport visible (top-right, bottom-right, etc.)
  - Icon, text, and dismiss button visible
- **Viewport**: 1440 × 900
- **Left navigation**: Any
- **Open panels/dialogs**: The toast must be visible
- **Hide**: Nothing typically sensitive
- **Patterns extracted**: Toast position, border-radius, colors, shadow, icon style, animation direction
- **Prototype pages depending on it**: Copy/Save/Export feedback
- **Without it**: Toast design can be inferred from card styling (SCR-02). INFERRED with low confidence.

---

### SCR-09 — Empty state (no agents or no workflows)

- **Priority**: Useful
- **Exact screen**: Agent or workflow library page when nothing has been created yet
- **Navigation**: Create a new workspace → Open Agents or Workflows page
- **State to capture**:
  - Empty-state illustration or icon visible
  - Empty-state messaging visible
  - CTA button visible ("Create your first..." or similar)
- **Viewport**: 1440 × 900
- **Left navigation**: Expanded
- **Open panels/dialogs**: None
- **Hide**: Nothing sensitive
- **Patterns extracted**: Empty-state illustration style, CTA placement, messaging tone
- **Prototype pages depending on it**: Current onboarding diagnosis (empty-state paralysis)
- **Without it**: Empty-state pattern can be conservatively designed. INFERRED with low confidence.

---

## C. Optional (not requested unless convenient)

### SCR-10 — Agent configuration page

- **Priority**: Optional
- **Navigation**: Agents → Open an agent → Configuration view
- **Useful for**: Validating form-field styling extracted from SCR-05, understanding configuration burden depth

### SCR-11 — Credit usage or model selector

- **Priority**: Optional
- **Navigation**: Any context where credit count or model picker is visible
- **Useful for**: Credit anxiety analysis, understanding model-selection burden

---

## Summary

| ID | Screen | Priority | Covers |
|----|--------|----------|--------|
| SCR-01 | Workspace home + nav | Required | App shell, nav, header, typography, spacing, icons |
| SCR-02 | Workflow library | Required | Cards, grid, primary button, page header |
| SCR-03 | Create Workflow dialog | Required | Dialog, creation options, secondary buttons, friction |
| SCR-04 | Workflow builder canvas | Required | Canvas, nodes, edges, toolbar |
| SCR-05 | Node selected + inspector | Required | Inspector, selected state, forms, toggles |
| SCR-06 | Completed run output | Required | Result surface, text formatting, actions, status |
| SCR-07 | Execution in progress | Useful | Progress indicators, step list |
| SCR-08 | Toast notification | Useful | Toast position, styling |
| SCR-09 | Empty state | Useful | Empty-state pattern, onboarding messaging |

**Total requested: 6 Required + 3 Useful + 2 Optional = 11 max, 6 minimum**

SCR-04 and SCR-05 can be captured in sequence (click a node after capturing SCR-04).
SCR-06 and SCR-07 can be captured in sequence (capture during run, then after completion).
