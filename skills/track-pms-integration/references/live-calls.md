# Making live calls safely

Use this for tests and one-off requests from a developer's computer. An application in production needs a proper secret store.

## Rules

1. Ask before each request; see [privacy.md](privacy.md). Show the method, address and body, without the key.
2. Start on a sandbox account and with a read-only request.
3. Use a Channel key when the endpoint allows it. Otherwise prefer a Server key that is limited by a role.
4. Keep guest details out of the conversation. Ask for few records and print only the fields that you need.
5. For anything that changes data, follow [safe-writes.md](safe-writes.md).

## Keep the key away from the AI

[Track's credentials guide](https://developer.trackhs.com/docs/track-api-credentials-setup-guide-for-claude) stores the keys in a `.env` file, lets the AI read them, and uses the Server key by default. Two parts deserve care:

- When an AI reads the file, the key becomes part of the conversation, even if nobody pasted it. Let a program read the file instead.
- A Server key without a role reaches almost everything. Choose it only when the task needs it.

Never open, print or search a file that holds keys. Refer to it by its path.

## Setup with curl

The developer creates one file per account and key type, outside any repository and any synchronized folder. For example, `~/.config/track/sandbox-channel.netrc`:

```text
machine YOUR-ACCOUNT.tracksandbox.io
login YOUR_KEY
password YOUR_SECRET
```

Then only the developer's user account should be able to read it:

```bash
chmod 600 ~/.config/track/sandbox-channel.netrc
```

A request names the file, not the key:

```bash
curl --silent --show-error \
  --netrc-file "$HOME/.config/track/sandbox-channel.netrc" \
  "https://YOUR-ACCOUNT.tracksandbox.io/api/pms/units?size=5" \
  | jq '._embedded.units[] | {id, name}'
```

`curl` sends the key only to the host named in the file, so a wrong address does not leak it. Do not add `-v` or `--trace`, because they print the key.

Any HTTP client or script works in the same way, as long as it reads the key itself and never prints it.

## Let a proxy add the key

Some tools can add a key after the request has left the AI's reach. The AI then sends the request without the key.

- Claude Code cloud environments have [network secrets](https://claude.com/changelog/network-secrets-for-claude-code). The developer stores the key there and lists the Track account address as its host.
- In other setups, a proxy that the developer runs can do the same. See Anthropic's [secure deployment guide](https://code.claude.com/docs/en/agent-sdk/secure-deployment).

This fits requests that go straight to the Track account, such as `curl`. It does not fit `execute-request`, because there the documentation server calls Track. For that tool, see [connector.md](connector.md). Neither setup was tested with Track, so check first that it supports Basic authentication.

## If a key was exposed

Ask the property manager to deactivate it and create a new one. Deleting the message or the file is not enough.
