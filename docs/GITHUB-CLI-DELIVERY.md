# Delivery through GitHub CLI

GitHub CLI installs `skills/track-pms-integration/` from the release tag, not from the ZIP files. All downloads are built from the same folder.

The release workflow installs the exact tag and compares the files before it creates a draft. After publication, another workflow installs the public release and tests the update from the previous one. Neither runs the installed content.

Do not publish with `gh skill publish --tag`. It skips the packages, checksums and draft review.
