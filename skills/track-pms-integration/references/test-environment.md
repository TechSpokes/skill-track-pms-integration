# Set up a test environment

Use this to let an AI tool call Track's public sandbox. The tool uses a connection to Track's documentation server that also holds a sandbox key.

Checked on 2026-12-31. The setup in the Claude app returned sandbox data with a Channel key and with a Server key. The Codex and Claude Code setups were tested with a local server and invented keys, not with Track.

## What it covers

The sandbox address is `https://api-integration-example.tracksandbox.io`. In a test, the documentation server refused the address of a live account. For any other account, use [live-calls.md](live-calls.md).

Other developers may use the same sandbox. Use invented guests only.

The key and the answers pass through the documentation server. Never store the key of a live account in these connections.

## Get the keys

| Key | Use it to test |
| --- | --- |
| Channel | Websites and sales channels |
| Server | Everything else |

Ask Track for a key to its sandbox. Keys for a property manager's own account come from that manager; see [keys.md](keys.md).

Set up one connection per key, so that the name shows which key is used. Most projects can start with one.

The value to store is `Basic`, a space, and the Base64 form of `key:secret`. Base64 is not encryption, so protect the value like the key.

The developer creates it outside the conversation, for example with PHP:

```bash
php -r 'echo "Basic " . base64_encode(trim(readline("Key: ")) . ":" . trim(readline("Secret: "))), PHP_EOL;'
```

Never ask the developer to paste a key, a secret or this value into the conversation.

## Claude app

On a Team or Enterprise plan, an Owner adds the connector in the organization settings. Everyone who uses the connector then shares its key.

1. Open Connectors and add a custom connector.
2. Enter the address for the key from the table below, then continue.
3. Name it `Track sandbox channel` or `Track sandbox server`.
4. Under "Sign-in method", choose "API key".
5. Paste the whole value, including `Basic`.
6. Under "Send as", choose "Authorization (no prefix)". The Bearer option does not work with Track's Basic keys.
7. Add the connector.
8. Open its tool settings and set `execute-request` to ask every time.

| Key | Connector address |
| --- | --- |
| Channel | `https://developer.trackhs.com/mcp?server=0` |
| Server | `https://developer.trackhs.com/mcp?server=0&server_variables=customerDomain=https://api-integration-example.tracksandbox.io` |

Both addresses reach the same sandbox. They differ because Claude accepts each address only once, and the plugin already uses the plain one.

To change a key later, remove the connector and add it again. Then check the setting for `execute-request` again. See [Claude's guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## Codex

The desktop app, the command line and the IDE extension share these files.

1. Add the connection to `~/.codex/config.toml`:

```toml
[mcp_servers.track-sandbox-channel]
url = "https://developer.trackhs.com/mcp"
env_http_headers = { "Authorization" = "TRACK_SANDBOX_CHANNEL_AUTH" }

[mcp_servers.track-sandbox-channel.tools.execute-request]
approval_mode = "prompt"
```

2. Add the value to `~/.codex/.env`:

```text
TRACK_SANDBOX_CHANNEL_AUTH="Basic YOUR_VALUE"
```

3. Restart Codex.

For a Server key, repeat both blocks with `track-sandbox-server` and `TRACK_SANDBOX_SERVER_AUTH`. See [Codex's guide](https://learn.chatgpt.com/docs/extend/mcp).

## Claude Code

1. Store the value in the environment variable `TRACK_SANDBOX_CHANNEL_AUTH`.
2. Add the connection. The single quotes keep the value out of the settings file:

```bash
claude mcp add track-sandbox-channel --scope user --transport http 'https://developer.trackhs.com/mcp?server=0' --header 'Authorization: ${TRACK_SANDBOX_CHANNEL_AUTH}'
```

3. Add the approval rule to `~/.claude/settings.json`:

```json
{
  "permissions": {
    "ask": [
      "mcp__track-sandbox-channel__execute-request",
      "mcp__track-sandbox-server__execute-request"
    ]
  }
}
```

For a Server key, repeat steps 1 and 2 with `track-sandbox-server` and `TRACK_SANDBOX_SERVER_AUTH`.

## Keep the approval on

`execute-request` can read, create, change and delete, and the tool settings cannot tell these apart. Recommend that it asks before every call. The choice stays with the developer.

In Codex and Claude Code, commands that the agent runs may be able to read the stored value. Never open `~/.codex/.env`, and never list the environment variables.

## Check that it works

1. Ask the developer for approval, then request `GET /pms/units` with `size=1` through the new connection.
2. With a Server key, also request `GET /pms/units/roles`. A Channel key gets `403` there.

| Result | Meaning |
| --- | --- |
| A unit is returned | The connection works |
| `401` | The key is wrong or did not arrive |
| `403` | The key type may not make this call |
| "does not start with a server URL" | The address is not the sandbox |

On `401`, ask the developer to check the stored value and the "Send as" option. Do not ask for the key.
