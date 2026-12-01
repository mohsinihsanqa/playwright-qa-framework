import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD, users } from '../utils/users';

test.describe('Login', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.goto();
  });

  test('standard user can log in and sees the product list', async ({ page }) => {
    await login.login(users.standard, PASSWORD);

    const inventory = new InventoryPage(page);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.title).toHaveText('Products');
    await expect(inventory.items).toHaveCount(6);
  });

  test('locked-out user sees an error and stays on the login page', async ({ page }) => {
    await login.login(users.lockedOut, PASSWORD);

    await expect(login.error).toContainText('this user has been locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('wrong password is rejected', async () => {
    await login.login(users.standard, 'not-the-password');

    await expect(login.error).toContainText('do not match any user');
  });

  test('username is required', async () => {
    await login.login('', PASSWORD);

    await expect(login.error).toContainText('Username is required');
  });

  test('password is required', async () => {
    await login.login(users.standard, '');

    await expect(login.error).toContainText('Password is required');
  });
});
