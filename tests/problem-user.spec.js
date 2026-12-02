import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

for (const username of users) {
    test(`checkout sampai Overview dengan ${username}`, async ({
        page,
        loginPage,
        inventoryPage,
        cartPage,
        checkoutPage,
    }) => {
        // Bug sorting pada problem_user memang diharapkan gagal.
        test.fail(
            username === 'problem_user',
            'problem_user memiliki bug pada pengurutan harga termurah'
        );

        // 1. Login menggunakan akun yang sedang diuji
        await loginPage.goto();
        await loginPage.login(username, PASSWORD);

        // 2. Urutkan produk berdasarkan harga termurah
        await inventoryPage.sortBy('lohi');

        const teksHarga = await inventoryPage.itemPrices.allTextContents();
        const harga = teksHarga.map((t) => parseFloat(t.replace('$', '')));
        const hargaTerurut = [...harga].sort((a, b) => a - b);

        expect(harga).toEqual(hargaTerurut);

        // 3. Tambahkan produk pertama ke keranjang
        const namaProduk = (await inventoryPage.itemNames.first().innerText()).trim();
        await inventoryPage.addToCart(namaProduk);

        // 4. Buka keranjang dan lanjut checkout
        await inventoryPage.openCart();
        await cartPage.checkout();

        // 5. Isi informasi checkout
        await checkoutPage.fillInformation({
            firstName: 'Budi',
            lastName: 'Santoso',
            postalCode: '28711',
        });

        // 6. Pastikan berhasil sampai halaman Overview
        await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    });
}