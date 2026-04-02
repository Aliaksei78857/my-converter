# Bug Fix Prompt Template

Use this template to ask Copilot to fix a bug in `my-converter`.

## Stage 1: Gather Information
- Problem Description (required): issue, expected vs actual behavior, affected flow.
- Reproduction Steps (required): explicit steps, environment, input values.
- Context (required): dev or prod, browser, error messages, last known good state.
- Additional Info (optional): workarounds, affected currency pairs, URL params, API/logic hints.

> Output: clear bug summary, scope, and missing info queries.

## Stage 2: Create & Propose Fix Plan
### Analysis
- Reproduce with current app version (`npm run dev`).
- Identify likely involved files/logic: `app/page.tsx` (conversion routine, URL param sync, localStorage history), `components/*`, and `utils/*`.
- Check URL state sync (e.g. `window.location` + `history.replaceState`) and storage patterns (`utils/storage.ts`).
- Validate related API rates path: `app/api/rates/route.ts`.
- Confirm TypeScript types in `types/`.

### Plan structure
1. Root Cause
2. Affected files
3. Implementation approach
4. Test strategy
5. Risk assessment

> Ask user: "Ready to proceed with this plan? Please review and confirm before I implement the fix."

## Stage 3: Execute Fix (after approval)
### Implementation
- Apply minimal patch in identified files.
- Keep patterns: App Router server components, dedicated client components with `use client` for hooks/localStorage.
- Type safety and feature parity.

### Tests
- `npm run test`
- Targeted tests with RTL queries (`getByRole`, `getByLabelText`).
- Update/add tests in same folder (`X.test.tsx`).
- Mock API as needed using mocks + `jest.setup.ts`.

### Validation
- Run app (`npm run dev`) and reproduce bug scenario.
- Verify fixed behavior and no regressions.

### Summary report
1. Root cause
2. Implementation changes
3. Test updates
4. Browser validation

## Bug example (pre-filled)
### Description
- Bug: conversion history is lost after page refresh.
- Expected: previous conversions persist across refresh via localStorage.
- Actual: history cleared on reload.
- Affected files: `app/page.tsx`, `utils/storage.ts`, `components/ConversionHistory.tsx`.

### Reproduction steps
1. Run app and submit conversion.
2. History appears.
3. Refresh page.
4. History disappears.

### Relevant files
- `app/page.tsx`
- `components/ConversionHistory.tsx`
- `utils/storage.ts`
- `app/api/rates/route.ts`

### Fix requirements
- Minimal local changes.
- Preserve/extend tests.
- Follow app/router patterns.
- No window access in server components.

### Suggested implementation
1. `utils/storage.ts`: robust load fallback.
2. `app/page.tsx`: hydrate state on mount.
3. `components/ConversionHistory.tsx`: render history via prop.
4. Add regression test.

### Acceptance criteria
- History persists after reload.
- Tests pass.
- No new side effects.

### Resolved issue example
- UI bug: currency select options were rendered without visible text due to empty `<option>` content.
- Fix: populate each option with the currency code (`{c}`).
- Confirmed with test coverage in `components/CurrencySelect.test.tsx`.

