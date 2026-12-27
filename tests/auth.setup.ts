
// auth.setup.ts

import { test as setup, expect } from '@playwright/test';
//import fs from 'node:fs/promises';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate OrangeHRM', async ({ page }) => {

    // Create the directory if it does not exist
    //await fs.mkdir('playwright/.auth', { recursive: true });

    // Navigate to OrangeHRM
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    // Enter username
    await page.locator('input[name="username"]').fill('Admin');

    // Enter password
    await page.locator('input[name="password"]').fill('admin123');

    // Click Login
    await page.getByRole('button', { name: ' Login ' }).click();

    // Verify successful login
    await expect(page).toHaveURL(/dashboard/);

    // Capture browser authentication state
    await page.context().storageState({
        path: authFile
    });

});
