---
name: code-review
description: Review code changes for bugs, security and maintainability. Use after any meaningful change and before committing.
---

# Code Review

1. Run git status and git diff, including new untracked files.
2. Check that the change does what the task asked.
3. Look for logic errors, edge cases and regressions.
4. Check input validation, auth and exposed secrets.
5. Check for missing tests and unneeded dependencies.

Report findings as Critical, Warning or Suggestion,
with file and line. Do not edit files during review.