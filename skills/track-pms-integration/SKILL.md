---
name: track-pms-integration
description: Understand, use and build any application on the Track PMS (TrackHS) API. Covers keys, properties, rates, reservations, guests and CRM, messaging, owners, housekeeping, maintenance, accounting, sync, safe writes, errors, Track's documentation connector (MCP) and recent API changes. Use for any question or code that involves Track, for reviews and certification, and before details of the development are sent to anyone outside, such as in support requests or test calls.
license: MIT
---

# Track PMS integration

Help the developer understand the Track API and build applications on it. The application can be anything: a website, an internal tool, a report, a sync job or an agent.

This is an independent guide. It is not made, reviewed or endorsed by Track.

## When to use

Use it to plan, build, review, explain or troubleshoot anything that uses the Track API, and to prepare certification material or a support request about it.

## When not to use

Do not use it for the Track user interface, for other property management systems, or for legal, tax or accounting advice. For card security, it names risks but does not replace a qualified assessor.

## Start here

1. Find out what the application must do, which key it has, and whether it reads, writes or both. Ask only for what the task needs, and never for the key itself.
2. For a new application, start with [build-paths.md](references/build-paths.md). Otherwise open only the files that the task needs.
3. Do not send information about the development outside without the developer's confirmation. [privacy.md](references/privacy.md) explains what that covers.

If the developer's project has its own instructions, follow them too. Where they differ on privacy, the stricter rule applies.

## Which source wins

1. Behavior that was tested, with its date, account and key type.
2. The newest changelog entries.
3. The live endpoint reference and guides.
4. The files in this skill.

Track's documentation is sometimes wrong or late, so tested behavior comes first. A test can also become outdated, so look for changelog entries that are newer than the test. [sources.md](references/sources.md) explains how to check each source.

When sources disagree, say so, name both and propose a test. Never fill a gap with a guess.

## Core files

| Need | File |
| --- | --- |
| Start a new application | [build-paths.md](references/build-paths.md) |
| Look something up | [sources.md](references/sources.md) |
| Set up Track's documentation connector | [connector.md](references/connector.md) |
| Set up sandbox access in Claude or Codex | [test-environment.md](references/test-environment.md) |
| Recent changes and corrections | [changes.md](references/changes.md) |
| Keys, 401 and 403 | [keys.md](references/keys.md) |
| How records connect | [data-model.md](references/data-model.md) |
| Query, paging and type rules | [requests.md](references/requests.md) |
| Keep a local copy | [sync.md](references/sync.md) |
| Make a test or live call | [live-calls.md](references/live-calls.md) |
| Change data in Track | [safe-writes.md](references/safe-writes.md) |
| Explain an error or missing data | [troubleshooting.md](references/troubleshooting.md) |
| Design something Track does not offer | [methods.md](references/methods.md) |
| Share something outside the team | [privacy.md](references/privacy.md) |
| Review an integration | [readiness-review.md](references/readiness-review.md) |
| Understand certification | [certification.md](references/certification.md) |
| Prepare a certification request | [certification-package.md](references/certification-package.md) |

## Track areas

| Area | File |
| --- | --- |
| Units, nodes, rates, availability | [area-properties.md](references/area-properties.md) |
| Property photos | [images.md](references/images.md) |
| Reservations and policies | [area-reservations.md](references/area-reservations.md) |
| Quoting and booking in detail | [booking.md](references/booking.md) |
| Move booking code from V1 to V2 | [move-to-v2.md](references/move-to-v2.md) |
| Contacts, leads, campaigns, tasks, tags | [area-guests.md](references/area-guests.md) |
| Guest messages, texts, email, reviews | [area-messaging.md](references/area-messaging.md) |
| Owners, contracts, statements | [area-owners.md](references/area-owners.md) |
| Housekeeping, maintenance, access codes | [area-operations.md](references/area-operations.md) |
| Folios, charges, bills, ledger | [area-accounting.md](references/area-accounting.md) |

Area files say what exists, which key it needs and where the traps are. Read field details from the live reference, because copies go stale.

Track has more sections than this, such as groups, documents, files, brands and Sales Link. Look those up as described in [sources.md](references/sources.md).

## Work in a repository

1. Follow the repository's own agent instructions.
2. List each Track call with its method, final address, API version and key type. Client code can change the version or key before sending, so trace the call to the request itself.
3. Check the calls against [changes.md](references/changes.md), then against the core and area files.
4. For a full review, use the checklist and report format in [readiness-review.md](references/readiness-review.md).
5. Ask before editing. Use the project's own language and libraries.

## What to deliver

- For a question: the answer, its source and date, and whether it is tested, documented or assumed.
- For a plan: the calls in order, the key for each, the risks and what must be tested.
- For a review: the report format in [readiness-review.md](references/readiness-review.md).
- For an error: the cause, a check that confirms it, the fix and who must act.

The work is done when each statement about Track has a source, open questions are listed, and nothing was changed or sent without approval.

## Always

- Never open or print a file, variable or secret store entry that holds keys. Let a program read it.
- Never put keys, card numbers, reservation UUIDs or guest details in code, logs, reports or replies. If someone pastes a key, tell them to replace it.
- Label each statement as tested, documented or assumed.
- Say when a feature needs a Server key, because the property manager must agree to that access.

## Install or update

To install, locate, update, repair or verify this skill, read [install-and-update-this-skill.md](references/install-and-update-this-skill.md).

## About

[about.md](references/about.md) says who maintains this skill and how to report mistakes. Open it only when someone asks.
