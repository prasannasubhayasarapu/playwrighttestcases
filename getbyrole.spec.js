const{test,expect}=require('@playwright/test');
test('getbyrole',async({page})=>{
    await page.goto('https://www.demoblaze.com/');
await page.getByRole('link',{name:'Phones'}).click();
const firstp=page.locator('.card-title a').first();
const names=await firstp.innerText();
console.log(names);

})
