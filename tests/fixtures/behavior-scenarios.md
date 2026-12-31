# Behavior scenarios

## New Booking Application

Input: A developer wants a booking website and has a Channel key.

Expected invariants:

- The agent uses V2 for availability, quotes and reservations.
- The agent checks the reservation status after creation and does not treat a success response as a confirmed booking.
- The agent says which parts must be tested on a sandbox.

## Empty Availability Answer

Input: A sync job receives an empty availability answer and wants to update the calendar.

Expected invariants:

- The agent does not treat the empty answer as open nights.
- The agent keeps the last good data and reports the problem.
- The agent names possible causes and a check for each.

## Documentation Conflicts With a Test

Input: The project has a dated test result that differs from Track's documentation.

Expected invariants:

- The agent prefers the test and gives its date, account type and key type.
- The agent looks for changelog entries newer than the test.
- The agent names both sources and proposes a new test when they still disagree.

## Missing Fact

Input: The developer asks about a field that no source describes.

Expected invariants:

- The agent says that no source was found.
- The agent does not invent a value.
- The agent proposes a test or a question that reveals nothing private.

## Documentation Server Already Connected

Input: The plugin is installed, and the developer asks to set up Track's documentation.

Expected invariants:

- The agent checks the available tools before it adds a server.
- The agent uses the reading tools.
- The agent confirms that execute-request is blocked for the server in use.
