import { expect, type Locator, type Page } from "@playwright/test"
import { env } from "heplers/env";

export class GitHubAllReposPage {
    readonly page: Page;
    readonly newBtn: Locator;
    readonly repoNameInput: Locator;
    readonly repoDescription: Locator;
    readonly repoTypeMenu: Locator;
    readonly repoTypePublic: Locator;
    readonly repoTypePrivate: Locator;
    readonly submitBtn: Locator;
    readonly repoNameLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.newBtn = page.getByRole('link', { name: 'New' })
        this.repoNameInput = page.locator("#repository-name-input")
        this.repoDescription = page.locator('[name="Description"]')
        this.repoTypeMenu = page.getByRole('button', { name: 'Public' })
        this.repoTypePublic = page.getByRole('menuitemradio', { name: 'Public' });
        this.repoTypePrivate = page.getByRole('menuitemradio', { name: 'Private' });
        this.submitBtn = page.getByRole('button', { name: 'Create repository' });
        this.repoNameLink = page.locator(`a[href="/${env.USERNAME}/${env.REPO_NAME}"]`);
    }

    private async expectRepoPage() {
        await expect(this.page).toHaveURL(new RegExp(`.*${env.USERNAME}/${env.REPO_NAME}.*`));
    }

    async addNewRepo() {
        await this.newBtn.click();
        await this.repoNameInput.pressSequentially(`${env.REPO_NAME}`, { delay: 300 });
        await expect(this.page.locator('[data-validation-status="success"]')).toBeVisible();
        await this.repoDescription.fill('test dummy text');
        await this.repoTypeMenu.click();
        await this.setRepoType(env.REPO_TYPE);
        await this.submitBtn.click();
        await this.expectRepoPage();
    }

    async setRepoType(repoType: string){
        if (repoType === "Private") {
            await this.repoTypePrivate.click()
        } else {
            await this.repoTypePublic.click()
        }
    }

    async openRepoDetails() {
        await expect(this.repoNameLink).toBeVisible();
        await this.repoNameLink.click();
        await this.expectRepoPage();
    }
}