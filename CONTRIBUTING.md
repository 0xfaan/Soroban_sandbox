# Contributing to Soroban Sandbox

Thank you for helping improve Soroban Sandbox. The repository is split into five modules so contributors can work in parallel without merge conflicts.

## Module Ownership Map

| Module | Label | Owned Paths | Depends On |
|---|---|---|---|
| **1 — CLI Core & Lifecycle** | `module:cli-core` | `src/index.js`, `src/commands/{init,status,logs,reset,completion}.js`, `src/lib/{logger,shell,shutdown,gitignore}.js` | Node built-ins, `commander` |
| **2 — Seeding, Deploy & State** | `module:seed-deploy` | `src/commands/{seed,deploy,contracts}.js`, `src/lib/{retry,state}.js` | `@stellar/stellar-sdk`, Module 1 (`shell`, `logger`) |
| **3 — Schema & Scenarios** | `module:scenarios` | `src/commands/run.js`, `src/lib/{runScenario,schemas,validate}.js`, `examples/*.json` | `ajv`, Module 1 (`shell`), Module 2 (`state`) |
| **4 — Express API & Dashboard** | `module:dashboard` | `src/commands/ui.js`, `src/server.js`, `web/**` | `express`, `react`, Modules 2 & 3 |
| **5 — Contracts, Integration & DX** | `module:contracts-dx` | `examples/contracts/token/**`, `integration/lifecycle.js`, `docs/**`, `scripts/**`, `.github/**` | `soroban-sdk` |

Keep each pull request focused inside a single module whenever possible.

## Local Setup

```bash
git clone https://github.com/Mike008-Div/Soroban_sandbox.git
cd Soroban_sandbox
npm run setup
```

For full details (including Docker, `soroban` / `stellar-cli`, and Windows C++ Build Tools for Rust), see [docs/install.md](docs/install.md).

## Running Tests & Checks

```bash
npm test                  # Unit tests (node --test)
npm run lint              # JS/JSON syntax and hygiene checks
npm run docs:check        # Relative Markdown link checker
npm run dashboard:build   # Production build for web/
npm run contract:test     # Rust tests in examples/contracts/token
npm run contract:build    # Compile Rust token contract to WASM
npm run test:integration  # Full Docker lifecycle (requires Docker + soroban CLI + built WASM)
```

- Every bug fix must include a regression test that fails before the fix.
- Unit tests under `test/` must stay fast and runnable offline without Docker or public RPC access.

## Claiming an Issue

1. Browse [ISSUES.md](ISSUES.md) or the [GitHub Issues](https://github.com/Mike008-Div/Soroban_sandbox/issues) list (`good first issue`, `trivial`, `medium`, `high`, `Stellar Wave`).
2. **Comment on the issue to claim it and wait for maintainer assignment** before opening a PR. This avoids duplicate work across contributors.
3. Check the issue description and [ISSUES.md](ISSUES.md) for any **overlapping or related issues** before branching.

## Pull Request Rules

1. **One issue per PR.** Do not bundle unrelated refactors, formatting sweeps, or edits to other modules.
2. Branch from `main` using a descriptive branch name (e.g. `fix/status-cwd-option` or `feat/dashboard-theme-toggle`).
3. Include `Closes #<number>` in your PR description so the linked issue closes automatically on merge.
4. Ensure all checks pass locally (`npm test`, `npm run lint`, `npm run docs:check`, and `npm run dashboard:build` / `npm run contract:test` when touching `web/` or `examples/contracts/`).
5. Update relevant documentation under `docs/` and add a bullet under `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md) when user-facing behavior changes.
6. Only submit code you have read, run, and can explain. Never invent Soroban CLI flags, SDK methods, or file paths.
7. Never commit `.sandbox/`, secret keys (`S...`), `.vscode/tasks.json`, or install-time scripts in `package.json`. See [SECURITY.md](SECURITY.md).

## License

Contributions are licensed under the [MIT License](LICENSE).
