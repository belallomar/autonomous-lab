---
name: release-verification
description: Verify the project is ready for release. Use before tagging, deploying or declaring a version complete.
---

# Release Verification

1. Confirm the git working tree is clean.
2. Run install, lint, type check, tests and build, where available.
3. Start the app and test the main user flows in a browser.
4. Check that no .env files or secrets are tracked.
5. Check docs and known issues are up to date.

Report each check as PASS, FAIL or NOT RUN with evidence.
Never deploy or push without explicit approval.