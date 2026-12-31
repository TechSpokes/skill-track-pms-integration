# Architecture

## One source

`skills/track-pms-integration/` is the only source of the skill. GitHub CLI installs it directly, and the release script copies it into three ZIP files: the skill alone, a Claude plugin and a Codex plugin.

`SKILL.md` stays short and points to one reference per task, so that an agent loads only what it needs.

## File map

`npm run validate` compares this list with the folder.

<!-- canonical-runtime-map:start -->
- skills/track-pms-integration/LICENSE
- skills/track-pms-integration/SKILL.md
- skills/track-pms-integration/agents/openai.yaml
- skills/track-pms-integration/references/about.md
- skills/track-pms-integration/references/area-accounting.md
- skills/track-pms-integration/references/area-guests.md
- skills/track-pms-integration/references/area-messaging.md
- skills/track-pms-integration/references/area-operations.md
- skills/track-pms-integration/references/area-owners.md
- skills/track-pms-integration/references/area-properties.md
- skills/track-pms-integration/references/area-reservations.md
- skills/track-pms-integration/references/booking.md
- skills/track-pms-integration/references/build-paths.md
- skills/track-pms-integration/references/certification-package.md
- skills/track-pms-integration/references/certification.md
- skills/track-pms-integration/references/changes.md
- skills/track-pms-integration/references/connector.md
- skills/track-pms-integration/references/data-model.md
- skills/track-pms-integration/references/images.md
- skills/track-pms-integration/references/install-and-update-this-skill.md
- skills/track-pms-integration/references/keys.md
- skills/track-pms-integration/references/live-calls.md
- skills/track-pms-integration/references/methods.md
- skills/track-pms-integration/references/move-to-v2.md
- skills/track-pms-integration/references/privacy.md
- skills/track-pms-integration/references/readiness-review.md
- skills/track-pms-integration/references/requests.md
- skills/track-pms-integration/references/safe-writes.md
- skills/track-pms-integration/references/sources.md
- skills/track-pms-integration/references/sync.md
- skills/track-pms-integration/references/troubleshooting.md
<!-- canonical-runtime-map:end -->

## Documentation server in the plugins

A skill has no standard way to include an MCP server. Plugins do, so the server is declared in `packaging/`.

| Plugin | Server | Block |
| --- | --- | --- |
| Claude | `.mcp.json` | `hooks/hooks.json` denies `execute-request` |
| Codex | `.mcp.json` | `enabled_tools` lists only reading tools |

The formats follow the documentation of [Claude Code plugins](https://code.claude.com/docs/en/plugins/components) and [OpenAI plugins](https://developers.openai.com/plugins/build/plugins). The `enabled_tools` key inside a Codex plugin's `.mcp.json` works in the tested version, but OpenAI documents it only for the user's own settings. Test it again after Codex updates.

Claude Code names plugin tools `mcp__plugin_<plugin>_<server>__<tool>`. When the plugin comes from a Claude account, the server is a connector and the name is `mcp__<server>__<tool>`. The block covers both. Renaming the plugin or the server breaks it, so the validator checks the names.

Codex can also install a server that a skill declares in `agents/openai.yaml`. This skill does not use that, because the declaration has no field for blocking a tool.

## Plugin marketplace

The repository is also a marketplace named `techspokes-track-pms`, so both tools can install and update the plugin by command. The repository root is the plugin, which avoids a second copy of the skill.

Three files at the root are generated from `packaging/`: `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json` and `.codex-plugin/plugin.json`. Do not edit them by hand. Run `npm run marketplace:sync` after a change in `packaging/`. Validation fails when they differ.

## Other folders

- `tests/` holds example requests and expected behavior. It is not released.
- `scripts/` validates, packages and verifies.
- `docs/` explains the repository to maintainers.
