# Recent changes that affect code

Read through v1.19 on 2026-12-31. Entries are summaries; open the changelog entry for details. Almost all describe existing behavior that was documented wrongly before.

## Deadline

| When | What | Do now |
| --- | --- | --- |
| As early as mid-January 2027 | Guest message thread, event and notification IDs move from integers to UUIDs | Store IDs as strings, sort by `createdAt` |

## Behavior that breaks silently

These cause no error, so check existing code for them.

| Situation | Result | Version |
| --- | --- | --- |
| `true` or `false` in a query string | May be read wrongly; send `1` or `0` | v1.18 |
| `altConf` in a V2 create | Ignored; use `alternates` with `type` and `id` | v1.16 |
| Both `payment` and `holdCard` sent | Only the one for the policy type is used | v1.17 |
| `typeId` sent with a Channel key | Ignored when the channel sets a type | v1.17 |
| Leftmost `X-Forwarded-For` as guest IP | Can be forged | v1.18 |
| Unknown `sortColumn` | Usually falls back to `id` | v1.14, v1.17 |
| `removed` read as new removals | It is the full list on every call | v1.14 |
| Empty availability read as open | Treat it as a failed sync | v1.18 |
| Promo codes listed without a filter | Includes non-public codes | v1.14 |
| `tags=` on owners, bare `reviewStatus=` on reviews | Ignored; use the `[]` form | v1.12, v1.19 |

## Paths and names that were documented wrongly

| Correct | Previously documented | Version |
| --- | --- | --- |
| `/v2/pms/guest-communications/threads/{id}/send` | `.../events/send` | v1.16 |
| `/pms/housekeeping/work-order/{id}/access-code` | `work-orders` | v1.16 |
| `/crm/leads/statuses` | `/crm/leads/status` | v1.14 |
| `departureDate` filter on promo codes | `DepartureDate` | v1.14 |
| `inHouse` on guest messages | `inhouse` | v1.18 |
| `hasDeferredBalance` on owners | `hasDefferedBalance` | v1.19 |

Many collection names under `_embedded` were also corrected. Read the name from the live reference.

## New options

- A Server key can be limited by a Track role (v1.18).
- Reservations V2 accepts a saved quote through `quoteId`, and quotes can re-price an existing reservation without saving (v1.18, v1.19).
- `updatedSince` is documented on more accounting, folio and owner collections (v1.10 to v1.15).
- Companies and owners have a writable `custom` object for custom fields (v1.17).
- Unit block reasons can be listed, and creating a unit block requires `reasonId` (v1.16).

## Real API changes

- Room type values for Marriott, Booking.com and Expedia are now validated for every account (v1.16).

## Found by comparing definitions

These differences between the files of 2026-10-03 and 2026-12-31 are not all in the changelog.

| Change | Consequence |
| --- | --- |
| Confirm, check in, check out and undo left `Channel API` | They need a Server key |
| V1 create, `POST /pms/reservations`, left the Server section | Documented for Channel keys only |
| Node images can be created, changed and deleted | Newly documented for Server keys |
| Insurance policies of a reservation can be read | Newly documented for Server keys |
| Payments of a vendor bill can be read | Newly documented for Server keys |
| A reservation fee can be deleted in V2 | Newly documented for Server keys |

No retirement notice was found for V1 create. Track's policy says that documentation may be removed while an old version is phased out. Track recommends V2. Plan [the move](move-to-v2.md) for code that still creates V1 reservations, first where it uses a Server key.
