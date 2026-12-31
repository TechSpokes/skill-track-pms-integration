# Releasing

## How changes land

1. Create a branch and make the change.
2. Run `npm run validate`.
3. Open a pull request to `main`.
4. Wait for the `Validate skill package` check, then squash-merge.

## Prepare a release

1. Set the version in `package.json` and both `packaging/*/.*-plugin/plugin.json` files.
2. Add a `## [vX.Y.Z]` section to `CHANGELOG.md` and the file `docs/releases/vX.Y.Z.md`.
3. Update the check dates in the skill if the facts were checked again.
4. Run `npm run release:preflight -- vX.Y.Z`, then merge through a pull request.
5. Push the tag `vX.Y.Z` from `main`.

The tag starts the draft workflow. It builds the ZIP files and `SHA256SUMS`, tests the installation, records the origin of the files and creates a draft release.

## Publish

A maintainer reviews the draft and publishes it on GitHub. Publication starts the public installation test.

Never move or reuse a published tag. Correct a release with a new version.

## Repository settings

Apply these when the repository becomes public:

- Require a pull request and the `Validate skill package` check on `main`, and allow squash merges only.
- Protect `v*` tags against updates and deletion.
- Turn on Discussions, private vulnerability reporting, secret scanning, push protection and Dependabot alerts.
- Add the labels `feedback`, `discussion`, `question` and `showcase`.
- Add the topics `agent-skills`, `track-pms`, `vacation-rentals` and `mcp`.
