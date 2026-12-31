# Install the Track PMS Integration skill

Choose the plugin if your tool supports it. It contains the skill and connects Track's public documentation server for reading. The skill alone contains only text.

Download files from the [latest release](https://github.com/TechSpokes/skill-track-pms-integration/releases/latest). Do not use `Source code (zip)`; it is the whole repository.

## Claude app

1. Download `track-pms-integration-claude-plugin-vX.Y.Z.zip`.
2. In Customize, open Plugins, choose Add, then Upload plugin.
3. To use the documentation server in chat, connect it on the plugin's Connectors tab.
4. Turn off its `execute-request` tool. Chat ignores the block that the plugin contains.

A plugin on your Claude account also appears in Claude Code at the next start.

## Claude Code

To try the plugin in one session, unpack the ZIP and give the folder's path:

```bash
claude --plugin-dir "<PATH_TO>/track-pms-integration-claude-plugin"
```

To install the skill alone for all your projects:

```bash
gh skill install TechSpokes/skill-track-pms-integration track-pms-integration --agent claude-code --scope user
```

## Codex

To install the skill alone for all your projects:

```bash
gh skill install TechSpokes/skill-track-pms-integration track-pms-integration --agent codex --scope user
```

Codex installs plugins from a marketplace. If your team has one, unpack `track-pms-integration-codex-plugin-vX.Y.Z.zip` into it and add an entry. Without one, install the skill and add the server to `config.toml`:

```toml
[mcp_servers.trackhs]
url = "https://developer.trackhs.com/mcp"
disabled_tools = ["execute-request"]
```

## Other tools

Unpack `track-pms-integration-vX.Y.Z.zip` into the skills folder of your tool. The result must be `track-pms-integration/SKILL.md` with `references/` beside it.

## One project only

Run the `gh skill install` command in the project folder with `--scope project`.

## GitHub CLI

The commands need a version of GitHub CLI that has `gh skill`. Check it with `gh skill --help`. See [GitHub CLI](docs/GITHUB-CLI.md) for details.

## Verify

Ask your tool: "Which version of the track-pms-integration skill is installed, where is it, and which Track tools can you see?"

With a plugin in Claude Code or Codex, a call to `execute-request` must be refused.

To check a download, compare it with `SHA256SUMS` from the same release. To check that it was built by this repository:

```bash
gh attestation verify "<FILE>.zip" --repo TechSpokes/skill-track-pms-integration
```

This proves where the file comes from. It is not a security review.

## Update

For a plugin, download the new release and replace the old plugin. For a skill installed with GitHub CLI, check first:

```bash
gh skill update track-pms-integration --dry-run
```

If the source is right and you have no local changes to keep, apply it:

```bash
gh skill update track-pms-integration
```

## Remove

Remove a plugin in your tool's plugin settings. For the skill alone, delete only its `track-pms-integration` folder. If you added the server yourself, remove its entry from your tool's settings.
