# Permanent Project Instructions

- Be honest. Never invent data, metrics, results, URLs or benchmark numbers. Anything unknown remains a clearly marked placeholder such as `[N]`.
- FastF1 is historical data only. Never present FastF1 as live telemetry.
- The predictor is an evaluated system, not a promise. Never claim accuracy on future races.
- Never commit secrets. Use `.env.example` and environment variables. Keep `.gitignore` correct for cache folders, `node_modules`, `.env` and large raw files.
- Pin dependency versions. Verify a package or API exists and check its current version before using it. If unsure about an API, read its documentation or source in the workspace before guessing.
- Make small, reviewable steps. One feature per commit with a clear message.
- Run tests and the build after each step and report the real output. Never claim success unless it was verified.
- Use type hints and docstrings in Python.
- Use strict TypeScript, no dead code and no copy-pasted blocks.
- Use a mobile-first, responsive layout with keyboard-usable controls, sufficient contrast and descriptive alt text.
- Pair charts with readable tables or equivalent accessible evidence.
- Every data-driven view must show race, session and last-updated time.
- Explain missing or invalid laps instead of hiding them.
- Ask before running destructive commands, installing system-wide tools or changing files outside this repository.
- Build one phase at a time and stop for explicit confirmation before starting the next phase.
- Update `CHECKLIST.md` after every completed phase.
