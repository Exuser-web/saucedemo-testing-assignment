
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  // Run tests one by one
  fullyParallel: false,

  // Maximum time for each test
  timeout: 30000,

  // Show test results in terminal
  reporter: 'list',

  use: {
    // Website URL
    baseURL: 'https://www.saucedemo.com/',

    // Browser settings
    browserName: 'chromium',
    headless: true,

    // Capture screenshots when tests fail
    screenshot: 'only-on-failure',

    // Save trace when tests fail
    trace: 'retain-on-failure',
  },
});
