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

Never open, print or search a file or secret store entry that holds keys. Refer to it by its name.

## Setup with curl

Keep the key in the system's secret store, not in a file. The developer stores one entry per account and key type in their own terminal. The entry is one line that names the account's host, so `curl` sends the key only there.

On macOS:

```bash
{
  printf 'Host: '; read -r H; printf 'Key: '; read -r K; printf 'Secret: '; read -rs S; echo
  security add-generic-password -U -a "$USER" -s track-ACCOUNT-channel -w "machine $H login $K password $S"
  unset H K S
}
```

On Linux, replace the `security` line with:

```bash
  printf 'machine %s login %s password %s' "$H" "$K" "$S" | secret-tool store --label='Track ACCOUNT channel' service track-ACCOUNT-channel
```

A request names the entry, not the key:

```bash
curl --silent --show-error \
  --netrc-file <(security find-generic-password -s track-ACCOUNT-channel -w) \
  "https://YOUR-ACCOUNT-ADDRESS/api/pms/units?size=5" \
  | jq '._embedded.units[] | {id, name}'
```

On Linux, use `secret-tool lookup service track-ACCOUNT-channel` inside the parentheses. This needs Bash or Zsh. The Linux commands were tested on 2026-12-31 with a local server and an invented key; the macOS commands were not run.

Never run the reading command on its own, because it prints the key. Do not add `-v` or `--trace` to `curl` for the same reason.

Where no secret store exists, a file with the same line works too. Keep it outside any repository and synchronized folder, and let only the developer's user account read it.

Any HTTP client or script works in the same way, as long as it reads the key itself and never prints it.

## Let a proxy add the key

Some tools can add a key after the request has left the AI's reach. The AI then sends the request without the key.

- Claude Code cloud environments have [network secrets](https://claude.com/changelog/network-secrets-for-claude-code). The developer stores the key there and lists the Track account address as its host.
- In other setups, a proxy that the developer runs can do the same. See Anthropic's [secure deployment guide](https://code.claude.com/docs/en/agent-sdk/secure-deployment).

This fits requests that go straight to the Track account, such as `curl`. It does not fit `execute-request`, because there the documentation server calls Track. For that tool, see [connector.md](connector.md). Neither setup was tested with Track, so check first that it supports Basic authentication.

## If a key was exposed

Ask the property manager to deactivate it and create a new one. Deleting the message or the file is not enough.
