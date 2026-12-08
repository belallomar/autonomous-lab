---
name: autonomous-debugging
description: Find and fix the root cause of bugs. Use whenever a test, build or runtime error appears, or the user reports broken behavior.
---

# Autonomous Debugging

1. Reproduce the failure and record the exact command and error.
2. Read the stack trace, logs and recent diffs.
3. State one hypothesis and verify it before editing.
4. Apply the smallest safe fix.
5. Add a regression test.
6. Rerun the failing test, then related tests.

Never delete or skip tests, or hide errors, to get a pass.
After 3 failed attempts, stop and report what was tried.