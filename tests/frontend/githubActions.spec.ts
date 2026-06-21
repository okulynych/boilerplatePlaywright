import { test } from './fixtures';


test.describe.serial('Github user actions', () => {

  test('User should create new repo', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.addNewRepo()
  });


  test('User should commit README file', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.commitReadMeFile()

  });

  test('User should add new branch to repo', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.addBranch();

  });

  test('User should commit file to branch', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.addFile();

  });


  test('User should update existing file', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.updateFile();

  });


  test('User should raise pull request', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.createPullRequest();

  });

  test('User should merge pull request', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.mergePullRequest();

  });

  test('User should open Projects tab and click New project button', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.openProjectsTab();
    await gitHubRepoDetailsPage.clickNewProjectButton();
  });

  test('User should delete merged branch from branches list', async ({ gitHubAllReposPageFixture: gitHubAllReposPage, gitHubMainPageFixture: githubMainPage, gitHubRepoDetailsPageFixture: gitHubRepoDetailsPage }) => {
    await githubMainPage.navigateToAllReposPage()
    await gitHubAllReposPage.openRepoDetails()
    await gitHubRepoDetailsPage.deleteMergedBranch();
  });

})