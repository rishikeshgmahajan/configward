# Security policy

ConfigWard is experimental and currently supports the latest published version on a best-effort basis. It is not a comprehensive vulnerability scanner or security guarantee.

## Reporting a vulnerability

Use the repository's private vulnerability reporting feature if available, or contact the maintainer privately through a method listed on the GitHub profile. If no private channel is available, open a public issue requesting a private channel without disclosing vulnerability details. Do not publish real credentials, private configuration, exploit details or personal data in public issues.

## Scope and usage

Run only on trusted local directories. The tool does not launch MCP servers or intentionally modify files. Credential detection is heuristic and may produce false positives and false negatives. Rotate a real exposed credential using its provider's official process. Review findings manually before taking action.
