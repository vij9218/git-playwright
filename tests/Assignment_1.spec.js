const {test, expect} = require('@playwright/test');
const { assert } = require('node:console');
const { register } = require('node:module');


test.only('registration test', async ({page, browserName}) => {
    //https://rahulshettyacademy.com/client/#/auth/register
    await page.goto("https://rahulshettyacademy.com/client/auth/register", {
        waitUntil: 'domcontentloaded'     
        });
   

    const username = await page.getByRole('textbox',{name: 'First Name'});
    const lastname = await page.getByRole('textbox',{name: 'Last Name'});
    const email = await page.getByRole('textbox',{name: 'Email'});
    const phone1 = await page.getByRole('textbox',{name: 'Phone Number'});
    const phone = await page.getByPlaceholder('enter your number');
   
    const password = await page.locator('#userPassword').fill('Password123');
    const confirmpassword = await page.locator('#confirmPassword').fill('Password123');
    const submitbutton = await page.getByRole('link',{name: 'Register'});

    

    await username.fill('Vijay');
    await lastname.fill('Kumar');
    await email.fill('vijayksdet369@gmail.com');
    await phone.fill('9290669133');
    await page.locator('select[formcontrolname="occupation"]').selectOption({ label: 'Scientist' });
    await page.locator('input[value="Male"]').check();
   // await password.fill('Password123');
    //await confirmpassword.fill('Password123');      
    await submitbutton.click();
    //await submitbutton.click();
   // await page.getByRole('heading', { name: 'Registration successful' }).waitFor();   
});













