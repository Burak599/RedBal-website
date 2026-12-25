---
description: Run lint, typecheck and production build, fix failures, and report results
---

Run the RedBal verification suite from the repository root and report each step:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`

Rules:

- On Windows, if PowerShell blocks `npm.ps1` (execution policy), use `npm.cmd run <script>` or `cmd /c "npm run <script>"`.
- If a step fails, fix the root cause in the code — never by disabling lint rules, using `any`, `@ts-ignore`, or loosening `tsconfig`/`eslint` config.
- Re-run from the failed step until all three pass.
- Do not skip steps. If a failure cannot be resolved without a decision from the team, stop and explain the blocker clearly.
- If any files were changed, state them; do not commit unless the user asks.

Finish with a compact summary: ✅/❌ per command, files changed, and any follow-ups.
