# traceloom-test-fixtures

Playwright test fixtures for TraceLoom UAT and integration testing.

## Branches

| Branch | Purpose | Package Manager |
|--------|---------|----------------|
| `main` | Standard npm repo — baseline + env var injection tests | npm |
| `monorepo` | npm workspaces monorepo — tests live in `packages/e2e/` | npm |

## Tests

### `main` branch

- **homepage.spec.ts** — navigates to `BASE_URL` (or playwright.dev default), verifies page loads
- **envcheck.spec.ts** — logs all configured env vars, verifies `BASE_URL` is reachable if set

### Env Vars

| Variable | Purpose | Required |
|----------|---------|----------|
| `BASE_URL` | Base URL for navigation tests | No (defaults to https://playwright.dev) |
| `APP_ENV` | Environment name, logged in test output | No |
| `API_KEY` | Sensitive key, presence checked but value redacted | No |

## Running Locally

```bash
npm install
npx playwright install chromium
npm test
```
