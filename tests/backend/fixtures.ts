import { test as base, expect, APIRequestContext } from '@playwright/test';
import { GithubApi } from 'heplers/githubApi';

type BackendFixtures = {
    githubApi: GithubApi;
};

export const test = base.extend<BackendFixtures>({
    githubApi: async ({ request }: { request: APIRequestContext }, use) => {
        await use(new GithubApi(request));
    },
});

export { expect } from '@playwright/test';
