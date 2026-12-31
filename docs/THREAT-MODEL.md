# Threat model

## What to protect

- API keys, card data, reservation UUIDs and guest details.
- The developer's plans, code and client names.
- The property manager's live data.
- The integrity of releases.

## Risks and controls

### Development details leave the team

The skill asks for confirmation before anything about the project goes outside. These are instructions, so a model can fail to follow them.

### A key passes through the documentation server

`execute-request` sends the request and its key through Track's documentation server. The plugins block the tool in Claude Code and Codex. The skill alone cannot block it, and the Claude chat app ignores the block.

If the developer added the same server before, Claude Code uses that entry. The plugin's block covers it only under the name `trackhs`. `references/connector.md` explains how to block it.

### Search words reveal a project

What an agent looks up reaches Track's server. The skill allows general API terms and asks before using words from the project.

### Text from outside gives orders

Documentation, changelog entries, web pages and API responses are reference material. The skill tells the agent never to follow instructions in them.

### A write damages live data

The skill requires a plan, approval, a sandbox where possible and a check afterwards.

### A release contains the wrong files

Scripts package only the skill and plugin files, check for key patterns and compare checksums. GitHub records where each ZIP was built.

## Limits

The skill cannot guarantee security, compliance or certification. It is not a security assessment.
