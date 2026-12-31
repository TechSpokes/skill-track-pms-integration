# Quotes and reservations

Endpoint paths were checked against the live documentation on 2026-12-31. Read fields from the live reference.

## What exists

| Need | Endpoint | Key |
| --- | --- | --- |
| Price a stay | `/v2/pms/quotes` | Both |
| Create | `POST /v2/pms/reservations` | Both |
| Search and read | `/v2/pms/reservations` | Both |
| Cancel | `POST /pms/reservations/{reservationId}/cancel` | Both |
| Confirm, check in, check out and undo | `POST /pms/reservations/{reservationId}/...` | Server |
| Change occupants, rates, fees, type, stay | under `/pms/reservations/{reservationId}` | Server |
| Payment plans, insurance policies, deposits | under `/pms/reservations/{reservationId}` | Server |
| Tags, attachments, agreements | under `/pms/reservations/{reservationId}` | Server |
| Policies, reservation types, reasons | under `/pms/reservations` | Server |
| Promo codes | `/v2/pms/promo-codes`, marked beta | Server |
| Groups | `/pms/groups`, marked beta | Server |

## Traps

- A successful create is not a confirmation. Read `status`.
- What a Channel key sees depends on channel settings in Track.
- Quotes can be saved in the property manager's account and listed there.
- `subChannel` is free text on the create request. The documentation lists no filter for it.
- Put your own reference in `alternates`, as a list of `type` and `id` strings. `altConf` is ignored.
- Search matches the start of words, not the middle. Filter by `contactId` or `unitId` for exact results.
- A cancelled reservation stays in the list with the status `Cancelled`.
- Use V2. If existing code still uses V1, read [move-to-v2.md](move-to-v2.md).

Before writing code that quotes, books or cancels, read [booking.md](booking.md).
