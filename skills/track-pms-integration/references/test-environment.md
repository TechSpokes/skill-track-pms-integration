# Set up a test environment

Use this to let an AI tool call Track's public sandbox. The tool uses a connection to Track's documentation server that also holds a sandbox key.

Checked on 2026-12-31. The setup in the Claude app returned sandbox data with a Channel key and with a Server key. The Codex and Claude Code setups were tested on Linux with a local server and invented keys, not with Track. The macOS and Windows commands were not run.

## Find the current sandbox address

Track can change its sandbox, so read the current address before each setup:

1. Call `get-server-variables` for `Channel API` on the plain documentation connection.
2. Use the default of `customerDomain`. It replaces `SANDBOX_ADDRESS` below.

On 2026-12-31 it was `https://api-integration-example.tracksandbox.io`. If the server cannot be read, ask the developer to look it up on [Track's page about its address](https://developer.trackhs.com/docs/using-the-api-docs-with-your-track-domain).

## What it covers

In a test, the documentation server refused the address of a live account. For any other account, use [live-calls.md](live-calls.md).

Other developers may use the same sandbox. Use invented guests only.

The key and the answers pass through the documentation server. Never store the key of a live account in these connections.

## Get the keys

| Key | Use it to test |
| --- | --- |
| Channel | Websites and sales channels |
| Server | Everything else |

Ask Track for a key to its sandbox. Keys for a property manager's own account come from that manager; see [keys.md](keys.md).

Set up one connection per key, so that the name shows which key is used. Most projects can start with one. The examples use the Channel key. For a Server key, replace `channel` with `server` in every name.

The value to store is `Basic`, a space, and the Base64 form of `key:secret`. Base64 is not encryption, so protect the value like the key.

## Claude app

The Claude app stores the value itself. The developer creates it outside the conversation, for example in a macOS or Linux terminal:

```bash
{
  printf 'Key: '; read -r K; printf 'Secret: '; read -rs S; echo
  echo "Basic $(printf '%s:%s' "$K" "$S" | base64 | tr -d '\n')"
  unset K S
}
```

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
| Server | `https://developer.trackhs.com/mcp?server=0&server_variables=customerDomain=SANDBOX_ADDRESS` |

Both reach the same sandbox. They differ because Claude accepts each address only once, and the plugin already uses the plain one.

To change a key or the sandbox address later, remove the connector and add it again. Then check the setting for `execute-request` again. See [Claude's guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## Codex and Claude Code: store the key

Keep the value in the system's secret store, not in a `.env` or settings file. The developer runs these commands in their own terminal.

| System | Where the value is kept |
| --- | --- |
| macOS | Keychain |
| Linux desktop | Secret Service, through `secret-tool` |
| Windows | User environment variable |

### macOS

```bash
{
  printf 'Key: '; read -r K; printf 'Secret: '; read -rs S; echo
  security add-generic-password -U -a "$USER" -s track-sandbox-channel \
    -w "Basic $(printf '%s:%s' "$K" "$S" | base64 | tr -d '\n')"
  unset K S
}
```

### Linux

```bash
{
  printf 'Key: '; read -r K; printf 'Secret: '; read -rs S; echo
  printf 'Basic %s' "$(printf '%s:%s' "$K" "$S" | base64 | tr -d '\n')" \
    | secret-tool store --label='Track sandbox channel' service track-sandbox-channel
  unset K S
}
```

A computer without a secret store can use an environment variable, as on Windows.

### Windows

```powershell
$k = Read-Host 'Key'; $s = Read-Host 'Secret'
$v = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("${k}:${s}"))
[Environment]::SetEnvironmentVariable('TRACK_SANDBOX_CHANNEL_AUTH', $v, 'User')
Remove-Variable k, s, v
```

Restart the tool afterwards, because a running program does not see a new variable.

## Codex

The desktop app, the command line and the IDE extension share `~/.codex/config.toml`. On macOS, add:

```toml
[mcp_servers.track-sandbox-channel]
url = "https://developer.trackhs.com/mcp"
http_headers_helper = '''printf '{"Authorization":"%s"}' "$(security find-generic-password -s track-sandbox-channel -w)"'''

[mcp_servers.track-sandbox-channel.tools.execute-request]
approval_mode = "prompt"
```

On Linux, use this helper line. Codex does not pass on the address of the secret store, so the command sets it:

```toml
http_headers_helper = '''printf '{"Authorization":"%s"}' "$(DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/$(id -u)/bus secret-tool lookup service track-sandbox-channel)"'''
```

On Windows, or with an environment variable, use this line instead:

```toml
env_http_headers = { "Authorization" = "TRACK_SANDBOX_CHANNEL_AUTH" }
```

Restart Codex. See [Codex's guide](https://learn.chatgpt.com/docs/extend/mcp).

## Claude Code

On macOS, add the connection with a helper that reads the Keychain:

```bash
claude mcp add-json track-sandbox-channel --scope user "$(cat <<'JSON'
{
  "type": "http",
  "url": "https://developer.trackhs.com/mcp?server=0",
  "headersHelper": "printf '{\"Authorization\":\"%s\"}' \"$(security find-generic-password -s track-sandbox-channel -w)\""
}
JSON
)"
```

On Linux, replace the `security` command with `secret-tool lookup service track-sandbox-channel`.

On Windows, or with an environment variable, use this command. The single quotes keep the value out of the settings file:

```bash
claude mcp add track-sandbox-channel --scope user --transport http 'https://developer.trackhs.com/mcp?server=0' --header 'Authorization: ${TRACK_SANDBOX_CHANNEL_AUTH}'
```

Then add the approval rule to `~/.claude/settings.json`:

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

## Rules for the agent

- Recommend that `execute-request` asks before every call. It can read, create, change and delete, and the tool settings cannot tell these apart. The choice stays with the developer.
- Never ask the developer to paste a key, a secret or the stored value into the conversation.
- Never run the commands that read the value, and never list the environment variables. Commands that the agent runs may be able to reach both.

## Check that it works

1. Ask the developer for approval, then request `GET /pms/units` with `size=1` through the new connection.
2. With a Server key, also request `GET /pms/units/roles`. A Channel key gets `403` there.

| Result | Meaning |
| --- | --- |
| A unit is returned | The connection works |
| `401` | The key is wrong or did not arrive |
| `403` | The key type may not make this call |
| "does not start with a server URL" | Not the current sandbox address |

On `401`, ask the developer to check the stored value and the "Send as" option. Do not ask for the key.
