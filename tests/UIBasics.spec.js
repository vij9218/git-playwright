const {test, expect} = require('@playwright/test');
const { assert } = require('node:console');
// This test will navigate to the GAP website and print the title of the page to the console.

/*test('page title test', async ({page, browserName})=>  
          {        
        await page.goto('https://www.gap.com' ,{waitUntil: 'domcontentloaded'});  
        //await page.waitForTimeout(6000);//wait

        const title = await page.title();
        console.log('The title of the page is: ' + title, browserName);
        //assertion to check if the title contains "Gap"
        expect(page).toHaveTitle("Gap Individual style for Women's, Men's, Baby & Kids' Clothing");        
    }
);*/
test('page urltest', async ({page, browserName}) =>  
    
    {        
        const username = await page.getByRole('textbox',{name: 'username'});
        const password = await page.getByRole('textbox',{name: 'password'});
        const terms = await page.getByRole('checkbox',{id: 'terms'});
        const submitbutton = await page.getByRole('button',{name: 'Sign In'});
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/' ,{waitUntil: 'domcontentloaded'});  
        //await page.waitForTimeout(8000);//wait
       // const title = await page.title();
        //console.log('The title of the page is: ' + title, browserName);
        console.log(await page.title());
        //await page.locator("#username").fill("rahulshettyacademy");
        await username.fill('rahulshettyacademy');
        await password.fill('learning');
        //await page.locator("[type ='password']").fill('learning');
        //await page.getByRole('checkbox',{id: 'terms'}).check();
        await terms.check();
        await submitbutton.click();
        //await page.locator("[id='signInBtn']").click();
        await page.getByRole('style',{display: 'block'});
        console.log(await page.locator("[style*='block']").textContent());
        //assertion to check if the url contains "dashboard"

        //assertion to check if the title contains "Rahul Shetty Academy"
            }

);
//adding this to git

        

