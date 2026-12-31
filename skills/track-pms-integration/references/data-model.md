# How records connect

Checked against Track's API definitions of 2026-12-31. Confirm field names in the live reference.

## Main links

| Record | Points to | Through |
| --- | --- | --- |
| Node | Parent node | `parentId` |
| Unit | Node | `nodeId` |
| Unit | Unit type | `unitTypeId` or `typeId` |
| Unit | Amenities | `amenitiesIds` (Server), `amenities` (Channel) |
| Reservation | Unit, unit type | `unitId`, `unitTypeId` |
| Reservation | Guest contact | `contactId` |
| Reservation | Folio | `folioId` (Server only) |
| Reservation | Channel, campaign | `channelId`, `campaignId` |
| Reservation | Policies and types | `guaranteePolicyId`, `cancellationPolicyId`, `typeId`, `rateTypeId` |
| Task | Unit, reservation, lead, contact, sale | their IDs |
| Work order | Unit, reservation, vendor | their IDs |
| Owner | Units | `/pms/owners/{ownerId}/units` |

## What each record is

- A node is a place in a tree: a company, region, resort or building.
- A unit is the rental. It can inherit values from its node and unit type.
- A reservation can be made for a unit type before a unit is assigned.
- A folio is the account that holds charges and payments. The reservation shows only a summary.
- A contact can be a guest, an owner or a vendor's employee.
- A message thread may exist without a reservation or a contact.

## Surprises

- Policies are sent as flat IDs and returned as nested objects. Do not copy a response into a request.
- Cancelling changes the status; it does not remove the reservation.
- Missing data can be caused by a channel setting. See [keys.md](keys.md).
