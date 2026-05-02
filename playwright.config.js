// @ts-check
import { defineConfig } from '@playwright/test';
import { time } from 'node:console';
// The above line imports the defineConfig function and devices object from the @playwright/test package.
// The defineConfig function is used to define the configuration for Playwright tests, and the devices object contains predefined configurations for various devices and browsers.

const config = {
  testDir: './tests', 
  timeout: 30000, // Set the maximum time for each test to 30 seconds. If a test takes longer than this time, it will be considered as failed and will be terminated. This can help prevent tests from hanging indefinitely and ensure that your test suite runs efficiently.
  use: {
    timeout: 10000,
    headless: false,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on',
    screenshot: 'on',
    trace: 'on',  
  },
  projects: [
     {
        browserName: 'chromium',
        use: {browserName: 'chromium'}        
     },
    /* {
        browserName: 'webkit',
        use: {browserName: 'webkit'}
      },  
     {
        browserName: 'firefox',
        use: {browserName: 'firefox'}
      } */
    ],
  expect: {
    timeout: 15000
    //assertions will wait up to 5 seconds for the condition to be met before throwing an error. This can be useful for ensuring that your tests do not fail prematurely due to timing issues, and it allows for a more robust testing experience by giving the application enough time to respond before considering the test as failed.
    // The expect.timeout property sets the maximum time (in milliseconds) that Playwright will wait for an expectation to be met before throwing an error. In this case, it is set to 5000 milliseconds (5 seconds). This means that if an expectation is not met within 5 seconds, Playwright will throw a timeout error. This can be useful for ensuring that your tests do not hang indefinitely and that they fail gracefully when certain conditions are not met within a reasonable time frame.
  }
    
};      

module.exports = config;

// The config object is defined with a testDir property and a use property. The testDir property specifies the directory where your test files are located, and the use property can be used to specify options for the tests, such as browser settings or test hooks.

// The testDir property is important because it tells Playwright where to find your test files. In this case, it is set to './tests', which means that Playwright will look for test files in the 'tests' directory. This allows you to organize your tests in a specific folder and keep your project structure clean.  
  // The testDir property specifies the directory where your test files are located. In this case, it is set to './tests', which means that Playwright will look for test files in the 'tests' directory.

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
// export default defineConfig({
//   testDir: './tests',
//   use: {

//   }
  /* Run tests in files in parallel */
  

  // /* Configure projects for major browsers */
  // projects: [
  //   {
  //     name: 'chromium',
  //     use: { ...devices['Desktop Chrome'] },
  //   },

  //   {
  //     name: 'firefox',
  //     use: { ...devices['Desktop Firefox'] },
  //   },

  //   {
  //     name: 'webkit',
  //     use: { ...devices['Desktop Safari'] },
  //   },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  //],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
// });

