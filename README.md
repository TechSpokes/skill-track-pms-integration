# Track PMS Integration Skill

A guide for AI coding tools that work with the Track PMS API. It follows the open skill format, so you can use it with Claude Code, Codex and other tools that read skills.

You can create a reservation in Track, receive a success response, and still not have a confirmed booking. An availability answer can come back empty, and a careless sync will then open every night on the calendar. A filter sent as `true` can return the wrong records. None of these shows an error.

This skill teaches your AI tool to check for such cases before it writes or reviews code.

## What it helps with

- choosing the right calls and key for ten kinds of application
- booking, availability, photos, owners, housekeeping, accounting and guest messages
- reviewing an integration that already exists
- explaining errors and missing data
- changing data in Track with approval and a check afterwards
- finding recent API changes, including those that the documentation got wrong

## Install

Download the file for your tool from [Releases](https://github.com/TechSpokes/skill-track-pms-integration/releases/latest):

| Your tool | File |
| --- | --- |
| Claude app or Claude Code | `track-pms-integration-claude-plugin-vX.Y.Z.zip` |
| Codex, with plugins | `track-pms-integration-codex-plugin-vX.Y.Z.zip` |
| Any tool that reads skills | `track-pms-integration-vX.Y.Z.zip` |

With a recent GitHub CLI you can install the skill alone, for example in Claude Code:

```bash
gh skill install TechSpokes/skill-track-pms-integration track-pms-integration --agent claude-code --scope user
```

[INSTALL.md](INSTALL.md) has the steps for each tool, updates and removal.

Then ask for something real:

- "Review our Track booking code and list what can fail without an error."
- "Which Track calls and which key do I need for an owner report?"
- "Why does this reservation stay on Hold?"

## Track's documentation server

The two plugins also connect your tool to Track's public documentation server, `https://developer.trackhs.com/mcp`. Your AI tool can then read the current guides and API definitions. This needs no key.

That server has one tool, `execute-request`, that sends real API requests together with your key. The plugins block it in Claude Code and Codex. The Claude chat app does not support this block, so turn the tool off there yourself.

The skill alone does not connect to anything.

## Limits

The skill is based on Track's public documentation, changelog and API definitions, last checked on 2026-12-31. It has not been tested against every account or setting, so test on a sandbox before you go live.

The skill is plain text. It has no tracking and sends us nothing. With a plugin, what your AI tool looks up goes to Track's documentation server. The skill tells the AI to ask you before it shares anything about your project.

## Who makes it

TechSpokes builds direct booking websites and booking engines for professional vacation rental managers. We have worked in this industry since 2008 and with Track since 2019. Our booking engine reads homes, rates and availability from Track and sends reservations back.

We are a small, independent company in France and Spain. You talk to the people who write the code.

## Work with us

We take on consulting, development and partnerships around vacation rental software.

| You are | What we can do together |
| --- | --- |
| A rental manager who uses Track | Build something Track does not offer, or check an integration you already have |
| A software company | Connect your product to Track |
| An agency or consultant | Handle the technical side of a client project, under your name or ours |
| A developer | Review a design, solve a hard problem or share the work |

We do not sell a property management system, and we cannot create Track keys. The property manager does that in Track.

Write to [contact@techspokes.com](mailto:contact@techspokes.com) or use the [contact page](https://www.techspokes.com/contact/). Tell us what you want to build, who will use it and what already exists. Please do not send keys or guest data.

More about us: [TechSpokes](https://www.techspokes.com/), [partnerships](https://www.techspokes.com/partnerships/), [booking engine](https://www.techspokes.com/booking-engine/).

## Corrections

If Track behaves differently from what the skill says, open an issue. Include the call, the key type, what you expected and what happened. Leave out keys, guest details and client names.

## For contributors

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you propose a change, and [SECURITY.md](SECURITY.md) to report something sensitive. The [architecture](docs/ARCHITECTURE.md) page explains how the repository is built.

## License and names

[MIT License](LICENSE). Copyright 2026 TechSpokes, Inc.

Track is a trademark of its owner. This is an independent project. It is not made, reviewed or endorsed by Track, and TechSpokes is not affiliated with Track.
