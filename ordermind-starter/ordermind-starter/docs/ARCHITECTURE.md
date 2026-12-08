# Architecture

## Runtime flow

```text
Browser (Next.js UI)
       |
       v
Next.js Server Components / Route Handlers
       |                         |
       v                         v
Supabase (Postgres/Auth/Storage)  Gemini API (server only)
       |
       v
Deterministic domain modules
  - Impact Engine
  - Financial Engine
  - Recovery comparison (planned)
```

## Layer responsibilities

- `src/app`: route composition, layouts and HTTP boundaries only.
- `src/components`: reusable presentation components; no direct SQL or financial rules.
- `src/features`: domain types, Zod schemas and deterministic business logic.
- `src/lib`: infrastructure clients and shared helpers.
- `supabase/migrations`: reproducible schema changes and database security policies.
- `tests`: business-rule tests independent of the UI.

## Non-negotiable boundaries

1. Gemini may extract, classify and explain. It must not be the source of truth for arithmetic or database state transitions.
2. Validate AI output with a schema, show extracted values to a human, and persist only after confirmation.
3. Never accept organisation IDs as proof of permission. Verify membership server-side and enforce RLS.
4. Batch allocation must be transactional and prevent allocated quantity from exceeding available quantity.
5. Every recommendation should expose assumptions, costs, dates and supporting records.
6. Keep secrets server-side. A Supabase publishable key is not a substitute for RLS.

## Initial MVP model limits

The initial impact function accepts one batch dependency per order. Extend the graph traversal and scheduling rules before representing multiple-material or factory-capacity constraints.
