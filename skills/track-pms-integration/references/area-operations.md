# Housekeeping, maintenance and access

Endpoint paths were checked against the live documentation on 2026-12-31. Read fields from the live reference. Everything here needs a Server key.

## What exists

| Need | Endpoint |
| --- | --- |
| Cleaning work orders | `/pms/housekeeping/work-orders` |
| Checklist items and comments | `/pms/housekeeping/work-orders/{workOrderId}/tasks` |
| Clean types, zones, inventory | under `/pms/housekeeping` |
| Clean status of a unit | `/pms/units/{unitId}/clean-status` |
| Maintenance work orders | `/pms/maintenance/work-orders` |
| Problems and zones | `/pms/maintenance/problems`, `/pms/maintenance/zones` |
| Photos on work orders | their `/photos` |
| Door codes for a stay | `/pms/reservations/{reservationId}/access-code` |
| Door codes for a cleaning order | `/pms/housekeeping/work-order/{workOrderId}/access-code` |
| Door codes for a maintenance order | `/pms/maintenance/work-order/{workOrderId}/access-code` |
| Security codes | `/pms/security-codes` and per unit, unit type or node |
| Task list templates | `/pms/task-lists` |

## Traps

- The access code path uses `work-order`, without an `s`. All other work order paths use `work-orders`.
- Start, assign, complete, cancel and process are separate `POST` actions, not status updates.
- Housekeeping status filters use lowercase values, such as `not-started` and `in-progress`.
- In housekeeping, `startDate` and `endDate` filter on the scheduled time only.
- Both work order lists accept `updatedSince`, `unitId` and `reservationId`.
- A maintenance work order can block check-in. Confirm before setting `blockCheckin`.
- Cancelling a reservation with a Channel key also cancels its work orders.
- Access and security codes open real doors. Never log or store them, or show them to anyone who does not need them.
- The live reference shows task lists with an extra `/api` in the path. Test the address before relying on it.
