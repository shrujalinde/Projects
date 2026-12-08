# ORDERMIND agent instructions

Before changing code, read `README.md`, `PROJECT_PLAN.md` and `docs/ARCHITECTURE.md`.

## Architecture boundaries

- `src/app/` owns routes, layouts and HTTP request/response handling.
- `src/components/` owns reusable presentation. Do not put database queries or business calculations in UI components.
- `src/features/` owns manufacturing domain types, input schemas and business rules.
- `src/lib/` owns infrastructure clients and shared utilities.
- `supabase/` owns versioned SQL migrations and Storage policies.
- `tests/` owns tests for business-critical logic.

## Non-negotiable rules

1. Work on one small task at a time. Do not generate the entire product in one pass.
2. Inspect existing files before editing. Do not replace working code or delete files without explaining why.
3. Never invent data, customer facts, supplier lead times, prices or business assumptions. Label demo data as illustrative.
4. Gemini may extract/classify/explain. TypeScript domain functions calculate financial and scheduling results.
5. Validate every external input with Zod or a database constraint.
6. Keep API keys and privileged Supabase keys server-side. Never add secrets to source control.
7. Verify organisation membership server-side and use RLS. Never trust an organisation ID supplied by the browser as proof of access.
8. Batch allocation must be transactional and prevent over-allocation.
9. Add unit tests for every new calculation or decision rule.
10. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` after substantial changes. Report any check that could not be run.
11. Update `PROJECT_PLAN.md` and relevant documentation when a module changes.
12. Keep the competition repository on a single `main` branch and under 10 MB.

## Required response after each task

Report:
- files created or changed;
- behaviour implemented;
- tests executed and their results;
- known limitations or assumptions;
- the next smallest recommended task.

Do not mark a feature complete merely because a page or button exists. It is complete only when its end-to-end behaviour works and has been tested.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
