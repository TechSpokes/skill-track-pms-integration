# Keys and permissions

Checked against Track's documentation on 2026-12-31. Source: [Which API Key Do I Need?](https://developer.trackhs.com/docs/which-api-key-do-i-need) and [Server API Keys](https://developer.trackhs.com/docs/server-api-keys).

The property manager creates every key in Track. Track support does not issue keys.

## Key types

| Key | Meant for | Reach |
| --- | --- | --- |
| Channel | Selling or booking units | The `Channel API` section and V2 quotes |
| Server | Tools that the property manager runs or trusts | Nearly everything |
| Sales Link | Sending guest data into the CRM | Sales Link endpoints |

One application can hold more than one key. Use the narrowest key for each job.

## What a Channel key cannot do

It can read units, prices, availability and its own reservations, request quotes, and create or cancel reservations. It cannot confirm, check in or check out, and it cannot reach CRM, folios, accounting, owners, housekeeping, maintenance or promo codes.

## Channel settings change the answers

The same call can return less with a Channel key, often without an error. The property manager controls this in the channel's settings.

| Setting | Effect when it is off |
| --- | --- |
| All Units Available | Only units added to the channel |
| Enable Node API | Node calls are refused |
| All Reservations Available | Only this channel's reservations |
| Include Contact | No guest details on reservations |
| Allow Custom Pricing | No custom price on create |

The channel can also decide the guarantee policy, the reservation type and whether bookings stay on `Hold`.

## Roles and expiry

A Server key can be limited by a Track role. It then has the access of a user with that role, and loses endpoints that only a Server key can call.

Changes to the role apply at once. Track says that a few permissions are not enforced for keys yet, so test the limits before relying on them.

A Server key can have an expiry date, which cannot be changed after it is saved. Note it, and plan the replacement.

## 401 and 403

| Status | Meaning | Check |
| --- | --- | --- |
| `401` | Track does not recognize the key | Key, secret, account address, active channel, expiry |
| `403` | The key is known but may not do this | Key type, role, channel setting |

## Storage

Keep keys in a secret store, separate for each property manager. Never put them in browser code, a repository, a log or a chat. For tests from a developer's computer, see [live-calls.md](live-calls.md).
