# Quoting and booking

Checked against Track's API definitions and changelog v1.19 on 2026-12-31. Sources: [Creating Reservations With Reservations V2](https://developer.trackhs.com/docs/creating-reservations-with-reservations-v2) and [Fraud Prevention](https://developer.trackhs.com/docs/enhancing-fraud-prevention-in-trackhs-api-requests).

These rules cover V2, which Track recommends. If existing code still uses V1, read [move-to-v2.md](move-to-v2.md).

## Flow

1. Request a quote. Keep `guaranteePolicyId`, `guaranteePolicy.type` and `paymentPlan`.
2. Collect guest details, and payment if the policy needs it.
3. Create the reservation with the quoted `guaranteePolicyId`.
4. Read `status` and `guestBreakdown.netPayments`.
5. Tell the guest what really happened: confirmed, or request received.
6. Follow every reservation on `Hold` until it is confirmed or cancelled.

## Policy decides the payment field

Decide by `type`. The policy name is free text and means nothing to the API.

| Policy type | Send | Confirmed when |
| --- | --- | --- |
| `Deposit`, `FullDeposit` | `payment` | The first installment is paid |
| `Guarantee` | `holdCard` | A card is stored |
| `Hold` | `holdCard` | The property manager approves |

If both fields are sent, Track uses the one that fits the policy and ignores the other without an error.

## Why a reservation stays on Hold

Every reservation starts on `Hold`. A successful response is not a confirmation. Common reasons to stay there:

- The payment field does not match the policy type.
- Nothing is due today. The card is then stored, not charged.
- The channel works in Request mode.
- The stay includes pets and the channel handles pets by request.
- The policy type is `Hold`.

Track cancels a hold automatically only if the property manager enabled that. Only Server keys receive `holdExpiresAt`, so with a Channel key follow up on every hold.

## Request rules

- Leave `payment.amount` out unless you have a reason. Track then charges the installments due today.
- `payment.amount` of `0` keeps the reservation on `Hold` on purpose.
- Send one payment method only. Channel keys can use cards and electronic checks.
- Send either `contact` or `contactId`. A new contact needs a first and last name.
- Send an email or phone number, or every booking creates a new contact.
- Put addresses in `emails`; the first is the main one.
- With a Channel key, the channel's own guarantee policy and reservation type win over the values that you send.

Track looks for an existing contact in this order: `id`, main email, second email, cell phone, home phone, other phone, proxy email. If it finds one, it updates that contact with your values. This fails when an email or phone number belongs to another contact. With a Server key you can look up the contact first and send `contactId`.

## The flow in code

This outline fits any language.

```text
quote  = POST /v2/pms/quotes (stay, occupants)
policy = quote.guaranteePolicy.type

if policy is Deposit or FullDeposit: field = payment
otherwise:                           field = holdCard

reference = new unique reference, saved before sending
result = POST /v2/pms/reservations
         (stay, contact, quote.guaranteePolicyId, field, reference, fraud data)

if the call timed out: search for the reference before anything else

if result.status is Confirmed: show "confirmed"
if result.status is Hold:      show "request received" and follow up
save result.id, policy type and collected amount
```

Track's recipe [Quote, Check the Guarantee Policy, and Book](https://developer.trackhs.com/recipes/quote-check-guarantee-policy-and-book) has complete examples in PHP and Node.js.

## Example request

```json
{
  "unitId": 26,
  "arrivalDate": "2027-06-05",
  "departureDate": "2027-06-12",
  "occupants": [{ "type": "adults", "count": 2 }],
  "guaranteePolicyId": 5,
  "contact": {
    "firstName": "Ada",
    "lastName": "Lovelace",
    "emails": ["guest@example.com"],
    "cellPhone": "+15555550100"
  },
  "alternates": [{ "type": "altconf", "id": "REF-2027-000123" }]
}
```

Add `payment` or `holdCard`, and the fraud data below.

The definition marks `type` as required in one place, but the changelog (v1.13) says that it can be left out. If a validator complains, send `"type": "quote"`.

## Fraud data

- `session` comes from the SEON script in the guest's browser. Book without it if the script fails.
- `clientIPAddress` is the guest's address, never your server's. Leave it out if you do not know it.

Without a proxy, use the connection address. Behind your own proxies, count from the right of `X-Forwarded-For`: with one proxy, take the last entry. The first entry can be forged by the guest.

## After a timeout

The reservation may exist. Do not send it again at once.

1. Search for your own reference from `alternates`.
2. Compare it exactly, because search matches the start of words in many fields.
3. Create again only if nothing matches.

## Cancelling

Both key types can cancel. With a Channel key, the work orders of the reservation are cancelled too. A `charge` in the request is an amount that the guest pays, so never set it without approval.

## What Track does not document

- whether a create request can be repeated safely
- the usual length of a hold
- how the fraud data is scored, or whether it can stop a booking

Do not assume an answer. Propose a sandbox test instead.

## Card data

Sending card numbers through your servers brings them into scope for PCI rules. Prefer a design in which they never pass through. Never log or store card numbers or security codes, or show them again after an error.
