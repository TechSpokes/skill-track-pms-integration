# Readiness review

Use this before a launch, a handover or a certification request, or when someone asks for a review of a Track integration.

It is built from Track's published guides and general engineering practice. Track does not publish how it judges a certification, so a clean result here is not a prediction. Never promise that an integration will pass.

## Method

1. List the Track calls with final address, version and key type.
2. Go through the sections that apply. Mark each point `OK`, `Review`, `Fix` or `Not applicable`.
3. Verify every finding in the code. Do not report a guess as a finding.
4. Report in the format below, and ask before changing anything.

## Keys and settings

- `Fix`: a Channel key calls something outside its reach. See [keys.md](keys.md).
- `Fix`: a key or secret is in the code, the repository, a log or the browser.
- `Fix`: the account address is fixed in the code.
- `Review`: a Server key without a role is used where less would do.
- `Review`: results depend on channel settings that nobody has confirmed.
- `Review`: nobody tracks when a Server key expires.

## Booking

- `Fix`: the payment field is not chosen by policy `type`.
- `Fix`: the guest sees "confirmed" before `status` was read.
- `Fix`: reservations on `Hold` are not followed up.
- `Fix`: the quoted `guaranteePolicyId` is not sent.
- `Fix`: a create is repeated after a timeout without a search first.
- `Fix`: card data is stored, logged, shown again after an error, or used to build a cache key or lock name.
- `Review`: `payment.amount` is set by hand.
- `Review`: `session` or `clientIPAddress` is missing, or the address comes from a value that the guest can forge.
- `Review`: a contact is sent without email and phone.
- `Review`: quotes or bookings still use V1. Propose [the move to V2](move-to-v2.md).

Details: [booking.md](booking.md).

## Local copies

- `Fix`: everything is reloaded on a timer instead of asking for changes.
- `Fix`: several delta filters are sent in one call.
- `Fix`: an empty or short availability answer opens dates.
- `Fix`: `removed` is treated as a list of new removals.
- `Review`: the starting point is lost on restart, or moves forward after a failed run.
- `Review`: only the first page is read.
- `Review`: no full comparison ever takes place.

Details: [sync.md](sync.md).

## Requests

- `Fix`: `true` or `false` is sent in a query string.
- `Review`: timestamps have no UTC offset, or `+` is not encoded.
- `Review`: a filter or sort value was never proven to work.
- `Review`: the code depends on old names or paths from [changes.md](changes.md).

## Photos

- `Fix`: visitors load the original file address.
- `Fix`: signed addresses are stored.
- `Review`: more than four sizes, or no delayed loading.

## Writing and messaging

- `Fix`: a change is sent without approval or a check afterwards. See [safe-writes.md](safe-writes.md).
- `Fix`: text from guests or staff can trigger an action directly.
- `Review`: message IDs are stored as numbers.

## Errors and load

- `Fix`: the code waits for a webhook from Track.
- `Review`: `409` on a list counts as a failure.
- `Review`: all errors look the same, or the response body is not logged.
- `Review`: many jobs start at once, or failed calls repeat without a pause.

## Report

Start with two or three sentences: does it work reliably, and what is the largest risk? Then the table, most important first:

| Status | Area | Where | Finding | Action |
| --- | --- | --- | --- | --- |
| `Fix` | Booking | `checkout.ts:88` | Card always sent as `payment` | Choose by policy type |

For each `Fix`, add the reason, the source and the proposed change. End with what is already good, so that nobody removes it by accident.
