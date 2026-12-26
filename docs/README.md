# Soroban Sandbox Documentation

Welcome to the documentation for **Soroban Sandbox**.

## Getting Started

- [Installation & Prerequisites](install.md) — Node.js, Docker, Stellar CLI (`soroban`), Rust `wasm32-unknown-unknown`, Windows C++ Build Tools, and Dev Container setup
- [Configuration Reference](configuration.md) — CLI flags, `sandbox.config.json`, scenario JSON schemas, and `.sandbox/` state files
- [Architecture](architecture.md) — System flow, module graph, and state contracts
- [Troubleshooting](troubleshooting.md) — Common errors across Docker, Friendbot, WASM builds, scenario preflight, and Windows

## Modules

- [Module 1: CLI Core & Lifecycle (`module:cli-core`)](modules/cli-core.md)
- [Module 2: Seeding, Deploy & State (`module:seed-deploy`)](modules/seed-deploy.md)
- [Module 3: Schema & Scenarios (`module:scenarios`)](modules/scenarios.md)
- [Module 4: Express API & Dashboard (`module:dashboard`)](modules/dashboard.md)
- [Module 5: Contracts, Integration & DX (`module:contracts-dx`)](modules/contracts-dx.md)

## Project Links

- [Main README](../README.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [Scoped Issues Backlog](../ISSUES.md)
- [Security Policy](../SECURITY.md)
