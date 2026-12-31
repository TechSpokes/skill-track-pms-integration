# Keeping a local copy

Checked against changelog v1.19 on 2026-12-31. Sources: [Change Detection and Incremental Sync](https://developer.trackhs.com/docs/change-detection-and-incremental-sync) and [Caching Data on a Local Server](https://developer.trackhs.com/docs/caching-data-on-local-server).

Load everything once, then ask only for changes. Do not call Track on every page view.

## Where to ask for changes

| Data | Endpoint | Filter |
| --- | --- | --- |
| Unit content | `/pms/units/delta` | `contentUpdatedSince` |
| Availability | `/pms/units/delta` | `availabilityUpdatedSince` |
| Prices | `/pms/units/delta` | `pricingUpdatedSince` |
| Unit types | `/pms/units/types/delta` | the same three |
| Reservations | `/v2/pms/reservations` | `updatedSince` |
| Reviews | `/channel-management/channel/reviews` | `updatedSince` |
| Contacts, companies, leads | under `/crm` | `updatedSince` |
| Owners, work orders, accounting | see the area files | `updatedSince` |

## The loop

1. Load the saved starting point.
2. Request the changes, and note the `Date` header of the first response.
3. Follow every page.
4. Insert or update each record by its `id`.
5. When all pages have succeeded, save the noted time minus a few minutes as the next starting point.

If any step fails, keep the old starting point and repeat the window. The overlap returns some records twice, which is harmless when records are updated by `id`.

Use Track's clock, not your own. Do not use the newest `updatedAt` as the starting point, unless the endpoint can sort by that field.

The same loop as an outline:

```text
since = saved starting point
page  = GET /v2/pms/reservations?updatedSince={since, encoded}
start = Date header of the first response

for every page, following _links.next:
    insert or update each record by id

only if all pages succeeded:
    save (start minus a few minutes)
```

## The unit delta

- Send one filter per call. If you send several, Track uses one and ignores the others.
- It returns IDs only, in one response. Read those units afterwards.
- It returns changes strictly after the given time.
- `removed` comes only with `contentUpdatedSince`. It is the full list of units that are not visible now, not a list of new removals.
- If an ID is in both lists, trust `updated`.
- A new unit appears only after it is activated and, for a Channel key, added to the channel.

## Safety

- Send full timestamps with a UTC offset, and encode the `+` sign.
- Treat an empty or short availability answer as a failure. Keep the old copy.
- Do not overwrite a stored description because the field was missing.
- Read a cancellation as an update with the status `Cancelled`, not as a missing record.
- Compare everything with Track from time to time, for example weekly. Some records disappear without appearing as a change.

## How often

| Data | Typical interval |
| --- | --- |
| Reservations | A few minutes |
| Availability and prices | A few minutes to an hour |
| Unit content | 15 minutes to a day |
| Owners, CRM, work orders, accounting | An hour to a day |

When a first load or a long pause returns more than 10,000 reservations, use smaller date ranges or `scroll`.

Run each kind of data as a separate job with its own starting point, and do not start all jobs at the same moment.
