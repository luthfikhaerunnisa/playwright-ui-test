import { expect, test } from '@playwright/test';

test.describe('Saucedemo E2E Test', () => {
    test('Successful Login, Add Item to Cart, and Validate Cart', async ({ page }) => {
        // a. User success login
        await page.goto('https://www.saucedemo.com/'); // Navigasi ke halaman login

        // Mengisi username dan password
        // Gunakan locator yang paling stabil. data-test adalah pilihan bagus jika ada.
        await page.locator('[data-test="username"]').fill("standard_user");
        await page.locator('[data-test="password"]').fill("secret_sauce");

        // Mengklik tombol login
        await page.locator('[data-test="login-button"]').click();

        // b. Validate user berada di dashboard setelah login
        // Memastikan URL adalah dashboard
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        // Validasi teks "Products" terlihat di halaman dashboard
        await expect(page.getByText('Products')).toBeVisible();
        // Validasi tombol menu terlihat
        await expect(page.getByRole('button', { name: 'Open Menu' })).toBeVisible();

        // c. Add item to cart
        // Menambahkan item "Sauce Labs Backpack" ke keranjang
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        // d. Validate item sukses ditambahkan ke cart
        // Memastikan teks tombol berubah menjadi "Remove" setelah ditambahkan
        await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
        // Memastikan ikon keranjang menampilkan angka 1
        await expect(page.locator('.shopping_cart_badge')).toContainText('1');

        // Opsional: Pergi ke halaman keranjang dan validasi item di sana
        await page.locator('.shopping_cart_link').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    });
});