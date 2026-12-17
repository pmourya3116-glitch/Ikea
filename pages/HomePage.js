class HomePage
{
    constructor(page)
    {
        this.page = page
        this.searchbox = page.locator('#ikea-search-input');
    }

    async searchProd(productName)
    {
        await this.searchbox.fill(productName);
        await this.searchbox.press('Enter');
    }
}
module.exports = {HomePage}