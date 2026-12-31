# Properties, rates and availability

Endpoint paths were checked against the live documentation on 2026-12-31. Read fields from the live reference.

## What exists

| Need | Endpoint | Key |
| --- | --- | --- |
| Units and unit types | `/pms/units`, `/pms/units/types` | Both read; Server writes |
| What changed | `/pms/units/delta`, `/pms/units/types/delta` | Both |
| Locations and buildings | `/pms/nodes` | Both read; Server writes |
| Amenities | `/pms/units/amenities` | Both read; Server writes |
| Images | `/pms/units/{unitId}/images`, `/pms/nodes/{nodeId}/images` | Both read; Server writes |
| Rates for a unit | `/pms/units/{unitId}/pricing` | Both |
| Rates and restrictions by date | `/v2/pms/units/{unitId}/daily-pricing` | Server |
| Availability | `/v2/pms/units/{unitId}/availability`, `/v2/pms/nodes/{nodeId}/availability` | Both |
| Policies | `/pms/units/{unitId}/policies` | Both |
| Rate types, calendars, seasons | `/pms/rates/types`, `/pms/rates/calendars` | Server |
| Owner or maintenance blocks | `/pms/unit-blocks`, `/pms/unit-blocks/reasons` | Server |
| Rooms, beds, zones, taxes | under `/pms/units` | Server |
| Custom fields | `/custom-fields` | Both read; Server writes |

## Traps

- Unit values can come from the node or unit type. Know which value you read before changing it.
- With a Server key, descriptions come only with `includeDescriptions=1`. A missing field is not an empty field.
- New units are inactive and do not appear in the delta until they are activated.
- Availability returns one row per night: `1` is open and `0` is not. The departure date reads as open.
- Keep `useSoftDates` at its default of `1` for calendars. With `0`, turnover nights look open but cannot be booked.
- An empty or short availability answer is a failed sync, not open dates.
- With a Server key, availability ignores rates and covers 18 months by default. With a Channel key, it is limited to the channel's booking window.
- An open night can still be impossible to book because of minimum stay or arrival and departure rules. Combine availability with pricing rules, or request a quote.
- Daily pricing `PATCH` keeps omitted values and `PUT` clears them. See [safe-writes.md](safe-writes.md).
- An image update can change the order, caption, room, amenities and tags. Replacing the picture means deleting it and adding a new one. The reference shows no separate field for alternative text.
- Creating a unit block requires `reasonId`.

See [images.md](images.md) before showing photos, and [sync.md](sync.md) before storing copies.
