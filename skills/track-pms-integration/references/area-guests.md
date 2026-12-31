# Contacts, leads, campaigns and tasks

Endpoint paths were checked against the live documentation on 2026-12-31. Read fields from the live reference. Everything here needs a Server key.

## What exists

| Need | Endpoint |
| --- | --- |
| Guests, owners and vendor staff | `/crm/contacts` |
| Companies, vendors, travel agents | `/crm/companies` |
| Leads, statuses, types, lost reasons | `/crm/leads` |
| Inquiries | `/crm/inquiries` |
| Campaigns and their totals | `/crm/campaigns`, `/crm/campaigns/{campaignId}/stats` |
| Tasks for staff | `/crm/tasks` |
| Surveys and answers | `/crm/surveys` |
| Tags | `/tags` |

## Contacts

A contact list mixes guests, owners and vendor staff. Search matches the start of words across names, email and phone numbers, so use the `email` filter for an exact match.

A Server key can receive sensitive fields, such as tax and bank details, depending on its permissions. Request, store and log only what the application needs.

Emails and phone numbers must be unique across contacts.

## Campaigns

A campaign has a name, dates, tags and a `token` that Track assigns. Its `url` is the brand's website with `?__trackcampaign={token}`.

- V1 reservations accept `campaignId` or `campaignToken`. The ID wins.
- V2 reservations accept `campaignId` only. The field is an integer.
- Reservations can be filtered by `campaignId` with both key types.

## Tasks

A task has a title, description, due date and priority. It can be assigned to a user and linked to a unit, reservation, lead, contact or sale.

- Filter by `status` (`open` or `completed`), `mine`, `unitId`, `reservationId` or due date.
- There is no `updatedSince` filter. Read the open tasks and set `completedAt` when done.
- `mine` returns open tasks of the identity that makes the call.
- These are not housekeeping tasks. Those are in [area-operations.md](area-operations.md).

## Traps

- `/tags` uses `limit` for the page size, not `size`.
- A lead type that is still in use cannot be deleted.
- Contact details belong on the contact, not on the lead.
