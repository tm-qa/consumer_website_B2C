import { test, expect } from '@playwright/test';
import { Homepage } from '../Pages/Homepage.page';
import { Car } from '../Pages/Car.page';

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL || 'https://www.turtlemintinsurance.com/');
});

test('@smoke Car validation', async ({ page }) => {
    const car = new Car(page);
    // await hp.Home();
    await car.CarPage();
})