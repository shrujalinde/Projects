# Antigravity / Copilot workflow

Use this repository as the source of truth. Do not create a second ORDERMIND folder or parallel application in Google AI Studio.

## First prompt — inspect only

```text
Read AGENTS.md, README.md, PROJECT_PLAN.md and docs/ARCHITECTURE.md.
Inspect the current repository without modifying files.
Report the current structure, dependencies, implemented features, incomplete features,
security gaps and the next three smallest implementation tasks.
Do not create or overwrite code yet.
```

## Implementation prompt template

```text
Implement only this task: [ONE TASK].

Before editing:
1. Inspect the relevant files and their callers.
2. Explain the implementation approach briefly.
3. Identify data assumptions and security implications.

While editing:
- Follow AGENTS.md and the existing folder boundaries.
- Keep business rules in src/features, not in React components.
- Validate inputs and handle errors.
- Do not add fake buttons or claim unfinished modules are functional.
- Add/update tests for business rules.

After editing:
- Run npm run lint, npm run typecheck, npm test and npm run build where possible.
- Report changed files, actual test results, known limitations and the next task.
- Update PROJECT_PLAN.md only for work that is actually complete.
```

## Recommended implementation order

1. Add typed Supabase database access and authentication.
2. Add organisation creation and membership / role checks.
3. Add CRUD for customers, suppliers and materials.
4. Add order CRUD and material requirements.
5. Add transaction-safe batch allocation (no over-allocation).
6. Extend impact propagation to multiple material requirements.
7. Add dynamic React Flow graph backed by real dependency data.
8. Add finance inputs and dated cash-flow calculations.
9. Add recovery options with documented feasibility constraints.
10. Add private document upload, Gemini structured extraction and human confirmation.
11. Add audit trail, integration tests and deployment verification.

Do not implement all steps in one agent run.

## Copilot usage

Use Copilot for a contained code review, explanation or bug fix. Give it a file or function and a specific expected behaviour. Avoid asking it to rewrite the architecture or duplicate Antigravity's changes.
