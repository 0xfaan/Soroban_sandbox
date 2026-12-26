# Installation & Prerequisites

## System Requirements

| Dependency | Version / Target | Used By |
|---|---|---|
| Node.js | `>= 18` (CI tests Node 20 & 22) | CLI (`src/index.js`), Express server, unit tests |
| Docker | Engine + CLI (`docker`) | `sandbox init` (standalone), `sandbox logs`, `sandbox reset`, `npm run test:integration` |
| Stellar / Soroban CLI | `soroban` on `PATH` | `sandbox deploy`, `sandbox run`, `sandbox contracts` |
| Rust + Cargo | Stable + `wasm32-unknown-unknown` | `examples/contracts/token` (`npm run contract:test`, `npm run contract:build`) |

> Note: The CLI currently invokes the `soroban` binary name. If you install `stellar-cli` (which installs `stellar`), create a symlink or alias named `soroban` on your `PATH` (for example, `sudo ln -s "$(command -v stellar)" /usr/local/bin/soroban` on Linux/macOS).

## One-Command Setup

```bash
git clone https://github.com/Mike008-Div/Soroban_sandbox.git
cd Soroban_sandbox
npm run setup
```

`scripts/setup.mjs` installs dependencies for both the root CLI (`npm ci`) and the React dashboard (`web/`), then prints whether `docker`, `cargo`, and `soroban` are detected.

## Dev Container

Open the repository in VS Code Dev Containers or GitHub Codespaces using [`.devcontainer/devcontainer.json`](../.devcontainer/devcontainer.json). It provisions Node 20, Rust with `wasm32-unknown-unknown`, Docker-outside-of-Docker, and runs `npm run setup` automatically.

## Windows Notes

When running `npm run contract:test` or `npm run contract:build` on Windows, Cargo builds host proc-macro crates using the MSVC toolchain (`x86_64-pc-windows-msvc`), which requires `link.exe`. Install **Visual Studio Build Tools** with the **Desktop development with C++** workload if Cargo fails with `linker 'link.exe' not found`.

## Global CLI Link (Optional)

`package.json` defines `"bin": { "sandbox": "./src/index.js" }`. To invoke `sandbox` directly instead of `node src/index.js`:

```bash
npm link
sandbox --help
```
