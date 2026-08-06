# PAL Design Token Audit

> **Status**: PARTIALLY VERIFIED. Tokens were estimated from two authenticated screenshots (`SCR-01`, `SCR-02`). No values were obtained from source code or browser computed styles. Canvas, inspector, result, and dialog tokens are INFERRED — SCR-03 through SCR-06 were not provided.

## Classification Key

| Classification | Meaning |
|---|---|
| **VERIFIED_BRAND_ASSET** | Extracted from verified brand material (e.g., SVG logo `fill` attribute) |
| **ESTIMATED_FROM_SCREENSHOT** | Visually sampled from SCR-01 or SCR-02; not from source code or `getComputedStyle` |
| **NEW_SEMANTIC_TOKEN** | Created for this prototype; not observed in any PAL screenshot |
| **INFERRED** | Estimated from official documentation descriptions or general SaaS conventions |

## 1. Brand Color

| Token | Value | Classification | Source |
|---|---|---|---|
| `--color-accent` | `#5A51E6` | VERIFIED_BRAND_ASSET | SVG logo `fill`; also observed as button background in SCR-01 & SCR-02 |

## 2. Tokens Estimated from Authenticated Screenshots (SCR-01, SCR-02)

These values were visually sampled from screenshots. They are NOT exact — they were not obtained from browser DevTools `getComputedStyle` or PAL source code.

