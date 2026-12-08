# Initial relational data model

Main relationships:

- Organisation 1—many organisation members, customers, suppliers, materials, batches, orders, disruptions and documents.
- Supplier 1—many supplier batches.
- Material 1—many supplier batches and order material requirements.
- Customer 1—many orders.
- Order 1—many material requirements.
- Supplier batch many—many order material requirements through batch allocations.
- Disruption belongs to an organisation and may reference a supplier batch.
- Recovery scenario belongs to a disruption.

The SQL migration adds organisation IDs to tenant-owned tables, composite foreign keys for same-organisation relationships where practical, and row-level security policies. Review every new relationship and policy as the schema grows.
