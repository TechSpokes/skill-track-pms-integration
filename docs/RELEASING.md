# Releasing

## How changes land

1. Create a branch and make the change.
2. Run `npm run validate`.
3. Open a pull request to `main`.
4. Wait for the `Validate skill package` check, then squash-merge.

## Prepare a release

1. Set the version in `package.json` and both `packaging/*/.*-plugin/plugin.json` files.
2. Add a `## [vX.Y.Z]` section to `CHANGELOG.md`.
3. Write the release description in `docs/releases/vX.Y.Z.md`. The pipeline copies this file into the GitHub release.
4. Run `npm run marketplace:sync`.
5. Update the check dates in the skill if the facts were checked again.
6. Run `npm run release:preflight -- vX.Y.Z`, then merge through a pull request. It needs a GitHub CLI version with `gh skill`.
7. Create an annotated tag `vX.Y.Z` on the merged commit of `main` and push it.

The pushed tag starts the draft workflow. It builds the ZIP files and `SHA256SUMS`, tests the installation, records the origin of the files, creates a draft release and attaches everything. It then downloads the attached files and compares them. The release becomes immutable when a maintainer publishes it.

To change the description, edit the Markdown file before the tag is pushed. The tag fixes its text, and the workflow stops if an existing draft says something else.

Make the repository public before the first tag. GitHub signs the origin of files from private repositories only on Enterprise plans, so the workflow can fail earlier.

## Publish

A maintainer reviews the draft and publishes it on GitHub. Publication starts the public installation test.

Immutable releases are turned on, so GitHub locks the tag and the files at publication. Check the notes, the three ZIP files and `SHA256SUMS` while the release is still a draft.

Never move or reuse a published tag. Correct a release with a new version.

Marketplace users receive the new version as soon as it reaches `main`, before the release is published. Merge a version change only when it is ready for users, and tag it right away.

## Repository settings

Apply these when the repository becomes public:

- Require a pull request and the `Validate skill package` check on `main`, and allow squash merges only.
- Protect `v*` tags against updates and deletion.
- Turn on Discussions, private vulnerability reporting, secret scanning, push protection and Dependabot alerts.
- Add the labels `feedback`, `discussion`, `question` and `showcase`.
- Add the topics `agent-skills`, `track-pms`, `vacation-rentals` and `mcp`.