| Token | Value | Classification | Source |
|---|---|---|---|
| `--color-accent-soft` | `#eeebfe` | ESTIMATED_FROM_SCREENSHOT | Nav active item bg in SCR-01 |
| `--color-app-bg` | `#f8f9fc` | ESTIMATED_FROM_SCREENSHOT | Main content area tint in SCR-01 |
| `--color-sidebar-bg` | `#ffffff` | ESTIMATED_FROM_SCREENSHOT | Sidebar bg in SCR-01 |
| `--color-sidebar-border` | `#f0f0f5` | ESTIMATED_FROM_SCREENSHOT | Faint sidebar right edge in SCR-01 |
| `--color-header-bg` | `#ffffff` | ESTIMATED_FROM_SCREENSHOT | Top bar bg in SCR-02 |
| `--color-surface-card` | `#ffffff` | ESTIMATED_FROM_SCREENSHOT | Workflow card bg in SCR-02 |
| `--color-surface-card-border` | `#e5e7eb` | ESTIMATED_FROM_SCREENSHOT | Card border in SCR-02 |
| `--color-surface-subtle` | `#f3f4f6` | ESTIMATED_FROM_SCREENSHOT | Run count pill bg in SCR-01 |
| `--color-input-bg` | `#ffffff` | ESTIMATED_FROM_SCREENSHOT | Mindie prompt box bg in SCR-01 |
| `--color-input-border` | `#e5e7eb` | ESTIMATED_FROM_SCREENSHOT | Search bar border in SCR-02 |
| `--color-input-border-focus` | `#5A51E6` | ESTIMATED_FROM_SCREENSHOT | Focus glow border in SCR-01 |
| `--color-text-primary` | `#111827` | ESTIMATED_FROM_SCREENSHOT | Heading text in SCR-01 |
| `--color-text-secondary` | `#4b5563` | ESTIMATED_FROM_SCREENSHOT | Label text in SCR-02 |
| `--color-text-muted` | `#9ca3af` | ESTIMATED_FROM_SCREENSHOT | Placeholder text in SCR-01 |
| `--color-text-on-accent` | `#ffffff` | ESTIMATED_FROM_SCREENSHOT | Button text on purple bg in SCR-01 |
| `--color-nav-active-text` | `#5A51E6` | ESTIMATED_FROM_SCREENSHOT | Active nav text in SCR-01 |
| `--color-success` | `#166534` | ESTIMATED_FROM_SCREENSHOT | Published badge text in SCR-01 |
| `--color-success-bg` | `#dcfce7` | ESTIMATED_FROM_SCREENSHOT | Published badge bg in SCR-01 |
| `--sidebar-width` | `240px` | ESTIMATED_FROM_SCREENSHOT | Measured from SCR-01 viewport ratio |
| `--header-height` | `56px` | ESTIMATED_FROM_SCREENSHOT | Measured from SCR-02 header row |
| `--radius-sm` | `8px` | ESTIMATED_FROM_SCREENSHOT | Button corners in SCR-01 |
| `--radius-md` | `12px` | ESTIMATED_FROM_SCREENSHOT | Search input corners in SCR-02 |
| `--radius-lg` | `16px` | ESTIMATED_FROM_SCREENSHOT | Card corners in SCR-02 |
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.06)` | ESTIMATED_FROM_SCREENSHOT | Faint card shadow in SCR-02 |
| `--shadow-focus` | `0 0 0 3px rgba(90,81,230,0.2)` | ESTIMATED_FROM_SCREENSHOT | Focus glow ring in SCR-01 |

## 3. New Semantic Tokens (Not Observed in PAL)

These were created for this prototype's usability and do not claim to match PAL's actual implementation.

| Token | Value | Classification | Rationale |
|---|---|---|---|
| `--color-accent-hover` | `#4b42d4` | NEW_SEMANTIC_TOKEN | Darkened hover variant; hover state not captured |
| `--color-accent-active` | `#3e36b8` | NEW_SEMANTIC_TOKEN | Active press state; not captured |
| `--color-accent-focus` | `rgba(90,81,230,0.25)` | NEW_SEMANTIC_TOKEN | Focus ring alpha; ring observed but alpha not measured |
| `--color-header-border` | `#ebebf0` | NEW_SEMANTIC_TOKEN | Header bottom border; not distinctly visible |
| `--color-surface-card-hover` | `#f9fafb` | NEW_SEMANTIC_TOKEN | Card hover bg |
| `--color-surface-muted` | `#f9fafb` | NEW_SEMANTIC_TOKEN | Muted surface variant |
| `--color-input-border-hover` | `#d1d5db` | NEW_SEMANTIC_TOKEN | Hover border |
| `--color-warning` | `#92400e` | NEW_SEMANTIC_TOKEN | Warning text |
| `--color-warning-bg` | `#fef3c7` | NEW_SEMANTIC_TOKEN | Warning bg |
| `--color-danger` | `#991b1b` | NEW_SEMANTIC_TOKEN | Danger text |
| `--color-danger-bg` | `#fee2e2` | NEW_SEMANTIC_TOKEN | Danger bg |
| `--font-family-product` | `Inter, ...` | INFERRED | See font disclaimer below |
| `--radius-xs` | `4px` | NEW_SEMANTIC_TOKEN | Small radius for accents |
| `--radius-full` | `9999px` | NEW_SEMANTIC_TOKEN | Pill shape radius |
| `--control-height` | `40px` | NEW_SEMANTIC_TOKEN | Control height |
| `--content-max-width` | `1040px` | NEW_SEMANTIC_TOKEN | Content max-width |

## 4. Inferred Canvas & Builder Tokens (SCR-04, SCR-05 Missing)

| Token | Value | Classification | Source |
|---|---|---|---|
| `--color-canvas-bg` | `#f8fafc` | INFERRED | Documentation describes a canvas area |
| `--color-canvas-grid` | `#e2e8f0` | INFERRED | Docs describe dotted grid |
| `--color-node-bg` | `#ffffff` | INFERRED | Extends card pattern from SCR-02 |
| `--color-node-border` | `#cbd5e1` | INFERRED | Not directly observed |
| `--color-node-selected` | `#5A51E6` | INFERRED | Extends brand color to selected state |
| `--color-edge-line` | `#94a3b8` | INFERRED | Not observed |
| `--color-inspector-bg` | `#ffffff` | INFERRED | Not observed |
| `--color-inspector-border` | `#e2e8f0` | INFERRED | Not observed |

## 5. Font Disclaimer

Inter is an implementation fallback chosen for legibility and visual similarity to common SaaS product fonts. PAL's exact authenticated-product font remains **unverified**. No font-family value was obtained from PAL source code, CSS bundle, or browser computed styles. The font is classified as **INFERRED**.
