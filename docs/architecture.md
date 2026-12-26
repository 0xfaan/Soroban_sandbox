# Architecture

Soroban Sandbox is organized as five loosely coupled modules coordinating around `.sandbox/*.json` state files.

## System Flow

```mermaid
flowchart LR
  CLI["CLI (src/index.js)"] --> Init["init / logs / reset"]
  CLI --> Seed["seed / deploy / contracts"]
  CLI --> Run["runScenario (Ajv + preflight)"]
  CLI --> UI["ui (src/server.js :4545)"]
  Init --> Docker["Docker stellar/quickstart or Remote RPC"]
  Seed --> State[".sandbox/*.json"]
  Run --> State
  Run --> SorobanCLI["soroban CLI"]
  UI --> State
  UI --> Web["React Dashboard (web/)"]
```

## Module Graph

1. **`module:cli-core`**: Parses commands (`commander`), manages Docker container lifecycle (`init`, `logs`, `reset`), handles signals (`src/lib/shutdown.js`), masks secrets in subprocess errors (`src/lib/shell.js`), and warns when `.sandbox/` is not gitignored (`src/lib/gitignore.js`).
2. **`module:seed-deploy`**: Persists `.sandbox/` JSON files (`src/lib/state.js`), generates Stellar keypairs and funds via Friendbot with exponential backoff (`src/lib/retry.js`), deploys compiled `.wasm` files, and queries contract hashes/interfaces (`src/commands/contracts.js`).
3. **`module:scenarios`**: Validates config and scenario files against `CONFIG_SCHEMA` and `SCENARIO_SCHEMA` (`ajv` in `src/lib/validate.js`), runs preflight reference checks (`validateScenarioReferences`), resolves `{ account }` references to public keys, and invokes contracts sequentially (`src/lib/runScenario.js`).
4. **`module:dashboard`**: Serves read-only status, secret-stripped accounts, contracts, and `POST /api/run` over Express (`src/server.js`), plus a React 18 + Vite UI (`web/src/App.jsx`).
5. **`module:contracts-dx`**: Houses the `SandboxToken` Soroban example contract (`examples/contracts/token/`), end-to-end Docker integration test (`integration/lifecycle.js`), documentation, scripts, and CI workflows.

## Security Boundaries

- `src/lib/shell.js` (`redactArgs`, `redactText`) masks 56-character `S...` Stellar secret keys and `--source` / `--secret-key` arguments before throwing subprocess errors.
- `src/commands/status.js` (`getStatus`) and `src/server.js` (`GET /api/accounts`) strip the `secret` field before outputting or serving account records.
