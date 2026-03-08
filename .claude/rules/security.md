---
paths:
  - "src/**"
---

# Security Rules

## Secrets

- Never hardcode API keys, tokens, passwords, or secrets in source code.
- Use environment variables for all configuration.
- Never commit `.env` files — they must be in `.gitignore`.
- Never log secrets, even at debug level.

## Input Validation

- Validate all user input at system boundaries.
- Sanitize HTML output to prevent XSS.
- Use parameterized queries to prevent SQL injection.
- Validate file paths to prevent directory traversal.

## Dependencies

- Check for known vulnerabilities before adding new dependencies.
- Prefer well-maintained packages with active security response.
- Pin dependency versions in production.

## Authentication & Authorization

- Never store passwords in plain text.
- Use established auth libraries — don't roll your own crypto.
- Check authorization on every protected endpoint, not just the UI.

## Data

- Minimize data collection. Don't store what you don't need.
- Encrypt sensitive data at rest and in transit.
- Log access to sensitive data for audit purposes.
