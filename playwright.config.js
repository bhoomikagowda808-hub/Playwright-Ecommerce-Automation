// @ts-check
const { devices } = require ('@playwright/test');


const config = {
  testDir: './tests',
  
  timeout: 50 * 1000,  //by default the timeout will be for 30s we can overwrite it by adding this in ms. This is applicable to all the steps
  

  expect : {

    timeout: 5000, // this is for assertion validation
  },
  reporter: 'html',

  use: {
    
    actionTimeout: 10 * 1000,
    navigationTimeout: 50 * 1000,
    browserName : 'chromium' , //which browser we need to run 
    headless : false, // instead of in comments to open in browser we can use this.
    screenshot : "on", // this is for taking ss for each step
    trace : "on" ,// to read the trace logs "trace : "retain-on-failure" this will retain only for failed test cases.
  },

};

module.exports = config

