# Security Policy

## Reporting a Vulnerability

Please report security vulnerabilities privately through [GitHub Private Vulnerability Reporting](https://github.com/Mike008-Div/Soroban_sandbox/security/advisories/new) rather than opening a public issue.

You can expect an acknowledgement within **5 business days** and a remediation plan once the issue is reproduced.

## Scope & Key Handling

- `.sandbox/accounts.json` stores generated Stellar secret keys (`S...`) for test accounts. **Never commit `.sandbox/`**; `sandbox init` and `sandbox seed` check `.gitignore` via `src/lib/gitignore.js` and warn if `.sandbox` is missing.
- `src/lib/shell.js` (`redactArgs`, `redactText`) masks secret keys in CLI error messages, and `src/commands/status.js` / `src/server.js` strip `secret` before printing status or serving `/api/accounts`.
- Example contracts under `examples/contracts/` are educational test fixtures and are **unaudited** — do not deploy them to Stellar Mainnet with real value.

## Supply-Chain Safety for Contributors

- Every pull request runs [malware-guard.yml](.github/workflows/malware-guard.yml) and [security.yml](.github/workflows/security.yml).
- PRs that add `.vscode/tasks.json`, VS Code auto-run settings, npm lifecycle hooks (`preinstall`, `install`, `postinstall`, `prepare`), disguised font/binary payloads, external symlinks, or code hidden behind long whitespace padding fail CI immediately and are closed.
- Keep PRs strictly scoped to the files required by the claimed issue.
- Protect your local machine by setting `"task.allowAutomaticTasks": "off"` in VS Code/Cursor user settings and reviewing `package.json` scripts before running `npm install`.
