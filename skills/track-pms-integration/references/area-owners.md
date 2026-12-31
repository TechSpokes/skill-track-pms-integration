# Owners

Endpoint paths were checked against the live documentation on 2026-12-31. Read fields from the live reference. Everything here needs a Server key.

## What exists

| Need | Endpoint |
| --- | --- |
| Owners | `/pms/owners` |
| Units of an owner | `/pms/owners/{ownerId}/units` |
| Contracts | `/pms/owners/contracts` |
| Statements | `/pms/owners/statements` |
| One statement as PDF | `/pms/owners/statements/{statementId}/pdf` |
| Statement details | its `/reservations` and `/transactions` |
| Create many statements | `/pms/owners/statements/bulk-generate` |
| Transactions, charges, payments | under `/pms/owners/{ownerId}` |
| Shared ownership | `/pms/owners/fractionals` |

## Traps

- Owner data is financial and personal. Show each owner only their own records, and check this in your application, because the key can read all of them.
- A unit has one standard owner at a time, and overlapping dates are rejected.
- Owner split on company contacts is a percentage from 0 to 100.
- Bulk statements run as a job. Read the job until it finishes.
- A charge linked to a bill must be changed through the bill.
- Any value of `hasDeferredBalance` returns owners with a deferred balance, even `0`.
- An owner's custom fields are those of its company.
