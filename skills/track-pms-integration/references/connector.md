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

Most tools only read documentation. One of them, `execute-request`, sends real API requests: it can read, create, change and delete. It is useful for quick tests on a sandbox. Whether it may run is the developer's choice, made in their own tool settings.

Before you use it, tell the developer once what is special about it:

- The request, the key and the data pass through the documentation server.
- The key should be stored in the connection settings, as shown below. If the agent writes it into the request instead, it becomes part of the conversation.
- The address decides which account is reached. Nothing in the tool separates a sandbox from a live account.

Then follow these rules:

1. Ask before each request. Show the method, address and body, without the key.
2. Check that the address is the sandbox. Use a sandbox key and invented guests.
3. Do not add an `Authorization` header to the request. If Track answers `401`, ask the developer to check the connection settings, never to send the key.
4. For a live account, recommend the method in [live-calls.md](live-calls.md), which sends the key straight to Track. If the developer still chooses this tool, get a clear yes for that exact request.
5. Never repeat the key in a reply, file or log.

### Store the key in the connection

Track's documentation server appears to be a ReadMe service. According to [ReadMe](https://docs.readme.com/main/docs/your-projects-mcp-server), `execute-request` passes on the headers from the connection settings. On 2026-12-31, Claude Code and Codex sent such a header to a local test server. Whether Track accepts it this way has not been tested.

Tell the developer before they set it up:

- Use a sandbox key only. The header goes to the documentation server with every request, even when the agent only reads a page.
- Everyone who uses the same connection uses the same key.
- The key does not choose the account. Each request still needs the right address.

The header value is `Basic`, a space, and the Base64 form of `key:secret`. Base64 is not encryption, so protect the value like the key. The developer creates it outside the conversation, for example with PHP:

```bash
php -r 'echo base64_encode(trim(readline("Key: ")) . ":" . trim(readline("Secret: "))), PHP_EOL;'
```

In Claude Code, store the result in the environment variable `TRACK_BASIC_AUTH`, then add the server. The single quotes keep the value itself out of the settings file:

```bash
claude mcp add trackhs --scope user --transport http https://developer.trackhs.com/mcp --header 'Authorization: Basic ${TRACK_BASIC_AUTH}'
```

In Codex, store the full header value, including `Basic`, in `TRACK_AUTH_HEADER` and add this to `config.toml`:

```toml
[mcp_servers.trackhs]
url = "https://developer.trackhs.com/mcp"
env_http_headers = { "Authorization" = "TRACK_AUTH_HEADER" }
```

These entries replace the connection of a plugin that was installed by command.

The variable keeps the key out of the settings file, but commands that the agent runs can still read it. Never print it, and never list all environment variables.

The Claude app can store a header only where the section "Request headers" appears when adding a custom connector. That option is in beta and not available to every organization. Without it, use [live-calls.md](live-calls.md).

### Let the tool ask or block

A developer who wants a question before every call can set it in the tool. In the Claude app, open the connector's tool settings. In Claude Code, add this to `.claude/settings.json`, or use `deny` instead of `ask` to block it:

```json
{
  "permissions": {
    "ask": [
      "mcp__trackhs__execute-request",
      "mcp__plugin_track-pms-integration_trackhs__execute-request"
    ]
  }
}
```

In Codex, a server added by hand can leave the tool out:

```toml
[mcp_servers.trackhs]
url = "https://developer.trackhs.com/mcp"
disabled_tools = ["execute-request"]
```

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
