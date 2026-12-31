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

The Claude and Codex plugins of this skill include the server, so skip the next section. In the Claude chat app, the developer connects it on the plugin's Connectors tab.

If the developer had already added the same address, Claude Code uses that entry.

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

## Live calls through the server

Most tools only read documentation. One of them, `execute-request`, sends real API requests: it can read, create, change and delete. It is useful for tests on Track's public sandbox.

To set it up with a sandbox key, follow [test-environment.md](test-environment.md). Without a key in the connection, Track refuses the call.

Before the first call, tell the developer that the request, the key and the data pass through the documentation server. Recommend that the tool asks for approval every time. Whether it may run is the developer's choice, made in their own tool settings.

Then follow these rules:

1. Ask before each request. Show the method, address and body, without the key.
2. Check that the address is the current sandbox; see [test-environment.md](test-environment.md). Use invented guests.
3. Do not add an `Authorization` header to the request, because the key would become part of the conversation.
4. For any other account, use [live-calls.md](live-calls.md), which sends the key straight to Track.
5. Never repeat the key in a reply, file or log.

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
