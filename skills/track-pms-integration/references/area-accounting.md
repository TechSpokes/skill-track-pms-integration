# Folios and accounting

Endpoint paths were checked against the live documentation on 2026-12-31. Read fields from the live reference. Everything here needs a Server key.

## What exists

| Need | Endpoint |
| --- | --- |
| Guest account of a stay | `/pms/folios` |
| Its charges, payments, transactions | under `/pms/folios/{folioId}` |
| All charges and transactions | `/pms/accounting/charges`, `/pms/accounting/transactions` |
| Record or capture a payment | `/pms/accounting/payments` |
| Vendor bills and their payments | `/pms/accounting/bills` |
| Chart of accounts | `/pms/accounting/accounts` |
| Items and charge types | `/pms/accounting/items`, `/pms/charges` |
| Company accounts | `/pms/accounting/city-accounts` |
| Payment gateways | `/pms/accounting/gateways` |
| Taxes | the `PMS Taxes API` section |
| Lock dates | `/pms/accounting/locking/config` |

## Traps

- Read only unless the developer asked for a specific change. Payments, charges, bills and lock dates affect real money and closed periods.
- Amounts are often decimal strings. Never use floating-point arithmetic.
- Transactions describe journal types, such as `payment` or `void`. Folio and owner types are in separate fields.
- Charges and transactions accept `updatedSince` and can be sorted by `updatedAt`.
- A bill line refers to a ledger account, not to an item.
- Gateway keys can be written but are never returned. Do not handle them.
- A reservation's `guestBreakdown` gives the guest totals without reading the folio.
- Lists of ledger accounts by `category` put matches first and other accounts after them.

## Card data

Sending card numbers through the API puts the sending system in scope for PCI rules. Prefer designs in which card data never reaches your servers, and never log it.
