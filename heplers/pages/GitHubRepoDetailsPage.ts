import { expect, type Locator, type Page } from "@playwright/test"
import { env } from "heplers/env";

export class GitHubRepoDetailsPage {
    readonly page: Page;
    readonly readmeLink: Locator;
    readonly creatingNewFileLink: Locator;
    readonly fileNameInput: Locator;
    readonly fileContentInput: Locator;
    readonly commitChangesBtn: Locator;
    readonly commitChangesBtnInner: Locator;
    readonly switchBranchDropDown: Locator;
    readonly createNewBranchInput: Locator;
    readonly createBranchLink: Locator;
    readonly branchesLink: Locator;
    readonly branchLinkByName: Locator;
    readonly addFileBtn: Locator;
    readonly createNewFileBtn: Locator;
    readonly fileTextBox: Locator;
    readonly createdFileLink: Locator;
    readonly createdFileCommitMessage: Locator;
    readonly updatedFileCommitMessage: Locator;
    readonly commitMessageInput: Locator;
    readonly editThisFileBtn: Locator;
    readonly newPullRequestBtn: Locator;
    readonly pullRequestTitle: Locator;
    readonly pullRequestBodyInput: Locator;
    readonly createPullRequestBtn: Locator;
    readonly pullRequestStatusOpened: Locator;
    readonly repoBreadcrumbsLink: Locator;
    readonly pullRequestsTabItem: Locator;
    readonly projectsTabItem: Locator;
    readonly newProjectBtn: Locator;
    readonly pullRequestNameLink: Locator;
    readonly mergePullRequestBtn: Locator;
    readonly confirmMergeBtn: Locator;
    readonly pullRequestStatusMerged: Locator;

    constructor(page: Page) {
        this.page = page;
        this.readmeLink = page.getByRole('link', { name: 'README' });
        this.creatingNewFileLink = page.getByRole('link', { name: 'creating a new file' });
        this.fileNameInput = page.getByRole('textbox', { name: 'File name' });
        this.commitChangesBtn = page.getByRole('button', { name: 'Commit changes...' });
        this.fileContentInput = page.getByRole('textbox', { name: 'Editing README.md file' });
        this.commitChangesBtnInner = page.getByRole('button', { name: 'Commit changes', exact: true });
        this.switchBranchDropDown = page.getByTestId('anchor-button');
        this.createNewBranchInput = page.getByPlaceholder('Find or create a branch...');
        this.createBranchLink = page.getByRole('button', { name: 'Create branch' });
        this.branchesLink = page.getByRole('link', { name: 'Branches' });
        this.branchLinkByName = page.locator(`[href*="/${env.USERNAME}/${env.REPO_NAME}/tree/${env.BRANCH_NAME}"]`).first();
        this.addFileBtn = page.getByRole('button', { name: 'Add file' });
        this.createNewFileBtn = page.getByRole('menuitem', { name: 'Create new file' });
        this.fileTextBox = page.locator('div[role="textbox"][contenteditable="true"]').first();
        this.createdFileLink = page.getByRole('link', { name: env.FILE_NAME }).first();
        this.createdFileCommitMessage = page.locator(`a[title="${env.COMMIT_MESSAGE}"]`);
        this.updatedFileCommitMessage = page.locator(`a[title="${env.UPDATED_COMMIT_MESSAGE}"]`);
        this.commitMessageInput = page.locator('#commit-message-input');
        this.editThisFileBtn = page.getByTestId('edit-button');
        this.newPullRequestBtn = page.getByRole('link', { name: 'Compare & pull request' });
        this.pullRequestTitle = page.getByPlaceholder('Title');
        this.pullRequestBodyInput = page.locator('#pull_request_body');
        this.createPullRequestBtn = page.getByRole('button', { name: 'Create pull request' });
        this.pullRequestStatusOpened = page.locator('[data-status="pullOpened"]').first();
        this.repoBreadcrumbsLink = page.locator('#repos-header-breadcrumb--wide').getByTestId('breadcrumbs-repo-link');
        this.pullRequestsTabItem = page.locator(`[href*="/${env.USERNAME}/${env.REPO_NAME}/pulls"]`);
        this.projectsTabItem = page.getByRole('link', { name: 'Projects' });
        this.newProjectBtn = page.getByRole('button', { name: 'New project' });
        this.pullRequestNameLink = page.getByRole('link', { name: `${env.PULL_REQUEST_TITLE}` });
        this.mergePullRequestBtn = page.getByRole('button', { name: 'Merge pull request' });
        this.confirmMergeBtn = page.getByRole('button', { name: 'Confirm merge' });
        this.pullRequestStatusMerged = page.getByRole('heading', { name: 'Pull request successfully' });
    }

