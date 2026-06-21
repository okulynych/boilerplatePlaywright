import { test as setup, expect } from '@playwright/test';
import { env } from "../../heplers/env";
import { SESSION_STATE_FILE } from "../../playwright.config";

setup('authenticate', async ({ page }) => {
  await page.goto(env.LOGIN_URL);
  await page.getByLabel('Username or email address').fill(env.USERNAME);
  await page.getByLabel('Password').fill(env.PASSWORD);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Top repositories' })).toBeVisible();
  await page.context().storageState({ path: SESSION_STATE_FILE });
});