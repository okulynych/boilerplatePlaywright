import dotenvJSON from "dotenv-json"

dotenvJSON({ path: "env_config/env.json" })

type EnvVars = {
    GITHUB_BASE_URL: string
    LOGIN_URL: string
    USERNAME: string
    PASSWORD: string
    REPO_NAME: string
    REPO_TYPE: string
    BRANCH_NAME: string
    FILE_NAME: string
    FILE_TEXT: string
    COMMIT_MESSAGE: string
    UPDATED_FILE_TEXT: string
    UPDATED_COMMIT_MESSAGE: string
    PULL_REQUEST_TITLE: string
    PULL_REQUEST_DATA: string
    gitHubApiUrl: string
    defaultBranchName: string
    API_TOKEN: string
    branchName: string
    fileName: string
    fileContent: string
    commitMessage: string
    pullRequestTitle: string
}

export const env = process.env as unknown as EnvVars;