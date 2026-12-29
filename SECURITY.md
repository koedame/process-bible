# Security Policy

## Reporting a vulnerability

Please report security problems privately through
[GitHub's private vulnerability reporting](https://github.com/koedame/process-bible/security/advisories/new).
Do not open a public issue for them.

We will reply within 7 days to confirm that we received your report, and keep you updated until it is fixed.

## Supported versions

The website, the MCP server and the skill are built from the current `main` branch. Only that branch is maintained.

## What counts as a vulnerability

- A flaw in the website or the MCP server at `process-bible.koeda.me` that exposes data, runs script or acts on behalf of a visitor.
- A flaw in the tools or workflows of this repository that makes a build or a contributor's machine run something they did not ask for.
- A figure or page in `bundle/` that runs script or loads content from another site when it is viewed.
- Instructions in a page, template or skill file that would make an AI agent reading it act against the wishes of its user.

A mistake in the text is not a security problem. [Open an issue](https://github.com/koedame/process-bible/issues/new/choose) for it.
