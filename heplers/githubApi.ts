import { APIRequestContext } from "node_modules/@playwright/test";
import { env } from "./env";

export class GithubApi {

    private readonly repo = "repo"
    request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async getRepoByName(repoName: string) {
        return this.request.get(`/repos/${env.USERNAME}/${repoName}`)
    }

    async createRepo(name: string, description: string, autoInit: boolean) {
        const data = {
            name: name,
            description: description,
            auto_init: autoInit,
        };
        return this.request.post(`user/repos`, { data })
    }

    async createBranch(sha: string) {
        const data = { ref: `refs/heads/${env.BRANCH_NAME}`, sha: sha }
        return this.request.post(`repos/${env.USERNAME}/${env.REPO_NAME}/git/refs`, { data })
    }

    async getBranchByName() {
        return this.request.get(`/repos/${env.USERNAME}/${env.REPO_NAME}` +
            `/git/matching-refs/heads/${env.BRANCH_NAME}`)
    }

    async getFileContent() {
        return this.request.get(`/repos/${env.USERNAME}/${env.REPO_NAME}/contents/${env.fileName}?ref=${env.BRANCH_NAME}`);
    }

    async getShaFromBranch() {
        return this.request.get(`/repos/${env.USERNAME}/${env.REPO_NAME}/git/ref/heads/${env.BRANCH_NAME}`);
    }

    async addFile(commitMessage: string, branchName: string, sha: string) {

        const byte_array = [...Buffer.from(env.fileContent)];
        const base64content = btoa(String.fromCharCode(...byte_array));
        const message = {
            message: commitMessage,
            branch: branchName,
            content: base64content,
            sha: sha,
        };

        return this.request.put(`/repos/${env.USERNAME}/${env.REPO_NAME}/contents/${env.fileName}`,
            {
                data: message,
            }
        );

    }

    async createPR(title: string, head: string, base: string) {
        const data = {
            title: title,
            head: head,
            base: base,
        };

        return this.request.post(`/repos/${env.USERNAME}/${env.REPO_NAME}/pulls`, {
            data: data
        });
    }

    async getPullRequests() {
        return this.request.get(`/repos/${env.USERNAME}/${env.REPO_NAME}/pulls`)
    }


    async getRepos() {
        return this.request.get(`/users/${env.USERNAME}/repos`)
    }

    async getBranches(repoName: string) {
        return this.request.get(`/repos/${env.USERNAME}/${repoName}/branches`)
    }



    async getMainSha() {
        return this.request.get(`/repos/${env.USERNAME}/${env.REPO_NAME}` +
            `/git/ref/heads/${env.defaultBranchName}`)
    }


    async deleteRepo() {
        return this.request.delete(`/repos/${env.USERNAME}/${env.REPO_NAME}`)
    }











}