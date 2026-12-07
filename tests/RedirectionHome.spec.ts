import { test, expect } from '@playwright/test';
import { Homepage } from '../Pages/Homepage.page';
import { advisor } from '../Pages/FindAdvisor.page';

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL || 'https://www.turtlemintinsurance.com/');
});

test('@Hompagevalidation', async ({ page }) => {
    const hp = new Homepage(page);
    await hp.Home();
    await hp.Expertcall();
})

test('FindAdvisorePage', async ({ page }) => {
    const adv = new advisor(page);
    await adv.findAdvisor();
})

test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
        const video = page.video();
        if (video) {
            await page.close();
            await testInfo.attach('Failure video', {
                path: await video.path(),
                contentType: 'video/webm'
            });
        }
    }
});