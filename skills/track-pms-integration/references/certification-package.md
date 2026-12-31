# Certification package

Use this after the developer has decided to apply. [certification.md](certification.md) explains the process and what Track documents about it.

The first four sections of the template answer Track's documented requests. The optional section goes further. It can make the review easier, and it also shows more about how the product works, so the developer chooses what to include.

## Prepare

1. List every Track call in the code: method, path, key type, file and line. Trace each one to its final address.
2. Keep a private working copy with the purpose, trigger and frequency of each call. It is useful for the developer in any case.
3. Run [readiness-review.md](readiness-review.md) and settle the findings marked `Fix`.
4. Confirm that the sandbox address is a setting and that no key is in the code.
5. Plan the test run: one scenario for each main task of the integration, and one that is expected to fail or stay on `Hold`.
6. The developer runs the tests and writes down date, start, end and time zone. Track looks up the calls by time.

Never confirm a test, a date or a result on the developer's behalf. Mark every open point with `TO CONFIRM`.

## Template

````markdown
# Track integration: <product name>

Company: <company>
Contact: <name, email>
Date: <YYYY-MM-DD>

## Overview

<Two to four sentences: who uses the product, and what it does with Track.>

## API calls

| Method | Path | Key type |
| --- | --- | --- |
| POST | /v2/pms/quotes | Channel |
| POST | /v2/pms/reservations | Channel |

## Sandbox

Tests ran on: <address> (TO CONFIRM)

## Test run

| Scenario | Date | Start | End | Time zone | Record IDs | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Quote and book a stay | | | | | | |
| Cancel a stay | | | | | | |
| Booking that stays on Hold | | | | | | |

## Optional details

- Purpose of each call:
- How often each call runs:
- Known limits or open points:
````

## Message

```text
Subject: Certification of <product name>

Hello <name>,

Our integration is ready for certification. The attached document contains
the overview, the API calls, the sandbox address and the times of our test
run on <date>, <start> to <end> <time zone>.

Please tell us if something is missing.

<name>, <company>
```

## Before it goes out

- Read it as the recipient would. Does it show anything that the developer wants to keep private?
- Is every statement true, and is the call list complete for the described scope?
- Are there no keys, card data, guest details or client names?
- The developer approves the final text and sends it. See [privacy.md](privacy.md).
