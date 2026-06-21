import { expect, type Locator, type Page } from "@playwright/test"
import { env } from "heplers/env";

export class GitHubMainPage {
    readonly page: Page;
    readonly userAvatar: Locator;
    readonly yourReposMenuItem: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userAvatar = page.locator(`[data-login="${env.USERNAME}"]`);
        this.yourReposMenuItem = page.locator(`[href*="/${env.USERNAME}?tab=repositories"]`);
    }

    async navigateToAllReposPage() {
        await expect(this.userAvatar).toBeVisible();
        await this.userAvatar.click();
        await expect(this.yourReposMenuItem).toBeVisible();
        await this.yourReposMenuItem.click();
        await expect(this.page).toHaveURL(new RegExp(`.*${env.USERNAME}.*`));
    }
}
