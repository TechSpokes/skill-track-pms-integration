# Testing

## Structure

`npm run validate` checks the skill format, links, manifests, file map, test registry and the server address in both plugins. It does not prove that a model follows the skill.

## Behavior

`tests/fixtures/` describes requests and expected behavior, and `tests/evals/cases.json` registers them. After a larger change, run the affected cases in a fresh session that has only the installed skill. Record the tool, model, skill version, result and limits.

Say that a case passed only when someone ran it.

## Plugins

After a change in `packaging/`, install both plugins in a throwaway profile. Check that the skill loads and that the server is listed. Do not call `execute-request` against Track in a test.

On 2026-12-31 this worked:

- Claude Code 2.1.358 and Codex 0.180.0, from the public repository, including an update to a newer version.
- A Claude account, by ZIP upload, used in a cloud session. The skill loaded and the reading tools worked. The tools had the name `mcp__trackhs__<tool>`.

The plugins were not tested in a plain Claude chat or in ChatGPT.

## Sandbox connections

On 2026-12-31 the setup in `references/test-environment.md` was tested as follows:

- Claude app: with Track's public sandbox, a Channel key and a Server key, on the maintainer's request.
- Codex 0.180.0 and Claude Code 2.1.358: on Linux, with a local server, invented keys and `secret-tool`.
- macOS and Windows: not tested.
