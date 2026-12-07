import { test, expect } from '@playwright/test';
import { Homepage } from '../Pages/Homepage.page';
import { advisor } from '../Pages/FindAdvisor.page';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.turtlemintinsurance.com/');
    // await page.goto('https://www.wpc.sanity.turtle-feature.com/');
});

test('@Hompagevalidation', async ({ page }) => {
    const hp = new Homepage(page);
    // await hp.Home();
    await hp.Expertcall();
})

// test('FindAdvisorePage',async ({page})=> {
//     const adv = new advisor(page);
//     await adv.findAdvisor();
// })