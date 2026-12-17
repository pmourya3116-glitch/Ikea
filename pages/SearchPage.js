class SearchPage {

    constructor(page) {
        this.page = page
        this.selectColor = page.locator('#SEC_COLOR_title');

    }

    async ColorSelection() {
        await this.selectColor.click();
        await this.page.locator('#plp-color-COLOR-10139').click();
    }
}
module.exports = { SearchPage }