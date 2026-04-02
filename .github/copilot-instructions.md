# Copilot Instructions for my-converter

This file provides local guidance for Copilot and AI-assisted workflows in this repository.

## Project Summary
- Next.js 14 App Router application.
- Currency converter with real-time exchange rates.
- TypeScript, Tailwind CSS, Jest + React Testing Library.

## Expectations
- Keep changes minimal and focused.
- Follow repository conventions from existing code, especially App Router patterns.
- Co-locate tests with components.
- Prefer strict TypeScript and no runtime exceptions.

## Testing
- Run `npm test` or `npm run test:watch`.
- Use `jest.setup.ts` for mocks.

## Notes
- Prefer `app/` routes to `pages/`.
- Add any global guidance or instructions needed for future contributors.

## Session Management (for AI agents)
- Always create and update a structured todo list at the start of each multi-step request.
- Store progress in `copilot_session.log` (or a similar temp file) for long-running tasks.
- Mark each todo item as `not-started`, `in-progress`, or `completed`.
- After each task, summarize status and next steps before continuing.

## Architecture Patterns
- Keep components small, reusable, and focused; co-locate component + test files.
- Server components (default) for data fetching and static display; client components (`'use client'`) for interactivity and hooks.
- Use dedicated hooks (`useExchangeRates`, `useConverter`) for business logic and side effects.
- Maintain URL-first state sync via `useSearchParams`; avoid local-only stale state for conversions.

## Testing Conventions
- Write tests for behavior and edge cases, not just implementation details.
- Use Testing Library queries (`getByRole`, `getByLabelText`) and avoid `querySelector`.
- Mock external fetch calls in tests and set up global Jest mocks in `jest.setup.ts`.
- Include tests in the same folder as the component (`X.test.tsx`).

## Critical Gotchas
- No `next/dynamic` with `{ ssr: false }` in Server Components; create dedicated Client Components instead.
- Keep rate API fallback logic in `/app/api/rates/route.ts` and cover it in tests.
- Avoid unvalidated user input in URL params; sanitize and default safely.
- Do not commit secrets; use `.env.local` for environment variables.