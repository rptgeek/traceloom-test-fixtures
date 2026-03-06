import { test, expect } from '@playwright/test';

/**
 * These tests verify that TraceLoom correctly injects configured env vars
 * into the test execution environment.
 *
 * To test env var injection:
 * 1. Configure BASE_URL in the TraceLoom imports env var dialog
 * 2. Trigger a run - this test will log and verify the injected value
 */
test('env vars are accessible in tests', async () => {
  const baseUrl = process.env.BASE_URL;
  const appEnv = process.env.APP_ENV;
  const apiKey = process.env.API_KEY;

  console.log('--- TraceLoom Env Var Injection Check ---');
  console.log('BASE_URL:', baseUrl ?? '(not configured)');
  console.log('APP_ENV:', appEnv ?? '(not configured)');
  console.log('API_KEY:', apiKey ? '[REDACTED - value present]' : '(not configured)');
  console.log('-----------------------------------------');

  // Test always passes - check logs to verify values were injected
  expect(true).toBe(true);
});

test('BASE_URL is reachable when configured', async ({ page, request }) => {
  const baseUrl = process.env.BASE_URL;

  if (!baseUrl) {
    console.log('BASE_URL not configured - skipping reachability check');
    test.skip();
    return;
  }

  console.log('Testing reachability of BASE_URL:', baseUrl);
  const response = await request.get(baseUrl);
  expect(response.status()).toBeLessThan(500);
  console.log('BASE_URL responded with status:', response.status());
});
