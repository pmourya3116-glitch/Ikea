import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { logger } from '../utils/logger'
import { SearchPage } from '../pages/SearchPage'
import { ProductPage } from '../pages/ProductPage'
import { CartPage } from '../pages/CartPage'
import { add } from 'winston'

test.setTimeout(60000)
test.beforeEach('Run this before each ', async ({ page }) => {
    logger.info('OPENING EKIA APPLICATION')
    await page.goto('https://www.ikea.com/in/en/');

})
test('Open Ikea and Search a Product to buy', async ({ page }) => {

    const home = new HomePage(page)
    logger.info('SEARCH A PRODUCT')
    await home.searchProd('chair');
    logger.info('VERIFY SEARCH RESULT')
    await expect(page).toHaveURL('https://www.ikea.com/in/en/search/?q=chair');

})

test('Select Colour and Size of a chair', async ({ page }) => {

    const home = new HomePage(page);
    logger.info('SEARCH A PRODUCT')
    await home.searchProd('chair');
    logger.info('VERIFY SEARCH RESULT')
    logger.info('SELECTING THE COLOUR');
    const searchresult = new SearchPage(page)
    logger.info('SELECTING BLACK COLOUR')
    await searchresult.ColorSelection();
});

test('Add to Cart Product ', async({page})=>{

const home = new HomePage(page);
    logger.info('SEARCH A PRODUCT')
    await home.searchProd('chair');
    logger.info('VERIFY SEARCH RESULT')
    logger.info('SELECTING THE COLOUR');
    const searchresult = new SearchPage(page)
    logger.info('SELECTING BLACK COLOUR')
    await searchresult.ColorSelection();
    const product = new ProductPage(page)
    logger.info('SELECTING FIRST PRODUCT FROM THE PRODUCT LIST')
    await product.productSelection();
    logger.info('ADD TO CART THE SELECTED PRODUCT')
    await product.Cart();
    logger.info('ADD TO CART SUCCESSFULL')
    await expect(page.locator('.hnf-navbar__shopping-cart-link')).toHaveCount(1);
})

test('Verifying Cart ', async({page})=>{
    const home = new HomePage(page);
    logger.info('SEARCH A PRODUCT')
    await home.searchProd('chair');
    logger.info('VERIFY SEARCH RESULT')
    logger.info('SELECTING THE COLOUR');
    const searchresult = new SearchPage(page)
    logger.info('SELECTING BLACK COLOUR')
    await searchresult.ColorSelection();
    const product = new ProductPage(page)
    logger.info('SELECTING FIRST PRODUCT FROM THE PRODUCT LIST')
    await product.productSelection();
    logger.info('ADD TO CART THE SELECTED PRODUCT')
    await product.Cart();
    logger.info('ADD TO CART SUCCESSFULL')
    await expect(page.locator('.hnf-navbar__shopping-cart-link')).toHaveCount(1);
    const addcart = new CartPage(page)
    logger.info('VERIFYING CART AND INCREASE THE QUANTITY BY 1 ')
    await addcart.VerifyCart();

})

















