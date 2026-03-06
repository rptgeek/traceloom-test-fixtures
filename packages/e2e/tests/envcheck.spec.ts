import { test, expect } from '@playwright/test';

test('env vars are accessible in monorepo tests', async () => {
  const baseUrl = process.env.BASE_URL;
  const appEnv = process.env.APP_ENV;
  const apiKey = process.env.API_KEY;

  console.log('--- TraceLoom Env Var Injection Check (monorepo) ---');
  console.log('BASE_URL:', baseUrl ?? '(not configured)');
  console.log('APP_ENV:', appEnv ?? '(not configured)');
  console.log('API_KEY:', apiKey ? '[REDACTED - value present]' : '(not configured)');
  console.log('----------------------------------------------------');

  expect(true).toBe(true);
});

test('BASE_URL is reachable when configured', async ({ request }) => {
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