    private escapeRegExp(value: string): string {
        return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    private async expectUrlContains(path: string | RegExp) {
        const urlPattern = typeof path === 'string'
            ? new RegExp(`.*${this.escapeRegExp(path)}.*`)
            : path;

        await expect(this.page).toHaveURL(urlPattern);
    }

    private getBranchUrl(branch = env.BRANCH_NAME) {
        return new RegExp(`/${env.USERNAME}/${env.REPO_NAME}/(?:tree|blob)/${this.escapeRegExp(branch)}`);
    }

    private async openBranch() {
        await this.branchesLink.click();
        await this.branchLinkByName.click();
        await this.expectUrlContains(this.getBranchUrl());
    }

    async commitReadMeFile() {
        await this.readmeLink.click();
        await expect(this.fileContentInput).toBeVisible();
        await this.fileContentInput.fill('this is just a readme');
        await this.commitChangesBtn.click();
        await this.commitChangesBtnInner.click();
        await this.expectUrlContains(`/${env.USERNAME}/${env.REPO_NAME}/tree/main`);
    }

    async addBranch() {
        await this.switchBranchDropDown.click();
        await this.createNewBranchInput.fill(env.BRANCH_NAME);
        await this.createBranchLink.click();
        await this.expectUrlContains(this.getBranchUrl());
    }

    async addFile() {
        await this.openBranch();
        await this.addFileBtn.click();
        await expect(this.createNewFileBtn).toBeVisible();
        await this.createNewFileBtn.click();
        await expect(this.fileTextBox).toBeVisible();
        await this.fillFileAndCommit(env.FILE_NAME, env.FILE_TEXT, env.COMMIT_MESSAGE);
        await this.page.reload();
        await expect(this.createdFileLink).toBeVisible();
        await expect(this.createdFileCommitMessage).toBeVisible();
    }

    async fillFileAndCommit(
        fileName: string,
        fileContent: string,
        commitMessage: string,
        fileExists = false,
    ) {
        if (!fileExists) {
            await this.fileNameInput.fill(fileName);
        }

        await this.fileTextBox.fill(fileContent);
        await this.commitChangesBtn.click();
        await this.commitMessageInput.fill(commitMessage);
        await this.commitChangesBtnInner.click();
        await this.expectUrlContains(this.getBranchUrl());
    }

    async updateFile() {
        await this.openBranch();
        await expect(this.createdFileLink).toBeVisible();
        await expect(this.createdFileCommitMessage).toBeVisible();

        await this.createdFileLink.click();
        await this.editThisFileBtn.click();
        await this.fillFileAndCommit(env.FILE_NAME, env.UPDATED_FILE_TEXT, env.UPDATED_COMMIT_MESSAGE, true);
        await this.repoBreadcrumbsLink.click();
        await expect(this.createdFileLink).toBeVisible();
        await expect(this.updatedFileCommitMessage).toBeVisible();
    }

    async createPullRequest() {
        await this.branchesLink.click();
        await this.newPullRequestBtn.click();
        await this.pullRequestTitle.clear();
        await this.pullRequestTitle.fill(env.PULL_REQUEST_TITLE);
        await this.pullRequestBodyInput.fill(env.PULL_REQUEST_DATA);
        await this.createPullRequestBtn.click();
        await this.expectUrlContains('/pull/');
        await expect(this.pullRequestStatusOpened).toBeVisible();
    }

    async mergePullRequest() {
        await this.pullRequestsTabItem.click();
        await expect(this.pullRequestNameLink).toBeVisible();
        await this.pullRequestNameLink.click();
        await this.mergePullRequestBtn.click();
        await this.confirmMergeBtn.click();
        await expect(this.pullRequestStatusMerged).toBeVisible();
    }

    async openProjectsTab() {
        await this.projectsTabItem.click();
        await this.expectUrlContains('tab=projects');
        await expect(this.page.getByRole('heading', { name: 'Projects' })).toBeVisible();
    }

    async clickNewProjectButton() {
        await expect(this.newProjectBtn).toBeVisible();
        await this.newProjectBtn.click();
        await expect(this.page.getByRole('heading', { name: /project/i })).toBeVisible();
    }

    async openBranchesPage() {
        await this.branchesLink.click();
        await this.expectUrlContains('/branches');
    }

    async deleteMergedBranch() {
        await this.openBranchesPage();

        const branchRow = this.page.getByLabel('Your branches').getByRole('link', { name: 'testBranch123' })
        await expect(branchRow).toBeVisible();

        //     const deleteBranchButton = this.page.getByRole('table', { name: 'Your branches' }).getByLabel('Delete branch')



        const modal = this.page.getByLabel('Your branches').getByRole('cell', { name: 'Delete branch Branch menu' })
        const deleteBranchButton = modal.getByRole('button', { name: 'Delete branch' });


        await expect(deleteBranchButton).toBeVisible();
        await this.page.waitForTimeout(5000); // Wait for 1 second before clicking the button
        await deleteBranchButton.click();
        await this.page.waitForTimeout(5000); // 
        //  await this.page.reload();
        await this.page.reload({ waitUntil: 'load' });
        await this.page.waitForTimeout(5000); // 
        await expect(branchRow).not.toBeVisible();
    }
}
