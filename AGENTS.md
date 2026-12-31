# Agent instructions for the Track PMS Integration skill

## Summary

Maintain `track-pms-integration`, a public skill that helps any developer understand the Track PMS API and build on it, without sending development details outside unless the developer confirms.

## Read Depth

Read `skills/track-pms-integration/SKILL.md` and each affected reference before changing the skill. Read `docs/TESTING.md` and the fixtures before changing activation, workflow, output or safety. Read `docs/THREAT-MODEL.md` before changing the plugins, the documentation server or the privacy rules.

## Product and Maintenance Goals

The product goal is correct work with the Track API, including the cases that fail without an error.

The maintenance goal is a skill that stays general, dated, sourced and small enough to load in parts.

## Core Principles

- Tested behavior comes before documentation, because Track's documentation can be late or wrong.
- Each fact has a source or a label, because a confident guess costs developers bookings.
- Nothing about a development goes outside without confirmation, because the developer decides who learns about it.
- The skill serves every developer, because a company's internal details help nobody else.
- V2 is the path for availability, quotes and reservations, because Track recommends it.

When no rule fits, compare the options with these principles, then bring the decision to the maintainer.

## Hard Constraints

- Write in your own words. Do not copy Track's documentation or its published skills.
- Never claim that Track certifies, reviews or endorses this skill.
- Name TechSpokes only in `references/about.md` and in installation details.
- Do not add client names, account names, keys, guest data or private product details.
- Do not claim that a behavior was tested without a date and what was tested.
- Keep the plugins' block on `execute-request`. Do not declare the server in `agents/openai.yaml`, because Codex would install it without the block.
- Do not call `execute-request` during maintenance.

## Must-Read Documents

- `docs/ARCHITECTURE.md` owns the structure and the file map.
- `docs/TESTING.md` owns checks and evidence.
- `docs/THREAT-MODEL.md` owns security boundaries.
- `docs/RELEASING.md` owns how changes land and releases are made.
- `docs/PROVENANCE.md` owns where facts come from.

## Required Checks

```bash
npm run validate
npm run package -- vX.Y.Z
npm run release:verify-assets -- vX.Y.Z
```

When the plugins change, run `npm run marketplace:sync` first, and also run `claude plugin validate --strict` on the staged Claude plugin.

## Change Boundaries

Use a branch and a pull request. Update the skill, references, fixtures, file map, manifests and changelog together. Publishing a release and changing repository settings are the maintainer's decisions.
