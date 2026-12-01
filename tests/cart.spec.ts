import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { PASSWORD, users } from '../utils/users';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Inventory and cart', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard, PASSWORD);
    inventory = new InventoryPage(page);
    await expect(inventory.title).toHaveText('Products');
  });

  test('adding items updates the cart badge', async () => {
    await inventory.addToCart(BACKPACK);
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.addToCart(BIKE_LIGHT);
    await expect(inventory.cartBadge).toHaveText('2');
  });

  test('removing an item clears the cart badge', async () => {
    await inventory.addToCart(BACKPACK);
    await inventory.removeFromCart(BACKPACK);

    await expect(inventory.cartBadge).toBeHidden();
  });

  test('cart page lists exactly the items that were added', async ({ page }) => {
    await inventory.addToCart(BACKPACK);
    await inventory.addToCart(BIKE_LIGHT);
    await inventory.openCart();

    const cart = new CartPage(page);
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cart.items).toHaveCount(2);
    await expect(cart.itemNames).toHaveText([BACKPACK, BIKE_LIGHT]);
  });

  test('sorting by price (low to high) orders products correctly', async () => {
    await inventory.sortBy('lohi');

    const prices = await inventory.getPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorting by name (Z to A) reverses the alphabetical order', async () => {
    await inventory.sortBy('za');

    const names = await inventory.itemNames.allTextContents();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });
});
