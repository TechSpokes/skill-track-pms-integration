# Install and update this skill

## Find the installed copy

Find this `SKILL.md`, then the absolute path of the folder that contains `track-pms-integration`. Use that parent folder for `--dir`.

Look at the installation metadata in `SKILL.md`. The repository should be `TechSpokes/skill-track-pms-integration` and the path `skills/track-pms-integration`. Note whether the copy is pinned to a version.

Stop and read the repository's [installation guide](https://github.com/TechSpokes/skill-track-pms-integration/blob/main/INSTALL.md) if the skill came with a plugin, the metadata is missing, the source is unexpected, the copy was made by hand, or local changes would be lost.

## Update

Check first. This changes nothing:

```bash
gh skill update track-pms-integration --dry-run --dir "<ABSOLUTE_SKILLS_FOLDER>"
```

Show the result. When the source and folder are right and the user agrees, apply it:

```bash
gh skill update track-pms-integration --all --dir "<ABSOLUTE_SKILLS_FOLDER>"
```

Do not touch other skills or folders. Add or remove a version pin only when the user asks for it.

## Verify

Read the metadata again, and report the repository, path, version and folder. Do not run scripts to prove the installation.

An updated skill can still be older than the Track API. Follow [sources.md](sources.md) to check for newer changes.
