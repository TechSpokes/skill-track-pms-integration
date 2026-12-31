# Testing

## Structure

`npm run validate` checks the skill format, links, manifests, file map, test registry and the block in both plugins. It does not prove that a model follows the skill.

## Behavior

`tests/fixtures/` describes requests and expected behavior, and `tests/evals/cases.json` registers them. After a larger change, run the affected cases in a fresh session that has only the installed skill. Record the tool, model, skill version, result and limits.

Say that a case passed only when someone ran it.

## Plugins

Test the block after a change in `packaging/` and after larger updates of Claude Code or Codex. Use a local fake server with a tool named `execute-request`. Never test the block against Track.

1. Copy the staged plugin and point `.mcp.json` to the fake server.
2. Ask for a call to `execute-request`. The server must receive nothing.
3. Remove the block and repeat. The call must now reach the server or the approval step, which proves that the test works.

| Date | Tool | Result |
| --- | --- | --- |
| 2026-12-31 | Claude Code 2.1.358 | Blocked; the control call reached the server |
| 2026-12-31 | Codex 0.180.0 | Tool not available; the control call reached approval |

Both were tested as a packaged plugin and as a marketplace installation from a local clone. Installation from the public repository also worked in both. An update to a newer version also worked in both tools.

The tests used simulated model replies. The Claude test covered both tool names: the plugin's own and `mcp__trackhs__execute-request`.

On 2026-12-31 the plugin was also uploaded to a Claude account and used in a cloud session. The skill loaded, its references opened and the documentation tools worked. The tools had the name `mcp__trackhs__<tool>`. `execute-request` was not offered there, but the block itself was not triggered.

The plugins were not tested in a plain Claude chat, in ChatGPT or in the ChatGPT desktop app.
