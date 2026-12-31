# Contributing

Corrections from real projects are the most useful contribution.

## Report a difference

Open an issue when Track behaves differently from what the skill says. Include:

- the method and path
- the key type
- what you expected and what happened
- the date, and whether it was a sandbox

Leave out keys, reservation UUIDs, guest details, client names and account addresses. If your employer or client considers the information private, do not post it.

## Propose a change

1. Read [AGENTS.md](AGENTS.md) and the affected files.
2. Create a branch and change the skill, fixtures and changelog together.
3. Give the source and date for each new fact, or label it as an assumption.
4. Write in your own words. Do not paste Track's documentation.
5. Run the checks, then open a pull request.

```bash
npm run validate
npm run package -- v0.0.0
```

You need Node.js 22. The installed skill does not need it. [RELEASING.md](docs/RELEASING.md) explains how changes are merged.
