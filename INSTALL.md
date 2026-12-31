# Install the Track PMS Integration skill

Choose the plugin if your tool supports it. It contains the skill and connects Track's public documentation server for reading. The skill alone contains only text.

For the ZIP files, use the [latest release](https://github.com/TechSpokes/skill-track-pms-integration/releases/latest). Do not use `Source code (zip)`; it is the whole repository.

## Claude app

1. Download `track-pms-integration-claude-plugin-vX.Y.Z.zip`.
2. In Customize, open Plugins, choose Add, then Upload plugin.
3. To use the documentation server in chat, connect it on the plugin's Connectors tab.
4. In the connector's tool settings, set `execute-request` to ask every time. It sends real API requests.

A plugin on your Claude account also appears in Claude Code at the next start.

## Claude Code

Install the plugin:

```bash
claude plugin marketplace add TechSpokes/skill-track-pms-integration
claude plugin install track-pms-integration@techspokes-track-pms
```

Or install the skill alone for all your projects:

```bash
gh skill install TechSpokes/skill-track-pms-integration track-pms-integration --agent claude-code --scope user
```

## Codex

Install the plugin:

```bash
codex plugin marketplace add TechSpokes/skill-track-pms-integration
codex plugin add track-pms-integration@techspokes-track-pms
```

Or install the skill alone for all your projects:

```bash
gh skill install TechSpokes/skill-track-pms-integration track-pms-integration --agent codex --scope user
```

## ChatGPT workspace

1. Download `track-pms-integration-codex-plugin-vX.Y.Z.zip`.
2. An administrator opens the Admin console, selects the workspace and opens Plugins.
3. Select Add, then Upload plugin, and choose the ZIP file.

Whether you can upload depends on your workspace and role. We have not tested the plugin in ChatGPT. See [OpenAI's plugin help](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt).

## Other tools

Unpack `track-pms-integration-vX.Y.Z.zip` into the skills folder of your tool. The result must be `track-pms-integration/SKILL.md` with `references/` beside it.

## One project only

Run the `gh skill install` command in the project folder with `--scope project`.

## GitHub CLI

The commands need a version of GitHub CLI that has `gh skill`. Check it with `gh skill --help`. See [GitHub CLI](docs/GITHUB-CLI.md) for details.

## Verify

Ask your tool: "Which version of the track-pms-integration skill is installed, where is it, and which Track tools can you see?"

To check a download, compare it with `SHA256SUMS` from the same release. To check that it was built by this repository:

```bash
gh attestation verify "<FILE>.zip" --repo TechSpokes/skill-track-pms-integration
```

This proves where the file comes from. It is not a security review.

## Update

Plugin in Claude Code, followed by a restart:

```bash
claude plugin marketplace update techspokes-track-pms
claude plugin update track-pms-integration@techspokes-track-pms
```

Plugin in Codex:

```bash
codex plugin marketplace upgrade techspokes-track-pms
codex plugin add track-pms-integration@techspokes-track-pms
```

In the Claude app or a ChatGPT workspace, upload the ZIP of the new release.

For a skill installed with GitHub CLI, check first:

```bash
gh skill update track-pms-integration --dry-run
```

If the source is right and you have no local changes to keep, run the same command without `--dry-run`.

## Sandbox access

To let your tool call Track's public sandbox, add a separate connection with your sandbox key. Follow [Set up a test environment](skills/track-pms-integration/references/test-environment.md) for the Claude app, Codex and Claude Code.

## Remove

In Claude Code, run `claude plugin uninstall track-pms-integration@techspokes-track-pms`. In Codex, run `codex plugin remove track-pms-integration@techspokes-track-pms`. In the Claude app, use the plugin settings.

For the skill alone, delete only its `track-pms-integration` folder. If you added the server yourself, remove its entry from your tool's settings.
