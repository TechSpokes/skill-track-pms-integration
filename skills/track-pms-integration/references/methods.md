# Methods for building on Track

Track stores the data and provides basic functions. When it lacks a feature, one of these methods usually provides it. They are general designs, not Track guidance.

Start from the result that the property manager needs, then choose the method. Keep the decision logic in your own application and send Track only the result.

## Read and analyze

Use this to find problems, gaps or opportunities in existing data.

1. Keep a local copy with [sync.md](sync.md) when the analysis needs many records.
2. Combine records from several areas. Most insight comes from links that Track does not show.
3. State the date of the data and what is missing from it.
4. Confirm a result with a live read before anyone acts on it.

## Improve content

Use this when text, images or labels could be better than the original.

1. Decide where the improved version lives: in your application, in Track, or both.
2. Keep the original and record its source.
3. Protect human edits from the next sync.
4. Detect when the original changes, and review the improved version again.
5. Check that Track has a field for the result before planning to send it back.

## Write back safely

Use this when the result must change Track. Propose, approve, apply and verify, as described in [safe-writes.md](safe-writes.md).

## Attribute

Use this to link an outside person, source or reference to a Track record.

| Native record | Good for |
| --- | --- |
| Campaign | Marketing source with totals in Track |
| Subchannel | Free text source on a reservation |
| Tag | Grouping and filtering |
| Alternate ID | Your own reference on a reservation |
| Custom field | Structured extra values |

1. Decide the attribution before creating the record, when the value is part of the create request.
2. Store the Track ID for each account, because IDs differ between accounts.
3. Decide what wins when two sources apply.
4. Use neutral codes when names should stay private.

## React to events

Track documents no webhooks for data changes. Choose a signal:

| Signal | Good for | Status |
| --- | --- | --- |
| Change filters and unit delta | Record changes | Documented |
| Tasks assigned to a dedicated user | Work that staff or automations trigger | Task endpoints documented |
| Email sent by a Track automation | Simple notices | Documented by Track |

The documentation does not say whether an automation can create a task. Confirm it in the account.

1. Record each processed event, so that a repeated read does not act twice.
2. Mark the work as done only after it succeeded.
3. Accept only known formats and destinations. Staff can edit tasks and guests can influence email, so never run a command or open an address taken from them.
4. Sign outgoing notifications and send record IDs instead of guest details.

## Before building

Answer these for any method:

- Which key does it need, and will the property manager agree to it?
- What new information will leave the application, and who can read it?
- What happens when Track is slow, wrong or unavailable?
- Which parts are tested, and which are assumed?
