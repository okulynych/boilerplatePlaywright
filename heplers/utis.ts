import { APIRequestContext } from "@playwright/test";
import { env } from "./env";
import { GithubApi } from "./githubApi";

export const authToken = env.API_TOKEN;

export async function createNewRepo(request: APIRequestContext, repoName: string) {

    const githubApi = new GithubApi(request);
    const repoList = (await githubApi.getRepos()).json();
    console.log(repoList)
}
