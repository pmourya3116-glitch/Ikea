class CartPage {
    constructor(page) {
        this.page = page
        this.addtocartbtn = page.locator('.hnf-navbar__shopping-cart-link');
        this.increaseQuantity = page.locator('.cart-ingka-quantity-stepper__increase');


    }

    async VerifyCart() {
        await this.page.evaluate(() => window.scrollTo(0, 0));
        await this.addtocartbtn.click()
        await this.increaseQuantity.click()
    }
}
module.exports = { CartPage }