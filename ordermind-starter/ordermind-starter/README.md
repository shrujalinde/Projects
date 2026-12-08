# ORDERMIND

![ORDERMIND brand mark](public/brand/ordermind-mark.svg)

**AI-Assisted Manufacturing Order Impact & Recovery Intelligence Platform**

> Competition starter repository. This repository contains the application shell, initial data model, API examples and tested deterministic calculation modules. It is not yet a completed ERP or a production-ready multi-tenant product.

## 1. Selected vertical

**Industries** — manufacturing SMEs managing customer orders, supplier commitments, material batches and delivery obligations.

## 2. Problem

Manufacturing teams often track orders, suppliers, materials, quality status and payment commitments in disconnected tools. A disruption to one shared material batch can affect several orders, their delivery dates, profitability and cash requirements. Teams need a traceable way to understand downstream impact and compare recovery choices.

## 3. Target audience

- Operations and production managers at small and medium-sized manufacturers.
- Procurement and supply-chain coordinators.
- Finance managers who need to understand order-level cash exposure.

## 4. Proposed solution

ORDERMIND connects orders to material requirements and supplier batches. It is designed to propagate a disruption through those dependencies, recompute schedule and financial effects, and compare feasible recovery scenarios. Gemini is reserved for document extraction and explanation; deterministic application code remains responsible for calculations.

## 5. Approach and logic

1. Register an organisation and its users.
2. Record suppliers, materials, batches, customer orders and order material requirements.
3. Allocate batches to order requirements.
4. Record a disruption such as a supplier delay, shortage or quality rejection.
5. Identify orders linked to the disrupted batch and recompute a simplified schedule impact.
6. Calculate profitability and dated cash exposure with deterministic functions.
7. Compare recovery options using explicit assumptions and show the evidence behind each result.

**MVP scheduling assumption:** the starter impact engine models one required batch per order input and a fixed production duration. It is not a finite-capacity factory scheduler. Extend the model to multiple required materials, working calendars, machine capacity and labour constraints before claiming full scheduling optimisation.

## 6. Technology stack

- Next.js App Router, React and TypeScript
- Tailwind CSS v4 and Lucide icons
- Supabase PostgreSQL, Auth and private Storage (integration helpers included; credentials and policies must be configured)
- Google Gemini JavaScript SDK (server-only client helper included; document workflow still needs implementation)
- Zod validation, Decimal.js for financial arithmetic
- React Flow (`@xyflow/react`) for the dependency visualisation (dependency installed; graph UI is a planned module)
- Vitest for deterministic engine tests
- Vercel for public deployment

## 7. Architecture at a glance

![ORDERMIND system architecture](public/diagrams/system-architecture.svg)

![ORDERMIND order impact workflow](public/diagrams/order-impact-flow.svg)

## 8. Repository map

```text
ordermind/
├── docs/                 # Architecture, demo scenario, data model
├── public/               # Brand mark and diagrams (SVG; lightweight)
├── src/
│   ├── app/              # Routes and API route handlers
│   ├── components/       # Shared layout and UI components
│   ├── features/         # Domain modules: impact, finance, recovery, orders
│   ├── lib/              # Supabase, Gemini and shared utilities
│   └── types/            # Shared application types
├── supabase/migrations/  # Versioned SQL schema and RLS policies
├── tests/                # Unit tests for business-critical logic
├── .env.example          # Names of required environment variables only
└── README.md
```

## 9. Run locally

Prerequisites: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`npm install` creates `package-lock.json`; commit that file so the GitHub Actions workflow can use reproducible `npm ci` installs.

Open http://localhost:3000. The initial dashboard uses clearly labelled illustrative data. Set Supabase and Gemini values in `.env.local` only when implementing those integrations.

Quality checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## 10. Database setup

Apply `supabase/migrations/0001_initial_schema.sql` to a new Supabase project using the SQL Editor or Supabase CLI. The migration enables RLS and adds organisation-membership policies. Review and test all policies with separate test users before storing real customer data. Do not use a service-role/secret key in browser code.

Create a **private** Supabase Storage bucket named `order-documents`, then apply `supabase/storage-policies.sql`. Store object paths as `<organization-uuid>/<random-file-name>`. Test cross-organisation access before enabling document uploads.

## 11. Environment variables

| Variable | Purpose | Exposure |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Browser-visible |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key; RLS is still mandatory | Browser-visible |
| `GEMINI_API_KEY` | Gemini Developer API key | Server only |
| `GEMINI_MODEL` | Model ID chosen after testing in AI Studio | Server only |

Never commit `.env.local`, secrets, credentials, service-role keys, customer documents or private data.

## 12. Deployment

1. Push the project to a **public** GitHub repository using only the `main` branch for the competition requirement.
2. Import that repository into Vercel.
3. Add environment variables in Vercel Project Settings → Environment Variables.
4. Apply the SQL migration to the production Supabase project.
5. Deploy and test the public URL in a signed-out browser and with a test account.
6. Verify all essential workflows and API routes against the deployed environment.

## 13. Assumptions and limitations

- Dashboard values in the starter UI are illustrative only.
- Authentication screens and complete organisation onboarding are not implemented yet.
- Supabase helper clients and an initial schema are provided, but database CRUD workflows must still be implemented and tested. Initial RLS policies enforce membership and basic role-specific read/write privileges. Review and penetration-test them before handling real data. Storage policies are a template and must be applied and tested.
- The impact engine is a transparent baseline model, not an optimiser or a guarantee of real production feasibility.
- The recovery engine, full graph UI, AI document-extraction route and AI assistant are planned modules, not finished features.
- A public deployment of this starter alone is not a complete competition submission. Complete and test end-to-end workflows before submitting.

## 14. Live application

Add the deployed Vercel URL here after deployment: `https://YOUR-PROJECT.vercel.app`

## 15. Optional evidence

Add screenshots, a short demo video, sample input/output files and test evidence here when available. Do not commit confidential manufacturer documents.
