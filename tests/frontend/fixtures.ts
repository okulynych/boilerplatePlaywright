import { test as base, expect } from '@playwright/test';

import { GitHubAllReposPage } from 'heplers/pages/GitHubAllReposPage';
import { GitHubMainPage } from 'heplers/pages/GitHubMainPage';
import { GitHubRepoDetailsPage } from 'heplers/pages/GitHubRepoDetailsPage';

// Declare the types of your fixtures.
type MyFixtures = {
    gitHubAllReposPageFixture: GitHubAllReposPage;
    gitHubMainPageFixture: GitHubMainPage;
    gitHubRepoDetailsPageFixture: GitHubRepoDetailsPage;
};

export const test = base.extend<MyFixtures>({
    gitHubAllReposPageFixture: async ({ page }, use) => {
        const gitHubAllReposPage = new GitHubAllReposPage(page);
        await use(gitHubAllReposPage);
    },

    gitHubMainPageFixture: async ({ page }, use) => {
        const gitHubMainPage = new GitHubMainPage(page);
        await gitHubMainPage.page.goto("")
        await use(gitHubMainPage);
    },

    gitHubRepoDetailsPageFixture: async ({ page }, use) => {
        const gitHubRepoDetailsPage = new GitHubRepoDetailsPage(page);
        await use(gitHubRepoDetailsPage);
    },

});
export { expect } from '@playwright/test';