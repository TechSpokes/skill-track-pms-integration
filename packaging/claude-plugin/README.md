# Track PMS Integration for Claude

This plugin helps developers understand the Track PMS API and build, review and troubleshoot applications on it. Ask a question about Track, or ask for a review of your Track code.

It contains the `track-pms-integration` skill and connects Track's public documentation server, `https://developer.trackhs.com/mcp`, for reading. No key is needed. What Claude looks up goes to that server.

The server also has a tool, `execute-request`, that sends live API requests with your key through the server. Set it to ask every time. Your permission settings decide whether it may run. The skill explains the risks and tells Claude to ask before each request.

This is an independent project. It is not made, reviewed or endorsed by Track. Source, help and privacy details: [skill-track-pms-integration](https://github.com/TechSpokes/skill-track-pms-integration).
