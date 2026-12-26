# Module 5: Contracts, Integration & DX (`module:contracts-dx`)

## Owned Files

- `examples/contracts/token/` — `SandboxToken` Soroban Rust contract (`Cargo.toml`, `src/lib.rs`, `README.md`)
- `integration/lifecycle.js` — Full Docker `init -> seed -> deploy -> run -> reset` test
- `docs/**` — Project documentation
- `scripts/**` — `setup.mjs`, `lint.mjs`, `check-doc-links.mjs`
- `.github/**` — Workflows, templates, labeler, Dependabot, malware guard
- `.devcontainer/devcontainer.json`

## `SandboxToken` Contract (`examples/contracts/token/src/lib.rs`)

| Method | Auth | Behavior |
|---|---|---|
| `init(env, admin, amount)` | `admin.require_auth()` | Initializes admin and initial balance once; panics if already initialized or `amount < 0` |
| `transfer(env, from, to, amount)` | `from.require_auth()` | Transfers positive `amount` between balances; panics on `amount <= 0` or insufficient balance |
| `balance(env, id) -> i128` | None | Returns balance stored at `DataKey::Balance(id)` (default `0`) |

## Verification Commands

```bash
npm run contract:fmt
npm run contract:test
npm run contract:build
npm run lint
npm run docs:check
npm run test:integration   # Requires Docker, soroban CLI, and built sandbox_token.wasm
```
