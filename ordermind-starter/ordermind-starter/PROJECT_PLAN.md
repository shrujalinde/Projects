# ORDERMIND implementation plan

## Scope order

- [x] Repository foundation and documented architecture
- [x] Clean application shell and navigation
- [x] Illustrative dashboard state (clearly marked as demo data)
- [x] Initial relational database migration with RLS baseline
- [x] Private Storage bucket access-policy template
- [x] Deterministic financial calculation module
- [x] Deterministic single-batch disruption impact module
- [x] Unit tests for the calculation modules
- [ ] Supabase authentication and organisation onboarding
- [ ] Database CRUD for customers, suppliers, materials and orders
- [ ] Batch allocation transactions and concurrency protection
- [ ] Multiple-material dependency propagation
- [ ] Dynamic Order Impact Graph backed by database records
- [ ] Recovery alternatives and transparent comparison
- [ ] Private document upload and Storage policies
- [ ] Gemini purchase-order extraction with schema validation and human review
- [ ] Audit log and evidence references
- [ ] End-to-end, permission and deployed-environment tests
- [ ] Final public deployment and competition submission checks

## Definition of done for every feature

1. Data contract and validation schema are defined.
2. Business rules are implemented outside UI components.
3. Error and empty states are handled.
4. Tests cover normal, boundary and invalid input.
5. Permissions are enforced server-side and in database policies.
6. README / architecture documentation is updated.
7. The deployed version is checked when the feature is included in a release.
