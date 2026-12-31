# Track PMS Integration for Claude

This plugin helps developers understand the Track PMS API and build, review and troubleshoot applications on it. Ask a question about Track, or ask for a review of your Track code.

It contains the `track-pms-integration` skill and connects Track's public documentation server, `https://developer.trackhs.com/mcp`, for reading. No key is needed. What Claude looks up goes to that server.

A hook blocks the server's `execute-request` tool, because it sends live API requests with your key through the server. The Claude chat app ignores hooks, so turn the tool off there.

This is an independent project. It is not made, reviewed or endorsed by Track. Source, help and privacy details: [skill-track-pms-integration](https://github.com/TechSpokes/skill-track-pms-integration).
