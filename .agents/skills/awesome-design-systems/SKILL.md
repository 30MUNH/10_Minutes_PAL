---
name: awesome-design-systems
description: Use when building, auditing, or refactoring UI components and design systems based on modern industry standards (Material Design, Apple HIG, Shopify Polaris, Ant Design, Tailwind, Carbon, Radix UI).
---

# Awesome Design Systems Skill

## Overview
A comprehensive reference and instruction set for implementing enterprise-grade design systems, tokens, layout principles, and component architectures for web and mobile applications.

## When to Use
Use when:
- Designing new UI components or design tokens
- Building component libraries or design systems
- Refactoring inconsistent styling or layout slop
- Aligning frontends with industry-standard design languages (Material 3, Apple HIG, Shopify Polaris, Carbon, Ant Design, Radix)

## Key Design System References

### 1. Material Design 3 (Google)
- **Dynamic Color**: HSL/M3 color roles (Primary, Surface, On-Surface, Container variants).
- **Elevation**: Tonal surface elevation (0dp to 24dp) using tint overlays instead of heavy drop shadows.
- **Corner Radii**: Rounded corners scale from `8px` (sm), `12px` (md), `16px` (lg), to `28px` (xl).

### 2. Apple Human Interface Guidelines (HIG)
- **Visuals**: High contrast typography, subtle translucency (`backdrop-filter: blur()`), system font stack (San Francisco / Inter).
- **Interactions**: Fluid micro-animations, tactile feedback, crisp border treatments (`1px solid rgba(255,255,255,0.1)`).

### 3. Shopify Polaris
- **Merchant UX**: Action-oriented design, functional status colors (Success, Warning, Critical, Interactive).
- **Structure**: Clear card boundaries, predictable form field alignment, inline feedback.

### 4. Carbon Design System (IBM)
- **Grid**: Strict 16-column layout grid, 2px focus rings, sharp or minimal radiuses for data-dense dashboards.
- **Theme**: Seamless Dark/Light theme token swapping.

## Best Practices & Implementation Rules
1. **Design Tokens First**: Always define colors, typography scales, spacing scales, and shadows in CSS custom properties (`:root`).
2. **Spacing Grid**: Enforce an 8px / 4px optical grid for margin and padding.
3. **Accessibility**: Ensure all text elements satisfy WCAG AA contrast (minimum 4.5:1 ratio).
4. **Motion**: Use subtle, hardware-accelerated CSS transitions (e.g. `transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)`).
