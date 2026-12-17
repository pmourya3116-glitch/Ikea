class CheckoutPage
{
    constructor(page)
    {
        this.page = page
        this.checkoutBTn = page.locator('.cart-ingka-jumbo-btn')

    }

    async Checkout()
    {
        await this.checkoutBTn.click();
    }
}