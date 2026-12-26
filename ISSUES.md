# Issues Backlog

This file mirrors all **75 scoped issues** (**69 open**, **6 closed**) filed on [GitHub Issues](https://github.com/Mike008-Div/Soroban_sandbox/issues) with identical issue numbers, titles, and labels.

## Summary

- **Total**: 75 issues (60% `trivial`: 45, 27% `medium`: 20, 13% `high`: 10)
- **Good first issues**: 10 (labeled `good first issue`)
- **Labels on every issue**: `bug`/`enhancement` + `module:<name>` + `trivial`/`medium`/`high` + `Stellar Wave`

| Module | Label | Trivial | Medium | High | Total |
|---|---|---|---|---|---|
| [Module 1 — CLI Core & Lifecycle](#module-1-cli-core-lifecycle) | `module:cli-core` | 9 | 4 | 2 | 15 |
| [Module 2 — Seeding, Deploy & State](#module-2-seeding-deploy-state) | `module:seed-deploy` | 9 | 4 | 2 | 15 |
| [Module 3 — Schema & Scenarios](#module-3-schema-scenarios) | `module:scenarios` | 9 | 4 | 2 | 15 |
| [Module 4 — Express API & Dashboard](#module-4-express-api-dashboard) | `module:dashboard` | 9 | 4 | 2 | 15 |
| [Module 5 — Contracts, Integration & DX](#module-5-contracts-integration-dx) | `module:contracts-dx` | 9 | 4 | 2 | 15 |

> Comment on an issue to claim it and wait for assignment before opening a PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Module 1 — CLI Core & Lifecycle

### Effort: `trivial` (9)

#### [#41 — Forward options.cwd from statusCommand to getStatus](https://github.com/Mike008-Div/Soroban_sandbox/issues/41) (Closed by PR #127)

**Labels:** `bug`, `module:cli-core`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `statusCommand` in `src/commands/status.js` calls `getStatus()` without passing `options.cwd`, making it impossible to test `statusCommand` against an isolated temp directory unlike `deployCommand` and `resetCommand`.

**What to do:** Update `statusCommand(options = {})` in `src/commands/status.js` to call `getStatus(options.cwd)` and add unit tests covering both human-readable and `--json` output.

**Acceptance criteria:**
- [ ] `statusCommand({ cwd })` reads `.sandbox/` from `cwd`
- [ ] `test/status.test.js` covers running and stopped states plus `--json` output

#### [#42 — Guard missing containerName in logsCommand for remote networks](https://github.com/Mike008-Div/Soroban_sandbox/issues/42)

**Labels:** `bug`, `module:cli-core`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** When `sandbox init --network testnet` is active, `.sandbox/state.json` stores `containerName: null`. Running `sandbox logs` in `src/commands/logs.js` should fail fast with a clear message instead of passing `null` to `docker logs`.

**What to do:** Check `state.containerName` in `logsCommand` (`src/commands/logs.js`), print a clear message explaining remote networks have no local Docker container, and set `process.exitCode = 1`.

**Acceptance criteria:**
- [ ] `sandbox logs` exits cleanly with code `1` and an informative message when `containerName` is `null`
- [ ] `test/logs.test.js` covers missing state and remote-network state

#### [#43 — Validate --tail is a positive integer in logsCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/43)

**Labels:** `enhancement`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `buildLogsArgs` in `src/commands/logs.js` forwards arbitrary `--tail` values directly to `docker logs` without checking for negative or non-numeric strings.

**What to do:** Reuse `parsePositiveInt` (from `src/commands/init.js` or a shared helper) to validate `--tail` before invoking Docker in `src/commands/logs.js`.

**Acceptance criteria:**
- [ ] Invalid `--tail` values (`0`, `-3`, `abc`) report a clear error and set `process.exitCode = 1`
- [ ] `test/logs.test.js` tests valid and invalid `--tail` values

#### [#44 — Add --json output mode to resetCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/44)

**Labels:** `enhancement`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `deploy`, `run`, `status`, and `contracts` support `--json`, but `resetCommand` in `src/commands/reset.js` only emits plain console lines.

**What to do:** Add `--json` option to `reset` in `src/index.js` and `src/commands/reset.js` returning `{ reset: true, dryRun, stoppedContainer }`.

**Acceptance criteria:**
- [ ] `sandbox reset --dry-run --json` and `sandbox reset --json` emit valid JSON
- [ ] `test/reset.test.js` verifies JSON output shape

#### [#45 — Support fish shell in sandbox completion command](https://github.com/Mike008-Div/Soroban_sandbox/issues/45)

**Labels:** `enhancement`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `COMMAND_NAMES` and `completionCommand` in `src/commands/completion.js` generate completions for `bash`, `zsh`, and `powershell`, but omit `fish`.

**What to do:** Add `generateFishCompletion()` in `src/commands/completion.js` listing all `COMMAND_NAMES` and update the `completion` command help text in `src/index.js`.

**Acceptance criteria:**
- [ ] `node src/index.js completion fish` outputs valid `complete -c sandbox` entries
- [ ] `test/completion.test.js` verifies every `COMMAND_NAMES` entry appears in fish output

#### [#46 — Add unit tests for warnIfSandboxDirNotGitignored](https://github.com/Mike008-Div/Soroban_sandbox/issues/46)

**Labels:** `enhancement`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `test/gitignore.test.js` tests `isSandboxDirGitignored`, but `warnIfSandboxDirNotGitignored` in `src/lib/gitignore.js` has no direct test verifying quiet vs default logging.

**What to do:** Add unit tests in `test/gitignore.test.js` confirming `warnIfSandboxDirNotGitignored` warns when `.sandbox` is missing and stays silent when ignored.

**Acceptance criteria:**
- [ ] `test/gitignore.test.js` covers `warnIfSandboxDirNotGitignored` true/false branches
- [ ] `npm test` passes

#### [#47 — Include all subcommand flags in shell completion scripts](https://github.com/Mike008-Div/Soroban_sandbox/issues/47)

**Labels:** `enhancement`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `src/commands/completion.js` completes top-level command names (`COMMAND_NAMES`) but does not complete per-command flags such as `--network`, `--json`, `--quiet`, or `--dry-run`.

**What to do:** Extend `generateBashCompletion`, `generateZshCompletion`, and `generatePowerShellCompletion` in `src/commands/completion.js` with flag hints per command.

**Acceptance criteria:**
- [ ] Completion scripts include major flags (`--network`, `--json`, `--quiet`, `--dry-run`)
- [ ] `test/completion.test.js` asserts flag presence

#### [#48 — Redact --rpc-url query tokens in shell error messages](https://github.com/Mike008-Div/Soroban_sandbox/issues/48)

**Labels:** `bug`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `redactArgs` and `redactText` in `src/lib/shell.js` mask `S...` secret keys and `--source` flags, but custom RPC URLs containing API tokens in query strings (`?apikey=...`) are printed verbatim on command failure.

**What to do:** Extend `redactText` in `src/lib/shell.js` to mask `apikey=` / `token=` query parameter values in URLs.

**Acceptance criteria:**
- [ ] `redactText` masks query secrets while preserving URL path
- [ ] `test/shell.test.js` covers query-token redaction

#### [#49 — Add --version consistency check between package.json and src/index.js](https://github.com/Mike008-Div/Soroban_sandbox/issues/49)

**Labels:** `enhancement`, `module:cli-core`, `trivial`, `Stellar Wave`

**Problem:** `src/index.js` hardcodes `.version("0.1.0")` separately from `package.json`, which can drift on release.

**What to do:** Read the version string from `package.json` in `src/index.js` (via `createRequire` or `fs.readFileSync`) and add a unit test verifying `node src/index.js --version` matches `package.json`.

**Acceptance criteria:**
- [ ] `node src/index.js --version` matches `package.json` `version`
- [ ] Unit test verifies CLI `--version` output

### Effort: `medium` (4)

#### [#50 — Avoid Node DEP0190 shell deprecation warning in src/lib/shell.js](https://github.com/Mike008-Div/Soroban_sandbox/issues/50)

**Labels:** `bug`, `module:cli-core`, `medium`, `Stellar Wave`

**Problem:** `run()` in `src/lib/shell.js` passes `shell: process.platform === "win32"` together with an `args` array to `child_process.spawn`, emitting Node 24 `[DEP0190]` warnings during `npm test`.

**What to do:** Avoid `shell: true` with unescaped `args` arrays in `src/lib/shell.js` (resolve `.cmd` shims or quote safely only when needed on Windows).

**Acceptance criteria:**
- [ ] `npm test` produces zero `[DEP0190]` deprecation warnings on Node 24
- [ ] All existing `test/shell.test.js` assertions continue to pass

#### [#51 — Add --json output and structured errors to initCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/51)

**Labels:** `enhancement`, `module:cli-core`, `medium`, `Stellar Wave`

**Problem:** `initCommand` in `src/commands/init.js` only logs human text, forcing CI scripts to parse stdout strings instead of JSON.

**What to do:** Add `--json` option to `init` in `src/index.js` and `src/commands/init.js` emitting `{ running, network, rpcUrl, networkPassphrase, containerName }`.

**Acceptance criteria:**
- [ ] `sandbox init --json` prints valid JSON on both fresh start and already-running no-op
- [ ] `test/init.test.js` covers `--json` mode

#### [#52 — Add custom --rpc-url and --passphrase flags to initCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/52)

**Labels:** `enhancement`, `module:cli-core`, `medium`, `Stellar Wave`

**Problem:** `REMOTE_NETWORKS` in `src/commands/init.js` restricts remote initialization to `testnet` and `futurenet`, blocking private Horizon/Soroban RPC deployments.

**What to do:** Add optional `--rpc-url` and `--passphrase` options to `init` in `src/index.js` and `src/commands/init.js` (requiring both when targeting a custom RPC).

**Acceptance criteria:**
- [ ] `initCommand` accepts custom RPC + passphrase without Docker
- [ ] `test/init.test.js` rejects partial `--rpc-url` without `--passphrase`

#### [#53 — Add sandbox doctor command to check Docker, soroban CLI, and Rust](https://github.com/Mike008-Div/Soroban_sandbox/issues/53)

**Labels:** `enhancement`, `module:cli-core`, `medium`, `Stellar Wave`

**Problem:** New users often discover missing `docker` or `soroban` binaries only halfway through `init` or `deploy`.

**What to do:** Add a `doctor` subcommand in `src/index.js` and `src/commands/doctor.js` that checks `node`, `docker`, `soroban`/`stellar`, and `cargo` (`wasm32-unknown-unknown`) and supports `--json`.

**Acceptance criteria:**
- [ ] `node src/index.js doctor` prints per-tool status and actionable hints
- [ ] Unit tests mock `commandExists` to verify pass/fail output

### Effort: `high` (2)

#### [#54 — Support multiple named sandbox instances via --instance flag](https://github.com/Mike008-Div/Soroban_sandbox/issues/54)

**Labels:** `enhancement`, `module:cli-core`, `high`, `Stellar Wave`

**Problem:** All commands store state under a single `.sandbox/` folder and fixed container `soroban-sandbox-node`, preventing two isolated environments from running concurrently.

**What to do:** Namespace state under `.sandbox/<instance>/` in `src/lib/state.js` (defaulting to `default`), allocate per-instance container names (`soroban-sandbox-<instance>`), and thread `--instance` across `init`, `seed`, `deploy`, `run`, `status`, `logs`, and `reset`.

**Acceptance criteria:**
- [ ] Two instances (`--instance a --port 8000` and `--instance b --port 8001`) maintain separate state files and containers
- [ ] Default behavior without `--instance` remains backwards-compatible
- [ ] Unit tests verify isolated `.sandbox/` paths

#### [#55 — Support stellar CLI binary alongside legacy soroban binary name](https://github.com/Mike008-Div/Soroban_sandbox/issues/55)

**Labels:** `enhancement`, `module:cli-core`, `high`, `Stellar Wave`

**Problem:** `src/commands/deploy.js`, `src/commands/contracts.js`, and `src/lib/runScenario.js` hardcode the `soroban` executable name, requiring manual symlinks on machines with `stellar-cli` installed.

**What to do:** Add a `resolveSorobanCli()` helper in `src/lib/shell.js` that checks `soroban` and falls back to `stellar`, updating all CLI callers.

**Acceptance criteria:**
- [ ] Commands automatically use `stellar` when `soroban` is absent from `PATH`
- [ ] Unit tests cover `soroban`-first and `stellar`-fallback resolution

---

## Module 2 — Seeding, Deploy & State

### Effort: `trivial` (9)

#### [#56 — Support cross-platform fake soroban binary in deployCommand.test.js](https://github.com/Mike008-Div/Soroban_sandbox/issues/56) (Closed by PR #128)

**Labels:** `bug`, `module:seed-deploy`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `fakeSoroban` in `test/deployCommand.test.js` only writes a POSIX `#!/bin/sh` script named `soroban`, causing 2 unit tests to fail on Windows (`'soroban' is not recognized`).

**What to do:** Also write `soroban.cmd` in `fakeSoroban()` when running on `process.platform === "win32"` so `deployCommand.test.js` passes on Windows and POSIX.

**Acceptance criteria:**
- [ ] All 4 tests in `test/deployCommand.test.js` pass on Windows, macOS, and Linux
- [ ] `npm test` exits `0` locally on Windows

#### [#57 — Reject non-positive --retries values in seedCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/57)

**Labels:** `bug`, `module:seed-deploy`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `seedCommand` in `src/commands/seed.js` accepts `--retries` without validating non-numeric or negative values (`parseInt` falls through to `NaN`).

**What to do:** Validate `--retries` (`>= 0` integer) using a shared integer parser in `src/commands/seed.js` and report a clear error before calling Friendbot.

**Acceptance criteria:**
- [ ] Negative or non-numeric `--retries` fails cleanly with exit code `1`
- [ ] `test/seed.test.js` tests `--retries 0`, `--retries -1`, and `--retries abc`

#### [#58 — Validate account name uniqueness in seedCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/58)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `sandbox.config.json` can list duplicate account `name` entries, causing `seedCommand` in `src/commands/seed.js` to overwrite the first keypair silently after funding both.

**What to do:** Check for duplicate `accounts[].name` values before generating keypairs in `seedCommand` and fail with an actionable error.

**Acceptance criteria:**
- [ ] Duplicate names in config abort before any Friendbot calls
- [ ] `test/seed.test.js` verifies duplicate account rejection

#### [#59 — Add unit tests for contractsCommand list and not-found paths](https://github.com/Mike008-Div/Soroban_sandbox/issues/59)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `test/contracts.test.js` only tests `inspectOnChain`, leaving `contractsCommand` (listing empty/populated contracts, missing contract name, `--json`) untested.

**What to do:** Add tests in `test/contracts.test.js` covering empty `.sandbox/contracts.json`, listing multiple contracts, unknown contract name error, and `--json` mode.

**Acceptance criteria:**
- [ ] `test/contracts.test.js` covers `contractsCommand` list, lookup error, and `--json`
- [ ] `npm test` passes

#### [#60 — Check WASM magic header bytes in validateWasmPath](https://github.com/Mike008-Div/Soroban_sandbox/issues/60)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `validateWasmPath` in `src/commands/deploy.js` checks file existence and `.wasm` extension, but accepts empty or non-WASM text files renamed to `.wasm`.

**What to do:** Read the first 4 bytes of the file in `validateWasmPath` and verify the `\0asm` magic header (`0x00 0x61 0x73 0x6d`).

**Acceptance criteria:**
- [ ] Files lacking the `\0asm` header are rejected before `soroban contract deploy`
- [ ] `test/deploy.test.js` covers invalid-header `.wasm` files

#### [#61 — Normalize derived Friendbot URL when rpcUrl has trailing slash](https://github.com/Mike008-Div/Soroban_sandbox/issues/61)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `src/commands/seed.js` derives the Friendbot URL via `state.rpcUrl.replace(/\/soroban\/rpc$/, "/friendbot")`, which fails if `rpcUrl` has a trailing slash.

**What to do:** Strip trailing slashes before matching `/soroban/rpc` in `src/commands/seed.js` and extract a testable `buildFriendbotUrl(rpcUrl)` helper.

**Acceptance criteria:**
- [ ] `buildFriendbotUrl("http://localhost:8000/soroban/rpc/")` returns `http://localhost:8000/friendbot`
- [ ] `test/seed.test.js` covers trailing-slash and testnet URLs

#### [#62 — Validate contract alias name format in deployCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/62)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `deployCommand` in `src/commands/deploy.js` accepts whitespace or empty `--name` aliases, producing awkward keys in `.sandbox/contracts.json`.

**What to do:** Trim `--name` (or derived filename stem) and reject empty or whitespace-only contract aliases with exit code `1`.

**Acceptance criteria:**
- [ ] Empty `--name "   "` fails cleanly before deployment
- [ ] `test/deployCommand.test.js` verifies alias validation

#### [#63 — Support --quiet flag in contractsCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/63)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `contracts` in `src/index.js` exposes `--json` but lacks `-q, --quiet` consistency with `deploy` and `run`.

**What to do:** Add `-q, --quiet` option to `contracts` in `src/index.js` and `src/commands/contracts.js` to print only contract IDs/names concisely.

**Acceptance criteria:**
- [ ] `sandbox contracts -q` prints compact output
- [ ] `test/contracts.test.js` verifies quiet output

#### [#64 — Pass cwd option consistently through seedCommand and contractsCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/64)

**Labels:** `enhancement`, `module:seed-deploy`, `trivial`, `Stellar Wave`

**Problem:** `deployCommand` and `resetCommand` accept `options.cwd`, whereas `contractsCommand` reads `.sandbox/` from `process.cwd()` only.

**What to do:** Accept `options.cwd` in `contractsCommand` (`src/commands/contracts.js`) defaulting to `process.cwd()`.

**Acceptance criteria:**
- [ ] `contractsCommand(undefined, { cwd })` reads `.sandbox/contracts.json` from `cwd`
- [ ] `test/contracts.test.js` tests isolated temp dirs

### Effort: `medium` (4)

#### [#65 — Prevent accidental overwrite of deployed contract alias without --force](https://github.com/Mike008-Div/Soroban_sandbox/issues/65)

**Labels:** `enhancement`, `module:seed-deploy`, `medium`, `Stellar Wave`

**Problem:** Deploying twice with the same `--name` in `src/commands/deploy.js` silently overwrites `.sandbox/contracts.json`, losing the previous contract ID.

**What to do:** Check whether `name` already exists in `.sandbox/contracts.json` and require `--force` to overwrite, otherwise exit with code `1` and a clear hint.

**Acceptance criteria:**
- [ ] Redeploying same `--name` without `--force` preserves existing record and exits `1`
- [ ] Redeploying with `--force` updates `.sandbox/contracts.json`
- [ ] `test/deployCommand.test.js` covers both paths

#### [#66 — Support --merge flag in seedCommand to add accounts incrementally](https://github.com/Mike008-Div/Soroban_sandbox/issues/66)

**Labels:** `enhancement`, `module:seed-deploy`, `medium`, `Stellar Wave`

**Problem:** `seedCommand` in `src/commands/seed.js` overwrites `.sandbox/accounts.json` completely on each run, wiping previously seeded accounts.

**What to do:** Add `--merge` to `seed` so existing accounts in `.sandbox/accounts.json` are preserved and only newly named accounts are generated and funded.

**Acceptance criteria:**
- [ ] `sandbox seed --merge` keeps existing accounts and adds new ones
- [ ] Duplicate account names report clear status
- [ ] `test/seed.test.js` tests incremental seeding

#### [#67 — Add Friendbot support for Testnet and Futurenet in seedCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/67)

**Labels:** `enhancement`, `module:seed-deploy`, `medium`, `Stellar Wave`

**Problem:** In `src/commands/seed.js`, `state.rpcUrl.replace(/\/soroban\/rpc$/, "/friendbot")` produces an invalid URL when `state.network` is `testnet` (`https://soroban-testnet.stellar.org`) or `futurenet`.

**What to do:** Map `testnet` -> `https://friendbot.stellar.org` and `futurenet` -> `https://friendbot-futurenet.stellar.org` in `buildFriendbotUrl()` based on `state.network`.

**Acceptance criteria:**
- [ ] `seedCommand` derives valid Friendbot URLs for `standalone`, `testnet`, and `futurenet`
- [ ] `test/seed.test.js` asserts all 3 network URLs

#### [#68 — Add contract bytecode size and SHA-256 checksum to contracts.json](https://github.com/Mike008-Div/Soroban_sandbox/issues/68)

**Labels:** `enhancement`, `module:seed-deploy`, `medium`, `Stellar Wave`

**Problem:** `.sandbox/contracts.json` stores `{ contractId, wasmPath, deployedBy, deployedAt }` without recording the WASM hash or byte size used at deploy time.

**What to do:** Compute the WASM file's byte size and SHA-256 digest in `deployCommand` (`src/commands/deploy.js`) and store `wasmSize` and `wasmSha256` in `.sandbox/contracts.json`.

**Acceptance criteria:**
- [ ] `contracts.json` records `wasmSize` and `wasmSha256`
- [ ] `sandbox status` / `sandbox contracts` show metadata cleanly
- [ ] `test/deployCommand.test.js` asserts checksum presence

### Effort: `high` (2)

#### [#69 — Add sandbox fund command to top up or create accounts with custom XLM](https://github.com/Mike008-Div/Soroban_sandbox/issues/69)

**Labels:** `enhancement`, `module:seed-deploy`, `high`, `Stellar Wave`

**Problem:** Currently accounts can only be funded via `seedCommand` during initial config load; there is no command to fund a single existing or ad-hoc account.

**What to do:** Implement `sandbox fund <accountOrKey>` (`src/commands/fund.js`) supporting Friendbot funding for standalone/testnet/futurenet and optional `--from <seededAccount>` Horizon funding.

**Acceptance criteria:**
- [ ] `sandbox fund alice` or `sandbox fund G...` funds the account and updates `.sandbox/accounts.json` if new
- [ ] Unit tests mock Friendbot and Horizon transfer flows

#### [#70 — Add contract constructor argument support (-- ...) to sandbox deploy](https://github.com/Mike008-Div/Soroban_sandbox/issues/70)

**Labels:** `enhancement`, `module:seed-deploy`, `high`, `Stellar Wave`

**Problem:** Soroban contracts using `__constructor` (introduced in `soroban-sdk` 22+) require `--` constructor args during `soroban contract deploy`, which `deployCommand` does not currently forward.

**What to do:** Add `--constructor-args <json>` (or passthrough args) to `deployCommand` in `src/commands/deploy.js`, forwarding `-- <args>` to `soroban contract deploy`.

**Acceptance criteria:**
- [ ] Constructor args are forwarded after `--` to `soroban contract deploy`
- [ ] Unit tests verify CLI arg construction and redaction

---

## Module 3 — Schema & Scenarios

### Effort: `trivial` (9)

#### [#71 — Fix examples/scenario.example.json arguments to match SandboxToken](https://github.com/Mike008-Div/Soroban_sandbox/issues/71) (Closed by PR #129)

**Labels:** `bug`, `module:scenarios`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `examples/scenario.example.json` calls `transfer` with `{ "name": "to", "value": "bob" }` (missing `init` step, missing `from` arg, and passing bare string `"bob"` instead of `{ "account": "bob" }`), failing against `SandboxToken`.

**What to do:** Update `examples/scenario.example.json` to match `SandboxToken` (`init`, `transfer`, `balance`) or document it clearly as a schema snippet aligned with `examples/token.scenario.json`.

**Acceptance criteria:**
- [ ] `validateScenario` passes on `examples/scenario.example.json`
- [ ] All `{ "account": ... }` references match `examples/sandbox.config.json`

#### [#72 — Add unit tests for runCommand formatting and exit codes](https://github.com/Mike008-Div/Soroban_sandbox/issues/72)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/commands/run.js` has no direct unit tests verifying `[PASS]`/`[FAIL]` output, `--quiet`, `--json`, and `process.exitCode = 1` on failed steps or thrown errors.

**What to do:** Add `test/run.test.js` testing `runCommand` with mocked scenario outcomes (`passed > 0, failed === 0`, `failed > 0`, `--quiet`, and `--json`).

**Acceptance criteria:**
- [ ] `test/run.test.js` verifies exit code `1` on failed steps and valid JSON in `--json` mode
- [ ] `npm test` passes

#### [#73 — Support cwd option in runScenario for isolated testing](https://github.com/Mike008-Div/Soroban_sandbox/issues/73)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** `runScenario(scenarioPath)` in `src/lib/runScenario.js` reads `.sandbox/` using `readJson(..., cwd)` default `process.cwd()`, preventing isolated temp-dir tests of `runScenario`.

**What to do:** Accept an optional `{ cwd }` parameter in `runScenario(scenarioPath, options = {})` and forward `cwd` to all `readJson` calls.

**Acceptance criteria:**
- [ ] `runScenario(path, { cwd })` reads `.sandbox/` from `cwd`
- [ ] `test/runScenario.test.js` includes a full `runScenario` test using a temp directory

#### [#74 — Allow boolean and numeric 0 values in matchesExpectation](https://github.com/Mike008-Div/Soroban_sandbox/issues/74)

**Labels:** `bug`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** In `src/lib/runScenario.js`, `step.expect !== undefined` guards execution, but `matchesExpectation(actual, expect)` uses `String(expect)` after JSON unwrapping which needs explicit tests for `false` and `0`.

**What to do:** Ensure `matchesExpectation` handles boolean `false`, `0`, and negative numbers accurately and add edge-case assertions to `test/runScenario.test.js`.

**Acceptance criteria:**
- [ ] `matchesExpectation("false", false)` and `matchesExpectation("0", 0)` return `true`
- [ ] `matchesExpectation("1", 0)` returns `false`

#### [#75 — Format Ajv validation errors with step index and field path](https://github.com/Mike008-Div/Soroban_sandbox/issues/75)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** `validateScenario` in `src/lib/validate.js` prints `err.instancePath`, which can be empty for root-level missing fields like `steps`.

**What to do:** Improve `formatAjvErrors` in `src/lib/validate.js` to display `(root)` when `instancePath` is empty and include `err.params` context.

**Acceptance criteria:**
- [ ] Root-level schema errors render clearly without blank prefixes
- [ ] `test/validate.test.js` asserts formatted error messages

#### [#76 — Measure and return per-step durationMs in runScenario](https://github.com/Mike008-Div/Soroban_sandbox/issues/76)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** `runScenario` in `src/lib/runScenario.js` returns `{ label, contract, method, pass, actual, expect, error }` without timing data for slow invocations.

**What to do:** Record `durationMs` (`Date.now()` / `performance.now()`) per step in `runScenario` and display it in `runCommand` summary output.

**Acceptance criteria:**
- [ ] Each step result in `--json` includes numeric `durationMs`
- [ ] `test/runScenario.test.js` verifies `durationMs >= 0`

#### [#77 — Add --bail option to sandbox run to stop on first failed step](https://github.com/Mike008-Div/Soroban_sandbox/issues/77)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** `runScenario` executes all remaining steps even after an earlier state-mutating step fails.

**What to do:** Add `--bail` option to `run` (`src/index.js`, `src/commands/run.js`, `src/lib/runScenario.js`) to stop executing subsequent steps after the first failure.

**Acceptance criteria:**
- [ ] `sandbox run <file> --bail` aborts after the first failing step
- [ ] Unit test verifies remaining steps are skipped when `--bail` is set

#### [#78 — Allow optional description field in CONFIG_SCHEMA and SCENARIO_SCHEMA](https://github.com/Mike008-Div/Soroban_sandbox/issues/78)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** `CONFIG_SCHEMA` and `SCENARIO_SCHEMA` in `src/lib/schemas.js` set `additionalProperties: false`, rejecting helpful `description` metadata in scenario JSON files.

**What to do:** Add optional `description: { type: "string" }` at top level in `CONFIG_SCHEMA` and `SCENARIO_SCHEMA`.

**Acceptance criteria:**
- [ ] Configs and scenarios with top-level `description` pass `validateConfig` / `validateScenario`
- [ ] `test/validate.test.js` covers `description` field

#### [#79 — Report missing scenario file with clean error instead of ENOENT stack](https://github.com/Mike008-Div/Soroban_sandbox/issues/79)

**Labels:** `enhancement`, `module:scenarios`, `trivial`, `Stellar Wave`

**Problem:** `runScenario` calls `fs.readFile(scenarioPath)` without catching missing files cleanly in `runCommand`.

**What to do:** Throw a concise error naming the missing path in `runScenario` when `scenarioPath` does not exist and test in `test/runScenario.test.js`.

**Acceptance criteria:**
- [ ] Missing scenario file produces a single clean error line and exit code `1`
- [ ] Unit test covers missing file path

### Effort: `medium` (4)

#### [#80 — Support array and object values in scenario args and expect](https://github.com/Mike008-Div/Soroban_sandbox/issues/80)

**Labels:** `enhancement`, `module:scenarios`, `medium`, `Stellar Wave`

**Problem:** `SCENARIO_SCHEMA` in `src/lib/schemas.js` restricts `args[].value` and `expect` to `string | number | boolean | { account }`, blocking Soroban `Vec`, `Map`, or struct assertions.

**What to do:** Extend `SCENARIO_SCHEMA` and `matchesExpectation` in `src/lib/runScenario.js` to allow JSON arrays/objects (passing JSON-encoded CLI args and structural equality checks for `expect`).

**Acceptance criteria:**
- [ ] Array and object `expect` values match parsed JSON output regardless of key ordering/whitespace
- [ ] `test/validate.test.js` and `test/runScenario.test.js` cover structured args and expectations

#### [#81 — Support { contract: <alias> } argument resolution in scenario steps](https://github.com/Mike008-Div/Soroban_sandbox/issues/81)

**Labels:** `enhancement`, `module:scenarios`, `medium`, `Stellar Wave`

**Problem:** Scenarios often pass one deployed contract's `C...` address as an argument to another contract (e.g. token contract address to an AMM or escrow), which currently requires hardcoding `C...` IDs.

**What to do:** Extend `SCENARIO_SCHEMA`, `validateScenarioReferences`, and `runScenario` to resolve `{ "contract": "<name>" }` argument objects to the deployed `contractId` from `.sandbox/contracts.json`.

**Acceptance criteria:**
- [ ] `validateScenarioReferences` catches unknown `{ contract }` aliases during preflight
- [ ] `runScenario` substitutes the `C...` ID before invoking `soroban`
- [ ] Unit tests cover valid and missing contract arg references

#### [#82 — Add sandbox validate command for offline config and scenario linting](https://github.com/Mike008-Div/Soroban_sandbox/issues/82)

**Labels:** `enhancement`, `module:scenarios`, `medium`, `Stellar Wave`

**Problem:** Contributors cannot validate `sandbox.config.json` or `*.scenario.json` in CI without running `seed` or `run` against a live node.

**What to do:** Add `sandbox validate <file> [--type config|scenario]` (`src/commands/validate.js`) that runs `validateConfig` / `validateScenario` offline.

**Acceptance criteria:**
- [ ] `sandbox validate examples/token.scenario.json` exits `0` when valid and `1` on schema error
- [ ] Unit tests cover auto-detection and `--type` overrides

#### [#83 — Capture previous step return values into scenario variables](https://github.com/Mike008-Div/Soroban_sandbox/issues/83)

**Labels:** `enhancement`, `module:scenarios`, `medium`, `Stellar Wave`

**Problem:** Multi-step workflows (such as creating an escrow/order that returns an integer ID, then passing that ID to the next step) cannot capture dynamic return values.

**What to do:** Add optional `saveAs` on scenario steps in `SCENARIO_SCHEMA` and resolve `${vars.<name>}` placeholders in subsequent steps inside `src/lib/runScenario.js`.

**Acceptance criteria:**
- [ ] Captured return values substitute cleanly into later step arguments
- [ ] Missing variable names fail preflight or step execution clearly
- [ ] Unit tests verify `saveAs` variable chaining

### Effort: `high` (2)

#### [#84 — Support expecting contract errors and panic substrings in scenario steps](https://github.com/Mike008-Div/Soroban_sandbox/issues/84)

**Labels:** `enhancement`, `module:scenarios`, `high`, `Stellar Wave`

**Problem:** `runScenario` treats any non-zero exit from `soroban contract invoke` as a failed step, preventing negative/failure-path tests (such as unauthorized transfer or insufficient balance) in JSON scenarios.

**What to do:** Add `expectError: string | true` to `SCENARIO_SCHEMA` and `src/lib/runScenario.js` so steps that fail with matching stderr/error text pass.

**Acceptance criteria:**
- [ ] Steps with `expectError` fail if the invocation unexpectedly succeeds, and pass when error output matches
- [ ] Update `examples/token.scenario.json` or add a negative-case example
- [ ] Unit tests cover `expectError` pass and fail cases

#### [#85 — Add a TypeScript/JSDoc type definitions file for configs and scenarios](https://github.com/Mike008-Div/Soroban_sandbox/issues/85)

**Labels:** `enhancement`, `module:scenarios`, `high`, `Stellar Wave`

**Problem:** JS projects and IDE users writing `sandbox.config.json` or calling `runScenario` programmatically lack `index.d.ts` definitions for `State`, `AccountRecord`, `ContractRecord`, and `ScenarioOutcome`.

**What to do:** Add `src/types.d.ts` and `"types": "./src/types.d.ts"` in `package.json` plus a CI `tsc --noEmit` check against exported helpers.

**Acceptance criteria:**
- [ ] `src/types.d.ts` accurately reflects `getStatus`, `runScenario`, and `validateScenario`
- [ ] Type-check runs cleanly in CI

---

## Module 4 — Express API & Dashboard

### Effort: `trivial` (9)

#### [#86 — Add dark/light theme toggle to the React dashboard](https://github.com/Mike008-Div/Soroban_sandbox/issues/86) (Closed by PR #131)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `web/src/index.css` only provides a dark theme palette, with no way for users to switch to a light theme.

**What to do:** Add CSS custom properties for light and dark themes in `web/src/index.css` and a persistent theme toggle button in `web/src/App.jsx`.

**Acceptance criteria:**
- [ ] Header includes an accessible light/dark toggle button
- [ ] Contrast and focus rings remain legible in both themes
- [ ] `npm run dashboard:build` succeeds

#### [#87 — Add copy-to-clipboard button for public keys and contract IDs](https://github.com/Mike008-Div/Soroban_sandbox/issues/87)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `AccountsPanel.jsx` and `ContractsPanel.jsx` display long 56-character `G...` and `C...` strings without a quick copy button.

**What to do:** Add a small Copy button with `"Copied!"` feedback next to each key in `web/src/components/AccountsPanel.jsx` and `web/src/components/ContractsPanel.jsx`.

**Acceptance criteria:**
- [ ] Clicking Copy copies the full `G...`/`C...` ID via `navigator.clipboard.writeText`
- [ ] Button has descriptive `aria-label`

#### [#88 — Trim scenarioPath input and disable Run button when blank](https://github.com/Mike008-Div/Soroban_sandbox/issues/88)

**Labels:** `bug`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** In `web/src/components/ScenarioRunner.jsx`, submitting whitespace-only text in the scenario input sends `POST /api/run` and triggers a 500 server error.

**What to do:** Trim `scenarioPath` in `ScenarioRunner.jsx`, disable the Run button when empty, and reject blank strings with HTTP 400 in `src/server.js`.

**Acceptance criteria:**
- [ ] Blank `scenarioPath` cannot be submitted from UI and returns `400` from `/api/run`
- [ ] `npm run dashboard:build` passes

#### [#89 — Add manual Refresh button and last-updated timestamp in App.jsx](https://github.com/Mike008-Div/Soroban_sandbox/issues/89)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** `web/src/App.jsx` polls every 4 seconds automatically, but users have no manual Refresh trigger or indication of when data was last fetched.

**What to do:** Display last-synced timestamp in `StatusHeader.jsx` (or `App.jsx`) and add a manual Refresh button calling `refresh(true)`.

**Acceptance criteria:**
- [ ] Clicking Refresh fetches `/api/status`, `/api/accounts`, and `/api/contracts` immediately
- [ ] Timestamp updates on each successful poll

#### [#90 — Return HTTP 400 with validation errors when scenarioPath is unsafe](https://github.com/Mike008-Div/Soroban_sandbox/issues/90)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** `POST /api/run` in `src/server.js` passes arbitrary user paths directly to `runScenario(scenarioPath)` without checking path traversal outside the workspace.

**What to do:** Resolve `scenarioPath` relative to `process.cwd()` in `src/server.js` and reject paths escaping the project root with HTTP `400`.

**Acceptance criteria:**
- [ ] `POST /api/run` with `../outside.json` returns HTTP `400`
- [ ] Valid workspace relative paths such as `examples/token.scenario.json` continue to work

#### [#91 — Show step pass/fail counts summary badge in ScenarioRunner](https://github.com/Mike008-Div/Soroban_sandbox/issues/91)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** `ScenarioRunner.jsx` renders step rows and summary text, but does not visually highlight passed vs failed counts in a clear summary badge.

**What to do:** Add styled pass/fail summary pills in `web/src/components/ScenarioRunner.jsx` and `web/src/index.css`.

**Acceptance criteria:**
- [ ] Summary shows `X passed` and `Y failed` badges after a run
- [ ] All badges remain keyboard-accessible and high contrast

#### [#92 — Display contract deployment timestamp and deployer in ContractsPanel](https://github.com/Mike008-Div/Soroban_sandbox/issues/92)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** `ContractsPanel.jsx` currently renders only contract alias and `contractId`, hiding `deployedBy` and `deployedAt` already stored in `.sandbox/contracts.json`.

**What to do:** Render `deployedBy` and formatted `deployedAt` in `web/src/components/ContractsPanel.jsx`.

**Acceptance criteria:**
- [ ] Each contract row displays alias, `C...` ID, deployer alias, and timestamp
- [ ] `npm run dashboard:build` succeeds

#### [#93 — Expose configured UI port via SANDBOX_UI_PORT env fallback](https://github.com/Mike008-Div/Soroban_sandbox/issues/93)

**Labels:** `enhancement`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** `uiCommand` in `src/commands/ui.js` defaults to `4545` unless `--port` is passed, with no environment variable override.

**What to do:** Check `process.env.SANDBOX_UI_PORT` before falling back to `4545` in `src/commands/ui.js` and document it in `docs/configuration.md`.

**Acceptance criteria:**
- [ ] `SANDBOX_UI_PORT=4600 node src/index.js ui` binds port `4600` when `--port` is omitted
- [ ] Explicit `--port` overrides `SANDBOX_UI_PORT`

#### [#94 — Validate --port is a valid TCP port in uiCommand](https://github.com/Mike008-Div/Soroban_sandbox/issues/94)

**Labels:** `bug`, `module:dashboard`, `trivial`, `Stellar Wave`

**Problem:** `uiCommand` in `src/commands/ui.js` passes `options.port` straight to `app.listen(port)` without validating `1..65535`.

**What to do:** Validate `port` as an integer in `1..65535` in `src/commands/ui.js` before starting Express.

**Acceptance criteria:**
- [ ] Invalid port (`0`, `70000`, `abc`) logs a clear error and sets `process.exitCode = 1`
- [ ] Unit test covers port validation

### Effort: `medium` (4)

#### [#95 — Add unit tests for Express API routes in src/server.js](https://github.com/Mike008-Div/Soroban_sandbox/issues/95)

**Labels:** `enhancement`, `module:dashboard`, `medium`, `Stellar Wave`

**Problem:** `src/server.js` (`/api/status`, `/api/accounts`, `/api/contracts`, `/api/run`, and secret stripping) has zero unit tests.

**What to do:** Add `test/server.test.js` spinning up `createServer({ cwd })` on an ephemeral port (`0`), verifying secret redaction on `/api/accounts`, 400 on missing `scenarioPath`, and fallback 404 when `web/dist` is absent.

**Acceptance criteria:**
- [ ] `createServer` accepts optional `{ cwd }` for isolated tests
- [ ] `test/server.test.js` covers all 4 API routes and secret stripping
- [ ] `npm test` passes

#### [#96 — Add GET /api/scenarios discovery route and dropdown picker in ScenarioRunner](https://github.com/Mike008-Div/Soroban_sandbox/issues/96)

**Labels:** `enhancement`, `module:dashboard`, `medium`, `Stellar Wave`

**Problem:** `ScenarioRunner.jsx` requires users to type scenario file paths manually.

**What to do:** Add `GET /api/scenarios` in `src/server.js` scanning the workspace (excluding `node_modules`/`.git`) for `*.scenario.json` files and populate a `<select>` / datalist picker in `ScenarioRunner.jsx`.

**Acceptance criteria:**
- [ ] `GET /api/scenarios` returns discovered relative scenario paths
- [ ] `ScenarioRunner.jsx` lets users pick from discovered scenarios or type a custom path
- [ ] Unit test covers `/api/scenarios`

#### [#97 — Fetch and display live XLM balances in AccountsPanel](https://github.com/Mike008-Div/Soroban_sandbox/issues/97)

**Labels:** `enhancement`, `module:dashboard`, `medium`, `Stellar Wave`

**Problem:** `AccountsPanel.jsx` lists seeded account names and `publicKey`s, but does not show live balances from the running node.

**What to do:** Query Horizon/RPC `getAccount` on the server via `GET /api/accounts?balances=1` (or `/api/accounts` enrichment) and display XLM balances in `web/src/components/AccountsPanel.jsx`.

**Acceptance criteria:**
- [ ] `AccountsPanel` shows current balance alongside `startingBalance` when node is running
- [ ] Gracefully handles unreachable RPC without crashing UI

#### [#98 — Add Vitest component tests for web/ dashboard components](https://github.com/Mike008-Div/Soroban_sandbox/issues/98)

**Labels:** `enhancement`, `module:dashboard`, `medium`, `Stellar Wave`

**Problem:** `web/` has no automated component tests for `App.jsx`, `StatusHeader.jsx`, `AccountsPanel.jsx`, `ContractsPanel.jsx`, or `ScenarioRunner.jsx`.

**What to do:** Add lightweight component tests in `web/` and run them in CI's `dashboard` job.

**Acceptance criteria:**
- [ ] Tests cover loading, error/retry, empty, and populated states
- [ ] `dashboard` CI job executes web tests before `npm run dashboard:build`

### Effort: `high` (2)

#### [#99 — Stream live step-by-step scenario execution over Server-Sent Events (SSE)](https://github.com/Mike008-Div/Soroban_sandbox/issues/99)

**Labels:** `enhancement`, `module:dashboard`, `high`, `Stellar Wave`

**Problem:** `POST /api/run` in `src/server.js` blocks until all steps finish before returning `{ results }`, leaving `ScenarioRunner.jsx` without live progress on multi-step scenarios.

**What to do:** Add `onStep` callback support to `runScenario` (`src/lib/runScenario.js`), stream step events via SSE (`GET /api/run/stream` or `POST`), and update `ScenarioRunner.jsx` incrementally.

**Acceptance criteria:**
- [ ] Each scenario step renders in `ScenarioRunner` as soon as it completes
- [ ] Final summary still reports total `passed` and `failed`
- [ ] Existing `POST /api/run` JSON endpoint remains backwards-compatible

#### [#100 — Add WASM contract deployment form and POST /api/deploy route](https://github.com/Mike008-Div/Soroban_sandbox/issues/100)

**Labels:** `enhancement`, `module:dashboard`, `high`, `Stellar Wave`

**Problem:** Users can view deployed contracts in `ContractsPanel.jsx` but must drop back to the CLI to deploy a `.wasm` file.

**What to do:** Add `POST /api/deploy` in `src/server.js` wrapping `deployCommand` / shared deploy helper and add a deploy form in `web/src/components/ContractsPanel.jsx`.

**Acceptance criteria:**
- [ ] Dashboard allows selecting a `.wasm` path (or upload), signer alias, and contract name
- [ ] `ContractsPanel` refreshes automatically after deploy
- [ ] Server tests cover invalid `.wasm` rejection

---

## Module 5 — Contracts, Integration & DX

### Effort: `trivial` (9)

#### [#101 — Remove contradictory auth/Address paragraph in examples/contracts/token/README.md](https://github.com/Mike008-Div/Soroban_sandbox/issues/101) (Closed by PR #130)

**Labels:** `bug`, `module:contracts-dx`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `examples/contracts/token/README.md` states in line 3 that `SandboxToken` uses Stellar `Address` and requires authorization, then in line 9 claims there is 'no authorization ... or Stellar Address handling'.

**What to do:** Remove the outdated line 9 paragraph in `examples/contracts/token/README.md` so the doc accurately matches `examples/contracts/token/src/lib.rs`.

**Acceptance criteria:**
- [ ] `examples/contracts/token/README.md` has no self-contradictory statements
- [ ] `npm run docs:check` passes

#### [#102 — Add Rust tests for SandboxToken double-init and negative amount panics](https://github.com/Mike008-Div/Soroban_sandbox/issues/102)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `examples/contracts/token/src/lib.rs` only tests valid transfer and insufficient balance, leaving `init` duplicate-initialization and negative-amount panics untested.

**What to do:** Add `#[should_panic]` unit tests in `examples/contracts/token/src/lib.rs` for double `init` and `init(..., -1)` / `transfer(..., 0)`.

**Acceptance criteria:**
- [ ] `SandboxToken` tests cover double-init, negative initial amount, and non-positive transfer amount
- [ ] `npm run contract:test` passes

#### [#103 — Add rustfmt.toml for consistent Rust formatting across examples](https://github.com/Mike008-Div/Soroban_sandbox/issues/103)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** `examples/contracts/token` relies on default `rustfmt` settings without an explicit `rustfmt.toml`.

**What to do:** Add `examples/contracts/token/rustfmt.toml` (`edition = "2021"`) and verify `npm run contract:fmt` passes.

**Acceptance criteria:**
- [ ] `examples/contracts/token/rustfmt.toml` exists
- [ ] `npm run contract:fmt` exits `0`

#### [#104 — Add sandbox_token.wasm size check to CI contract job](https://github.com/Mike008-Div/Soroban_sandbox/issues/104)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** The `contract` job in `.github/workflows/ci.yml` builds `sandbox_token.wasm` without reporting or checking compiled WASM size.

**What to do:** Print compiled WASM byte size in CI (`ls -lh` / `wc -c`) and fail if it exceeds a generous regression ceiling (e.g. 64 KB).

**Acceptance criteria:**
- [ ] CI logs `sandbox_token.wasm` byte size on every PR
- [ ] Contract job remains green

#### [#105 — Add CONTRIBUTING section documenting how to add a new example contract](https://github.com/Mike008-Div/Soroban_sandbox/issues/105)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** Contributors have `examples/contracts/token` as a template, but `docs/modules/contracts-dx.md` does not outline the checklist for adding a second example contract.

**What to do:** Document the steps (Cargo manifest, Rust tests, `.scenario.json` fixture, README) in `docs/modules/contracts-dx.md`.

**Acceptance criteria:**
- [ ] `docs/modules/contracts-dx.md` includes an 'Adding an example contract' section
- [ ] `npm run docs:check` passes

#### [#106 — Add cross-platform path normalization in integration/lifecycle.js](https://github.com/Mike008-Div/Soroban_sandbox/issues/106)

**Labels:** `bug`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** `integration/lifecycle.js` should be verified for Windows/POSIX temp path and `node src/index.js` invocation consistency.

**What to do:** Review `integration/lifecycle.js` path joins and add clear error context if Docker or `soroban` is missing before running step 1.

**Acceptance criteria:**
- [ ] `integration/lifecycle.js` emits an actionable prerequisite error if `docker` or `soroban` is absent
- [ ] `npm run lint` passes

#### [#107 — Add scripts/lint.mjs unit check for markdown trailing conflict markers](https://github.com/Mike008-Div/Soroban_sandbox/issues/107)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** `scripts/lint.mjs` validates JS syntax and JSON parsing, and should also enforce consistent formatting on `.github/workflows/*.yml`.

**What to do:** Add YAML basic key/indentation sanity checks or ESLint integration to `scripts/lint.mjs`.

**Acceptance criteria:**
- [ ] `npm run lint` checks workflow YAML files without external dependencies
- [ ] CI `lint` job passes

#### [#108 — Add clean-slate reset verification to integration/lifecycle.js](https://github.com/Mike008-Div/Soroban_sandbox/issues/108)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** `integration/lifecycle.js` runs `reset` at the end of the lifecycle, and should explicitly assert `.sandbox/` no longer exists afterward.

**What to do:** Assert `fs.existsSync(path.join(workdir, ".sandbox")) === false` after the final `reset` step in `integration/lifecycle.js`.

**Acceptance criteria:**
- [ ] `integration/lifecycle.js` verifies `.sandbox/` removal after `reset`
- [ ] CI integration test passes

#### [#109 — Update deprecated env.register_contract in SandboxToken tests](https://github.com/Mike008-Div/Soroban_sandbox/issues/109)

**Labels:** `enhancement`, `module:contracts-dx`, `trivial`, `Stellar Wave`

**Problem:** `examples/contracts/token/src/lib.rs` calls `env.register_contract(None, super::SandboxToken)`, which emits deprecation warnings in `soroban-sdk 22.0.0`.

**What to do:** Replace `env.register_contract(None, super::SandboxToken)` with `env.register(super::SandboxToken, ())` in `examples/contracts/token/src/lib.rs` and enable `-D warnings` in CI clippy.

**Acceptance criteria:**
- [ ] Zero deprecation warnings from `cargo clippy`
- [ ] `npm run contract:test` passes

### Effort: `medium` (4)

#### [#110 — Add Windows MSVC link.exe diagnostic in scripts/setup.mjs and contract scripts](https://github.com/Mike008-Div/Soroban_sandbox/issues/110)

**Labels:** `enhancement`, `module:contracts-dx`, `medium`, `Stellar Wave`

**Problem:** On Windows without Visual Studio Build Tools C++ workload, `cargo test` fails inside `proc-macro2` build scripts with `linker 'link.exe' not found`.

**What to do:** Detect missing `link.exe` on `win32` in `scripts/setup.mjs` (and `doctor`) and print clear Visual Studio Build Tools installation instructions.

**Acceptance criteria:**
- [ ] `scripts/setup.mjs` warns specifically about C++ Build Tools when `link.exe` is missing on Windows
- [ ] Non-Windows platforms are unaffected

#### [#111 — Add ESLint and Prettier configuration for src/, test/, and web/](https://github.com/Mike008-Div/Soroban_sandbox/issues/111)

**Labels:** `enhancement`, `module:contracts-dx`, `medium`, `Stellar Wave`

**Problem:** The repository currently only checks syntax with `node --check` (`scripts/lint.mjs`) without style or unused-variable linting.

**What to do:** Add ESLint + Prettier config at root, `npm run format:check`, and run ESLint in CI's `lint` job.

**Acceptance criteria:**
- [ ] `npm run lint` runs ESLint across `src/`, `test/`, `integration/`, and `web/src/`
- [ ] All existing files pass without errors

#### [#112 — Add a second example Soroban contract (Counter or Escrow) with scenario](https://github.com/Mike008-Div/Soroban_sandbox/issues/112)

**Labels:** `enhancement`, `module:contracts-dx`, `medium`, `Stellar Wave`

**Problem:** `examples/contracts/` currently contains only `token`, limiting scenario examples to a single contract.

**What to do:** Add `examples/contracts/counter/` with Rust tests and `examples/counter.scenario.json`, and verify it in CI.

**Acceptance criteria:**
- [ ] `examples/contracts/counter` compiles to WASM and passes `cargo test`
- [ ] `examples/counter.scenario.json` passes `validateScenario`

#### [#113 — Speed up CI integration job by installing prebuilt stellar-cli binary](https://github.com/Mike008-Div/Soroban_sandbox/issues/113) (Closed by PR #132)

**Labels:** `enhancement`, `module:contracts-dx`, `medium`, `Stellar Wave`

**Problem:** `.github/workflows/ci.yml` compiles `stellar-cli` from source with `cargo install --locked stellar-cli` on every PR, taking ~10 minutes.

**What to do:** Download the official prebuilt `stellar-cli` Linux tarball from GitHub Releases (with checksum verification) in `.github/workflows/ci.yml`.

**Acceptance criteria:**
- [ ] CI `integration` job completes significantly faster
- [ ] `npm run test:integration` passes green on PRs

### Effort: `high` (2)

#### [#114 — Add npm package publish workflow with provenance and smoke test](https://github.com/Mike008-Div/Soroban_sandbox/issues/114)

**Labels:** `enhancement`, `module:contracts-dx`, `high`, `Stellar Wave`

**Problem:** `package.json` defines `"bin": { "sandbox": "./src/index.js" }`, but there is no release workflow to pack, smoke-test, and publish `soroban-sandbox` to npm.

**What to do:** Add `.github/workflows/release.yml` triggered on `v*.*.*` tags that runs tests, verifies `npm pack`, tests global install (`sandbox --version`), and publishes with `--provenance`.

**Acceptance criteria:**
- [ ] Tagging `v*` triggers release verification and GitHub Release creation
- [ ] Manual `workflow_dispatch` dry-run validates tarball contents

#### [#115 — Add SEP-41 compliant example token contract and multi-contract scenario](https://github.com/Mike008-Div/Soroban_sandbox/issues/115)

**Labels:** `enhancement`, `module:contracts-dx`, `high`, `Stellar Wave`

**Problem:** `SandboxToken` implements only `init`, `transfer`, and `balance` without SEP-41 metadata, `allowance`, or `transfer_from`.

**What to do:** Add a SEP-41 example contract under `examples/contracts/sep41-token/` with `approve`/`transfer_from` Rust tests and a matching scenario JSON fixture.

**Acceptance criteria:**
- [ ] Contract implements SEP-41 methods and passes `cargo test`
- [ ] Scenario exercises `approve` and `transfer_from` end to end
