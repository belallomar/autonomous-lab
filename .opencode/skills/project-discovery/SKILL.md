---
name: project-discovery
description: Analyze an existing codebase and build a verified project map before implementation.
---

# Project Discovery

When entering an unfamiliar project:

1. Inspect the directory tree.
2. Identify languages and frameworks.
3. Inspect package and dependency manifests.
4. Identify application entry points.
5. Map frontend, backend and database boundaries.
6. Identify API routes and integrations.
7. Inspect tests and build scripts.
8. Identify security-sensitive files.
9. Read existing architecture documentation.
10. Document unknowns instead of guessing.

Create or update:

- docs/architecture/system-overview.md
- docs/architecture/dependency-map.md
- docs/architecture/data-flow.md

Never modify application code during discovery
unless explicitly requested.
