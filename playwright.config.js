// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'on',
    trace: 'on',
  },

  reporter: [
    ['html', { open: 'always' }]
  ],
});