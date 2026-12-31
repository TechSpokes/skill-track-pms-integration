# Request and response rules

These apply to every area. Checked against the live documentation on 2026-12-31 unless marked.

## Address and access

The base address is `https://{customer}.trackhs.com/api`. Authentication is HTTP Basic, with the key as user name and the secret as password, or HMAC. Each property manager has a separate domain, keys and IDs, so store every ID together with its account.

Sandbox accounts use addresses that end in `tracksandbox.io`. The ending alone proves nothing: in one case from December 2026, such an address led to a property manager's live account. Confirm the address with the manager before a test.

[test-environment.md](test-environment.md) shows how to find the current address of Track's public sandbox. Make the address a setting, so that tests never reach a live account by mistake.

The API version is in the path. V1 and V2 of the same resource can use different field names.

## Query strings

- Send yes or no filters as `1` or `0`. In JSON bodies, use the type that the reference lists.
- Send lists with brackets, such as `tags[]=3`.
- Send full timestamps with a UTC offset, and encode `+` as `%2B`.
- Build the query with an encoder, not by joining strings.
- Leave a parameter out to get its default. Do not send it empty.

Track often ignores an unknown filter or sort value instead of rejecting it. Verify a new filter by checking that the results really changed.

## Paging

- Pages start at `1`. Page `0` returns `400`; a page past the end returns `409`.
- Follow `_links.next` until it is absent.
- Page size limits differ by endpoint.
- Reservations stop at 10,000 results. Use smaller date ranges, or `scroll` in V2.

## Responses

- Collections sit under `_embedded`, and the name inside differs by endpoint. Never guess it.
- Money is often a decimal string. Do not use floating-point arithmetic for it.
- Treat IDs as opaque values.
- Expect `null` in fields that the reference shows as always filled.
- Server and Channel keys can return different fields for the same record.
- Ignore unknown fields instead of failing on them.
- Property dates follow the account's local time; most timestamps are UTC.

## Limits and failures

The limit is 10,000 requests in 5 minutes per IP address. Space out jobs and wait longer after each failure.

Log the status and response body, without personal or card data. A timeout on a write means that the outcome is unknown; see [safe-writes.md](safe-writes.md).
