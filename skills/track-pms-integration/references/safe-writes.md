# Changing data in Track safely

These are general engineering rules, except where a Track behavior is stated. A write can change prices, guest bookings or money.

## Before the write

1. Read the current record and keep the values that will change.
2. Work out the smallest change.
3. Show the user or operator the account, record, old value and new value.
4. Get approval from someone who is allowed to make that change.
5. Read again just before writing. Stop if the record changed after approval.

Accept only an explicit list of fields. Never forward a whole record or unchecked input.

## PATCH and PUT

Do not assume what they do. Track says that both are the same on many endpoints, but not on all.

| Case | Behavior |
| --- | --- |
| V2 daily pricing, `PATCH` | Changes only the values sent |
| V2 daily pricing, `PUT` | Clears omitted values for the dates sent |
| Lists such as `amenityIds` or `composites` | The new list replaces the old one |
| `custom` on companies and owners | One bad value rejects the whole request |

## After the write

1. Read the record again and compare it with the approved value.
2. Record who approved what, when, and the old value.
3. Offer a way back when the old value can be restored.

## When the answer never arrives

A timeout or a `5xx` response does not show whether the change was made. Read the record first and repeat only if the change is missing.

Give created records a reference of your own when the endpoint has a field for it, so that you can find them again.

## Limits

- Start with one record, then a small batch.
- Stop the batch at the first unexpected result.
- Use the narrowest key: a Channel key, or a Server key with a role.
- Track notes that a few role permissions are not enforced for keys yet, so test the limits before relying on them.
