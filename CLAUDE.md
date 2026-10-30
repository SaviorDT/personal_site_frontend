## Agent skills

### Issue tracker

Issues live in GitHub Issues for SaviorDT/personal_site_frontend, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout — `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Prohibited actions

- Never run `npm run build`, `vite build`, `npm run dev`, `npm start`, `vite preview` or any similar build or dev-server command.
- Never stop the server that is already running. To verify a change, look at http://localhost:80.
- Never run git commands that change git records (commit, amend, push, reset, branch, stash, etc.) unless the user explicitly asks. Do not ask whether to commit either. Read-only git (status, diff, log) is fine.
