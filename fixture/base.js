
const test = login.extend({

    LoginPage : async ({page}, use)=>{

        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await page.getByPlaceHolder('Username').fill('Admin');
        await page.getByPlaceHolder('Password').fill('admin123')
        await page.getByRole('button',{name : ' Login '}).click();

        await use(page);
        }
})

