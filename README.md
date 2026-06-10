# Playwright Test Project

This is a Playwright end-to-end testing project for the AgentMCP workspace.

## Setup

Dependencies are already installed. If you need to reinstall:

```bash
npm install
npx playwright install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (see browser):
```bash
npx playwright test --headed
```

Run a specific test file:
```bash
npx playwright test tests/google-search.spec.ts
```

Run tests in debug mode:
```bash
npx playwright test --debug
```

## Project Structure

- `tests/` - Test files (*.spec.ts)
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts

## Configuration

The `playwright.config.ts` file defines:
- Test directory: `tests/`
- Timeout: 30 seconds per test
- Headless mode: enabled by default
- Viewport: 1280x720

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [API Reference](https://playwright.dev/docs/api/class-page)
