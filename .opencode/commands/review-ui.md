---
description: Review the current changes with the site-reviewer subagent
agent: site-reviewer
subagent: true
---

Review the current changes for the RedBal website.

- Committed on this branch vs `origin/main`: `git diff origin/main...HEAD`
- Uncommitted: `git diff` (and read untracked files if relevant)

If no changes are found, say so and stop. Follow your review checklist and output format.
Scope hint from the requester (may be empty): $ARGUMENTS
