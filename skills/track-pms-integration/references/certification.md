# Certification

Checked on 2026-12-31. Sources: [Quick Start Guide](https://developer.trackhs.com/docs/quick-start-guide) and [Introduction](https://developer.trackhs.com/docs/introduction). Read them again before acting, because the process can change.

## What Track documents

Track says that it works with vendors to certify a connection once it is complete. After development and testing, it asks for:

- a fresh set of test calls, with their date and time
- a short overview: how the integration works with Track, and its main functions
- a list of the key API calls
- confirmation that the tests ran on the sandbox

Track then reviews the activity in its API logs. It either gives guidance and asks for new tests, or issues a certificate.

## What these pages do not say

- the review criteria, duration or cost
- whether an integration may be used without a certificate
- how the submitted material is stored, shared or used

Do not fill these gaps with assumptions. If an answer matters, suggest that the developer asks Track in writing.

## Who decides

Certification is a business decision for the developer. Do not recommend it, advise against it or present it as required. Explain the documented facts and the open questions.

Useful points for the decision:

- Do clients or partners ask for a certificate?
- What would the summary and the test run show about the application?
- Is there an agreement to accept? Read what it says about confidentiality, ownership and the use of submitted material, and have a lawyer check it.
- Track also offers its own products to property managers. How much detail does the summary need?

## If the developer goes ahead

Use the steps, template and message in [certification-package.md](certification-package.md), and check the code with [readiness-review.md](readiness-review.md) first.

1. Describe what the integration does, not how its internal logic works. The guide asks only for a brief summary.
2. Make the list of calls complete for the stated scope. Do not hide calls or give false answers.
3. Use invented guests and no client data in the test run.
4. Follow [privacy.md](privacy.md). The developer approves the final text and sends it.
