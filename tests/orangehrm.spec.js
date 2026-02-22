const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const PIMPage = require('../pages/PIMPage');
const loginData = require('../testdata/loginData.json');

test('OrangeHRM Automation Flow', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PIMPage(page);

  // Step 1: Navigate and Screenshot Login Page
  await loginPage.navigate();
  await page.screenshot({ path: 'loginPage.png' });

  await loginPage.login(loginData.username, loginData.password);

  // Step 2: Click PIM and Validate
  await dashboardPage.clickPIM();
  await expect(page).toHaveURL(/pim/);

  // Step 3: Add Employee and Validate
  await pimPage.clickAddEmployee();
  const empId = await pimPage.addEmployee(
    loginData.firstName,
    loginData.lastName
  );

  const isPresent = await pimPage.validateEmployeeInList(empId);
  expect(isPresent).toBeTruthy();
});