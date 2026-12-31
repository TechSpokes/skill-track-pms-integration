# Changelog

## [Unreleased]

No unreleased changes.

## [v1.0.2]

- Add a setup guide for sandbox access through Track's documentation server in the Claude app, Codex and Claude Code, with one connection per key.
- Read the current sandbox address from Track's documentation instead of relying on a fixed one.
- Keep keys in the system's secret store or user environment instead of key files, also for direct calls with `curl`.
- Recommend that `execute-request` asks for approval every time.
- Warn that an address ending in `tracksandbox.io` can lead to a live account.
- Record that the setup in the Claude app was tested with Track's public sandbox, and that the server refused the address of a live account.
- Repair the release preflight, which looked for a file that this repository does not have.

## [v1.0.1]

- Correct how `execute-request` receives the key. It can be stored in the connection settings and does not have to be written into the request.
- Add the setup for Claude Code and Codex, and the limits of the Claude app.
- Suggest comparing two accounts when the same code works for one and fails for another.
- Pin the GitHub Actions of the release process to exact versions.

## [v1.0.0]

- Add the first public version of the Track PMS Integration skill, based on Track's documentation, changelog up to v1.19 and API definitions read on 2026-12-31.
- Cover channel websites and small OTAs that connect several property managers.
- Add Claude and Codex plugins that connect Track's public documentation server. Its tools follow each user's own permission settings.
- Add a plugin marketplace, so that Claude Code and Codex can install and update the plugin by command.
