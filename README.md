# ConfigWard

**Build smarter. Configure safer.**

ConfigWard is an experimental, local-first configuration linter for AI coding agents. It helps developers inspect agent instructions, skill headers and selected MCP configurations before sharing or committing them. No API keys, runtime dependencies or network calls.

## Quick start

Requires Python 3.11 or newer. From the repository directory:

~~~sh
python configward.py .
python configward.py /path/to/project --json
python configward.py . --strict
python -m unittest -v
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

This alpha is not a full security scanner, YAML parser or complete client-specific schema validator. Credential heuristics can miss secrets or flag synthetic examples. Files outside the supported names are not scanned. Review all findings manually. Use only on trusted local directories.

## Roadmap

- Versioned per-client schemas and richer skill validation.
- Cross-client compatibility reports and safe migration suggestions.
- SARIF output and additional synthetic fixtures.

Contributions are welcome via issues and pull requests. Please never include real secrets or private configuration in an issue.

## License

MIT. A RossellForge project.
