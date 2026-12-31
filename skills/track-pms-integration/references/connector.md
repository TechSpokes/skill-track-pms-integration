# Track's documentation connector

Track offers its documentation as an MCP server, so that an AI tool can read the current guides and definitions. Reading needs no key.

Address: `https://developer.trackhs.com/mcp`. Source: [Track AI (Skills and MCP)](https://developer.trackhs.com/docs/use-trackhs-docs-from-your-ai-agent). The Claude Code and Codex commands were tested on 2026-12-31.

Changing the developer's tool settings needs their agreement. Show the command first.

## Check whether it is already connected

Look for Track tools before you add anything. The name shows where they come from:

| Tool name contains | Source |
| --- | --- |
| `plugin_track-pms-integration_trackhs` | This skill's Claude plugin |
| `trackhs` | The plugin through a Claude account, or added with the commands below |
| another server name | Added by the developer |

The Claude and Codex plugins of this skill include the server for reading and block `execute-request`, so skip the next two sections. The Claude chat app is an exception: it ignores the block. There, the developer should connect the server on the plugin's Connectors tab and turn off `execute-request` in its tool settings.

If the developer had already added the same address, Claude Code keeps that entry. The plugin's block covers it only if the server is named `trackhs`; otherwise, block the tool as shown below.

A skill installed without the plugin does not include the server.

## Connect

### Claude Code

```bash
claude mcp add trackhs --transport http https://developer.trackhs.com/mcp
claude mcp list
```

This adds it for the current project and user only. Add `-s user` for all projects. Use `-s project` to share it through `.mcp.json`; each teammate must then approve it once.

### Codex

```bash
codex mcp add trackhs --url https://developer.trackhs.com/mcp
codex mcp list
```

### Other tools

Add the address as a remote HTTP server, as the tool's own documentation describes. A tool that supports only local servers can use the `mcp-remote` bridge from Track's guide.

Restart the tool, then ask it to list the available Track API sections. If no Track tools appear, check the settings file and whether the network blocks the address.

## Block live calls

One of the tools, `execute-request`, sends real API requests. The request goes through this server together with its key. Block the tool, and make live calls as described in [live-calls.md](live-calls.md).

In Claude Code, add this to `.claude/settings.json`. The middle part of the name is the server name chosen above.

```json
{
  "permissions": {
    "deny": ["mcp__trackhs__execute-request"]
  }
}
```

In Codex, add the last line to the server's entry in `config.toml`:

```toml
[mcp_servers.trackhs]
url = "https://developer.trackhs.com/mcp"
disabled_tools = ["execute-request"]
```

A rule covers one server name only. If the server has another name, change the name in the rule.

If the tool cannot be blocked, use it only when the developer agrees to that exact request, and never with a production key.

## Pick the tool

| Need | Tool |
| --- | --- |
| API sections | `list-specs` |
| Paths in a section | `list-endpoints` |
| Fields of one endpoint | `get-endpoint` |
| Server addresses of a section | `get-server-variables` |
| A known page | `fetch` |
| An unknown endpoint | `search-endpoints` |
| An unknown page | `search` |

Go from the most specific tool to the least: known path, then section list, then search. Search terms go to an outside service, so use general API terms.

The same path can appear in several sections with different fields. For a Channel key read `Channel API`; for a Server key read the matching PMS or CRM section.

Without the connector, ask the developer to open the page or to provide a saved definition.
