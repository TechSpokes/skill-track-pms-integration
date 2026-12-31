# Moving bookings from V1 to V2

Track recommends V2: its [Quick Start Guide](https://developer.trackhs.com/docs/quick-start-guide) lists the V2 calls for availability, quotes and reservations. Use V2 for all new code, as described in [booking.md](booking.md).

Use this page only when existing code still calls `POST /pms/quote` or `POST /pms/reservations`. Report that as a finding and propose the move. Do not extend V1 code with new features.

Checked against Track's API definitions on 2026-12-31. No end date for V1 bookings was found, so there is time to test properly. See [changes.md](changes.md).

## What changes

| Meaning | V1 | V2 |
| --- | --- | --- |
| Main email | `contact.primaryEmail` | first entry in `contact.emails` |
| Postal code | `contact.postal` | `contact.postalCode` |
| Guests | object, such as `{"adults": 2}` | list of `type` and `count` |
| Card to charge | `payment.paymentCard` | `payment.creditCard` |
| Card to store only | no separate field | `holdCard` |
| Your own reference | `confirmationNumber` | `alternates` |
| Campaign | `campaignId` or `campaignToken` | `campaignId` |
| Reservation type | `reservationTypeId`, Server only | `typeId` |
| Promo code | `promoCode` | `promoCodeId`, accepts ID or code |
| Travel insurance | `travelInsurance`, yes or no | `travelInsuranceProductId` |

`clientIPAddress`, `session`, `guaranteePolicyId`, `rateTypeId`, `subChannel` and `notes` exist in both.

The largest change is the payment. In V2, the policy type decides between `payment` and `holdCard`. Code that always sends `payment` leaves bookings with a `Guarantee` policy on `Hold`.

## Steps

1. Write down how each policy type behaves today, on a sandbox.
2. Move the quote first, and keep `guaranteePolicyId` and the policy `type`.
3. Map the fields in the table. Do not copy a V1 request.
4. Add the choice between `payment` and `holdCard`.
5. Test each policy type, Request mode, a refused card, a timeout and a cancellation.
6. Compare the first real bookings by hand.
