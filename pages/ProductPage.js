class ProductPage
{
    constructor(page)
    {
        this.page = page
        this.productList = page.locator('.plp-product-list__products')
        this.SelectProduct = page.getByText('SANDSBERG' , {exact : false})
        this.Cartbtn = page.locator('[class="pipf-btn pipf-btn--emphasised pipf-btn--fluid"]')
        this.close = this.page.getByRole('button', { name: 'Close' });
    }

    async productSelection()
    {
        await this.SelectProduct.first().click();
    }
    async Cart()
    {
        
        await this.Cartbtn.click();
        await this.page.waitForTimeout(2000)
        await this.close.click();
        
    }
}
module.exports = {ProductPage}