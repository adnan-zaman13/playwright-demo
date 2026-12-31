import { test, expect } from "@playwright/test"


test.describe('login screen', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
    });

    test ('successful login', async ({ page }) => {
        //valid login credentials
        await page.getByLabel('Username').fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login'}).click();
        
        //reach main screen
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });
});