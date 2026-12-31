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

`execute-request` sends the request and its key through Track's documentation server. The key also becomes part of the conversation if the agent writes it into the request. The skill explains how to store a sandbox key in the Claude app, or in the system's secret store for Codex and Claude Code. That header then goes to the server with every request. The plugins do not block it, because developers use it on sandboxes. The skill tells the agent to explain this, recommend that the tool asks every time, ask before each request and use a direct call for live accounts. The host's permission settings are the only technical limit.

### The agent can reach a stored key

A secret store keeps the key out of files and settings. Commands that the agent runs under the developer's account may still be able to read it. The skill forbids this, but only the host's permission settings can enforce it.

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
