import { test, expect } from './fixtures';
import { env } from 'heplers/env';

test.describe.serial('Github user actions', () => {
    test("User should get repo by name repo", async ({ githubApi }) => {
        const repoName = "friday_task"
        const getRepos = await githubApi.getRepoByName(repoName)

        expect(getRepos.ok()).toBeTruthy();
        const respBody = await getRepos.json()
        expect(respBody).toHaveProperty("name")
        expect(respBody.name).toBe(repoName)

    });

    test("User should create new repo", async ({ githubApi }) => {
        const newRepo = await githubApi.createRepo(env.REPO_NAME, 'repo description', true)
        expect(newRepo.ok()).toBeTruthy();

        const repoResponse = await githubApi.getRepoByName(env.REPO_NAME)
        expect(repoResponse.ok()).toBeTruthy();
        const respBody = await repoResponse.json()
        expect(respBody).toHaveProperty("name")
        expect(respBody.name).toBe(env.REPO_NAME)
    });

    test("User should create new branch", async ({ githubApi }) => {
        const getMainShaResp = await githubApi.getMainSha()
        expect(getMainShaResp.ok()).toBeTruthy();
        const respBody = await getMainShaResp.json()
        const sha = respBody.object.sha;
        const getMainnewBranchShaResp = await githubApi.createBranch(sha)
        expect(getMainnewBranchShaResp.ok()).toBeTruthy();
        const newBranchGet = await githubApi.getBranchByName()
        expect(newBranchGet.ok()).toBeTruthy();
    });

    test("User should commit file into branch", async ({ githubApi }) => {
        const getFile = await githubApi.getFileContent()
        expect(getFile.status()).toBe(404)
        const shaResponse = await githubApi.getShaFromBranch()
        expect(shaResponse.ok()).toBeTruthy();
        const respBody = await shaResponse.json()
        const sha = respBody.object.sha;
        const putFileContent = await githubApi.addFile(env.commitMessage, env.BRANCH_NAME, sha)
        expect(putFileContent.status()).toBe(201)

    });

    test("User should create new PR", async ({ githubApi }) => {
        const repoResponse = await githubApi.createPR(`${env.pullRequestTitle}`, `${env.USERNAME}:${env.BRANCH_NAME}`, `${env.defaultBranchName}`)
        expect(repoResponse.status()).toBe(201)
        const getPRsResp = await githubApi.getPullRequests()
        expect(getPRsResp.status()).toBe(200)
        const respPRs = await getPRsResp.json()
        expect(respPRs[0].title).toBe(env.pullRequestTitle)
    });


    test("User should delete repo", async ({ githubApi }) => {
        const repoResponse = await githubApi.deleteRepo()
        expect(repoResponse.status()).toBe(204)
        const repoResponseGet = await githubApi.getRepoByName(`${env.REPO_NAME}`);
        expect(repoResponseGet.status()).toBe(404)
    });
});

