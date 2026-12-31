# GitHub CLI

GitHub CLI can install and update the skill from this repository. The skill does not need it to work. See [GitHub's installation instructions](https://github.com/cli/cli#installation).

Check that your version has the skill commands:

```bash
gh skill --help
```

Without a version, `gh skill install` uses the latest published release. It writes the repository, path and version into the installed `SKILL.md`, so that updates know the source. To keep one version, add its tag in place of `vX.Y.Z`:

```bash
gh skill install TechSpokes/skill-track-pms-integration track-pms-integration@vX.Y.Z --agent claude-code --scope user
```

Preview an update before you apply it:

```bash
gh skill update track-pms-integration --dry-run
```

These commands install the skill alone, without the plugins' connection to Track's documentation server. [INSTALL.md](../INSTALL.md) has the commands for each tool.
