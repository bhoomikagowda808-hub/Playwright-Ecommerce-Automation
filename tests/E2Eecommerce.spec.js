const { test, expect } = require('@playwright/test');
 
 
 
 
test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "automationtests2@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Test@#08");
   await page.getByRole('button',{name: "Login"}).click();
  // await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   await page.locator(".card-body").filter({hasText: "ZARA COAT 3"})
   .getByRole("button",{name: "Add to Cart"}).click(); // first we are locating the whole card body and in that we afre filetering for ZARA COAT 3 and in that card body we are finding the add to cart button

 
   await page.getByRole("listitem").getByRole('button',{name: "Cart"}).click(); // here we are first seraching for all the listitem and in that we are locating the cart button to click.
   
 
   await page.locator("div li").first().waitFor(); // waiting for the list of items to be visible in the cart page
   await expect(page.getByText("ZARA COAT 3")).toBeVisible(); // to check whether we have ZARA COAT 3 text in the page
   await page.getByRole("button", {name: "Checkout"}).click(); // to click on the checkout button
 
   await page.getByPlaceholder('Select Country').pressSequentially("ind");
   await page.getByRole("button", {name: "India"}).nth(1).click();
   
   
   await page.getByText("PLACE ORDER").click(); // locator of the place order button and to click on it
   await expect(page.getByText("Thankyou for the order")).toBeVisible();
   
   
})





