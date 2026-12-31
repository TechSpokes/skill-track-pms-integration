# Errors and missing data

Checked against changelog v1.19 on 2026-12-31. Read the response body first; it often names the field.

Say who must act: the developer, or the property manager in Track.

## Read the error

Track's error bodies usually contain `type`, `title`, `status` and `detail`, and sometimes `validation_messages` with the field. The `type`, a `code` or the detail often names the problem.

## Status codes

| Status | Usual cause | Fix |
| --- | --- | --- |
| `400` on a list | Page `0` | Start at page `1` |
| `401` | Wrong or expired key, wrong account address, inactive channel | See [keys.md](keys.md) |
| `403` | Key type, role or channel setting | See [keys.md](keys.md) |
| `404` | Inactive unit, unit not on the channel, or old path | Check the record, then [changes.md](changes.md) |
| `409` on a list | Page after the last one | Stop paging |
| `422` | A field is missing or not valid | Read the code in the body |
| `200` with an empty list | Nothing matches, or the key cannot see it | Check filters and channel settings |

## One account works, another does not

When the same code works for one property manager and fails for another, compare the accounts before you look for a bug or write to Track:

1. Check that both keys are of the same type.
2. Ask both managers for their channel's API settings, without keys. [keys.md](keys.md) lists them.
3. Compare the reservation mode, the guarantee policy and the settings of the unit.
4. Send the same request to both accounts and compare the response bodies.

Do not name one manager to the other.

## Codes on booking

| Code | Meaning | Who |
| --- | --- | --- |
| `CONTACT_REQUIRED` | Both or neither of `contact` and `contactId` | Developer |
| `SINGLE_PAYMENT_TYPE` | More or less than one payment method | Developer |
| `PAYMENT_CHANNEL` | Method not allowed on this channel | Property manager |
| `INVALID_CANCEL_POLICY` | Policy inactive or missing on the unit | Property manager |
| "Rate type is invalid or not active." | The `rateTypeId` cannot be used | Developer; leave it out or take it from the unit's pricing |
| No rate type found for a quote | No rate for these dates, stay length, unit or channel | Property manager |

## No error, wrong result

| Symptom | Likely cause |
| --- | --- |
| Reservation stays on `Hold` | See [booking.md](booking.md) |
| New contact on every booking | No email or phone sent |
| Yes or no filter returns the wrong records | `true` or `false` instead of `1` or `0` |
| Filter or sort has no effect | Unknown name, or a list without `[]` |
| Fewer units, rates or reservations than expected | Channel settings |
| Descriptions missing with a Server key | `includeDescriptions=1` not sent |
| Changes missed | Two delta filters in one call, or a wrong starting point |
| Time window is hours off | Timestamp without a UTC offset |
| New unit missing from changes | Not activated, or not on the channel |
| Same units in `removed` every time | Normal; it is the full list |
| Photos break after an hour | Signed address was stored |
| Your own reference is missing | `altConf` sent instead of `alternates` |

## How to answer

Collect the method, path, status, body and key type first. Never ask for the key itself. Then answer in this order:

1. What it means, in one or two sentences.
2. The most likely cause, and other candidates if there are any.
3. One check that confirms it.
4. The fix.
5. Who must do it.
6. The source.

If the property manager must act, write one or two sentences that they can follow, with the name of the Track setting.

If the documentation does not explain the case, say so and propose a test. Track support can help too. The developer decides whether to ask and what to share; see [privacy.md](privacy.md).

## A support request

Track's [Getting Help](https://developer.trackhs.com/docs/getting-help) page gives the current contact. A useful request contains:

- the account address
- method, path and query
- status and response body
- time of the request, with time zone
- key type, never the key
- what was expected and what happened

Remove card data, personal data and everything about the project that is not needed to understand the problem. The developer approves and sends it.
