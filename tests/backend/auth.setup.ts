import { test as setup } from '@playwright/test';
import { env } from "../../heplers/env";

setup('authenticate', async ({ browser }) => {
  process.env.BEARER_TOKEN = env.API_TOKEN
});