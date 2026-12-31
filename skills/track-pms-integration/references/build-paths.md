# Where to start for each kind of application

Each path lists the calls in a useful order. They are starting points, not limits. Read the area file for the traps, and confirm fields in the live reference.

The last column of the overview shows whether Track has a guide for the pattern. The others are put together from the reference.

| Application | Key | Track guide |
| --- | --- | --- |
| Booking website or engine | Channel | Yes |
| Channel website, small OTA or distribution sync | One Channel key per manager | Partly |
| Pricing tool | Channel to read, Server to write | Yes |
| Guest messaging | Server | Yes |
| Reviews on a website | Channel or Server | Yes |
| Insurance or damage program | Server | Yes |
| Owner tool | Server | No |
| Housekeeping or maintenance tool | Server | No |
| Accounting or reporting | Server | Partly |
| Marketing and CRM | Server | No |

## Booking website or engine

1. Load `/pms/units`, `/pms/nodes` and the images.
2. Load availability and pricing for each unit.
3. Keep them current with `/pms/units/delta`.
4. Quote with `/v2/pms/quotes`.
5. Create with `/v2/pms/reservations`.
6. Follow changes with `updatedSince` on `/v2/pms/reservations`.
7. Cancel with `/pms/reservations/{reservationId}/cancel`.

Read [booking.md](booking.md) and [sync.md](sync.md) first.

## Channel website, small OTA or distribution sync

A channel website offers homes from one or more property managers and sends each booking to the right one. Follow the booking path above for each manager. Use the delta for units and unit types, and read reservations every few minutes. A manager can sell by unit type, so support `unitTypeId`.

### Connect several managers

Each manager has their own Track account, address and Channel key. The points below are design advice, not Track rules.

1. Store the account with every record. IDs differ between accounts, so `unitId` alone does not identify a home.
2. Check the channel settings in each account, because they decide what the key can see. [keys.md](keys.md) lists them.
3. Map amenities, unit types, nodes and custom fields to your own list. Show unknown values to a person instead of dropping them.
4. Sync each account separately. If one account fails, keep its last good data and leave the others running.
5. Quote and book in the account that owns the home, and store the account with the reservation ID.
6. Follow changes and cancellations in each account.

### Agree with each manager

- who charges the guest, and who pays taxes, fees and refunds
- how the commission is calculated and paid
- which cancellation and guarantee policy applies
- who answers the guest before and during the stay
- what happens to listings and guest data when the manager leaves

Never show one manager's reservations, guests or reports to another. Read [booking.md](booking.md), [sync.md](sync.md) and [privacy.md](privacy.md) first.

## Pricing tool

1. Read units, availability, current pricing and reservations.
2. Calculate outside Track.
3. Agree with the property manager which dates and rate types you may change.
4. Write with `/v2/pms/units/{unitId}/daily-pricing`.
5. Read the values again.

Track describes daily or twice-daily runs as common. Make every write safe to repeat. Read [safe-writes.md](safe-writes.md) first.

## Guest messaging

1. Find the stay and its folio.
2. Read `/v2/pms/folios/{folio_id}/events`, or the thread.
3. Prepare the message and get it approved, or apply rules that the property manager has approved.
4. Send it, then read the events to see the result.

The API cannot add messages from guests. Read [area-messaging.md](area-messaging.md) first.

## Reviews on a website

Load `/channel-management/channel/reviews` once, then use `updatedSince`. A Channel key gives the text and ratings. A Server key adds reservation, guest and unit details, and may need a permission for reviews.

## Insurance or damage program

1. Load reservations by arrival date, or with `scroll`.
2. Follow changes with `updatedSince`.
3. Read `insuranceProducts` and `guestBreakdown` on each reservation.

## Owner tool

Start with `/pms/owners`, their units, and `/pms/owners/statements`. Show each owner only their own records. Read [area-owners.md](area-owners.md) first.

## Housekeeping or maintenance tool

1. Read work orders with `updatedSince`.
2. Join them with arrivals and departures from reservations.
3. Use the separate actions to assign, start and complete.

Read [area-operations.md](area-operations.md) first.

## Accounting or reporting

Read `/pms/accounting/transactions` and `/pms/accounting/charges` with `updatedSince`, and the accounts once a day. Keep it read-only unless the task needs more. Read [area-accounting.md](area-accounting.md) first.

## Marketing and CRM

Read contacts, leads and campaigns with a Server key. Link reservations through `campaignId`. Respect marketing opt-outs, and copy only the personal data that you need. Read [area-guests.md](area-guests.md) first.

## Something else

Describe the result, find the records in [data-model.md](data-model.md), and choose a method from [methods.md](methods.md).
