# ConfigWard

**Build smarter. Configure safer.**

[![Tests](https://github.com/rossell93d-star/configward/actions/workflows/tests.yml/badge.svg)](https://github.com/rossell93d-star/configward/actions/workflows/tests.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Python 3.11+](https://img.shields.io/badge/python-3.11%2B-blue.svg)](pyproject.toml)

ConfigWard is an experimental, local-first configuration linter for AI coding agents. Inspect agent instructions, skill headers and selected MCP configurations before sharing or committing them. No API keys, runtime dependencies or network calls.

## Install

Requires Python 3.11 or newer. Install from GitHub (Git is required):

~~~sh
python -m pip install git+https://github.com/rossell93d-star/configward.git
configward --version
configward .
~~~

Or clone the repository and install locally with `python -m pip install .`. PyPI publication is not yet available. No installation is needed to run `python configward.py .` from a checkout.

## Quick start

~~~sh
configward /path/to/project --json
configward . --strict
~~~

Example output from a synthetic project with an empty instruction file:

~~~text
ERROR EMPTY AGENTS.md:0: Configuration is empty.
1 file(s) checked; 1 finding(s).
~~~

## Supported checks (v0.1.0)

| Files | Checks |
| --- | --- |
| AGENTS.md, CLAUDE.md, GEMINI.md | Empty files, selected possible credentials |
| SKILL.md | Basic front matter and required fields |
| .mcp.json, mcp.json, mcp_config.json, claude_desktop_config.json | JSON syntax and common MCP server mapping shapes |
| .codex/config.toml | TOML syntax and selected MCP settings |

Findings include relative paths, rule IDs and severity. JSON is suitable for CI integrations. Exit code 0 means no errors; 1 means errors (or warnings in strict mode). Invalid directory arguments return 2. A clean run is not proof of security or compatibility.

## Design principles

- Local-first and read-only; never launches configured MCP servers.
- Conservative checks; never prints matched credential values.
- Bounded reads, ignored common dependency directories and no symlink traversal.
- Simple implementation with reproducible tests.

## Limitations

This alpha is not a full security scanner, YAML parser or complete client-specific schema validator. Credential heuristics can miss secrets or flag synthetic examples. Files outside supported names are not scanned. Review all findings manually. Use only on trusted local directories.

## Development and roadmap

Run `python -m unittest -v` to test the tool. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before opening issues or pull requests.

- Versioned per-client schemas and richer skill validation.
- Cross-client compatibility reports and safe migration suggestions.
- SARIF output and additional synthetic fixtures.

## License

MIT. A [RossellForge](https://github.com/rossell93d-star) project.
