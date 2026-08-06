# PAL / MindPal First 10 Minutes — Onboarding Redesign Case Study

This repository contains the complete Product Growth + UX case study and interactive prototype redesigning PAL's first 10 minutes from signup to first value moment.

## Quick Start & Verification Commands

```bash
# 1. Install dependencies
npm install

# 2. Run TypeScript type check
npm run typecheck

# 3. Run Linter
npm run lint

# 4. Run Automated Test Suite (10 test files, 23 tests)
npm run test

# 5. Start Development Server
npm run dev

# 6. Build Production Bundle
npm run build
```

## Route Architecture (10 Routes)

- `/` — Executive overview & reviewer portal
- `/current-funnel` — Current onboarding journey & drop-off diagnosis (illustrative model — not PAL production data)
- `/first-run` — Golden Path Step 1: Business outcome selection
- `/first-run/input` — Golden Path Step 2: 1 real input (Company URL)
- `/first-run/execute` — Golden Path Step 3: 6-step progressive execution
- `/first-run/result` — Golden Path Step 4: Personalized deliverable & 1-click refinement
- `/first-run/workflow` — Golden Path Step 5: Workflow reveal & customization
- `/activation` — PFV10 activation metric definition & 23-event analytics dictionary
- `/experiments` — A/B experiment design (Control vs Treatment) & 10 product risks
- `/docs` — Case study deliverable mapping & research methodology

## Current Status

| Dimension | Status |
|---|---|
| **Phase A** (logic, state machine, engines, analytics, 23 tests) | ✅ COMPLETE |
| **Phase B** (functional visual implementation) | ✅ COMPLETE |
| **Phase C** (technical verification: typecheck, lint, test, build) | ✅ COMPLETE |
| **Authenticated PAL visual fidelity** | ⚠️ PARTIALLY VERIFIED |
| **Remaining visual patterns** | INFERRED where screenshot evidence was unavailable |

### Evidence Basis

- **SCR-01** (workspace home): PROVIDED — VERIFIED_USER_SESSION
- **SCR-02** (workflow library): PROVIDED — VERIFIED_USER_SESSION
- **SCR-03 through SCR-06**: NOT PROVIDED — patterns are INFERRED from documentation and SCR-01/SCR-02 extensions
- **Font**: Inter is an implementation fallback. PAL's exact product font remains unverified.
- **Funnel data**: All drop-off percentages are illustrative models — not measured PAL production data.

### Screenshot Privacy

SCR-01 and SCR-02 contain a visible personal name. These files are kept local-only and must be redacted before public deployment. See `docs/verification-results.md` for details.
