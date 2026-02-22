class PIMPage {
  constructor(page) {
    this.page = page;

    // PIM Menu
    this.pimMenu = page.locator('//span[text()="PIM"]');

    // Add Employee Section
    this.addEmployeeBtn = page.locator('a:has-text("Add Employee")');
    this.firstName = page.locator('input[name="firstName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator('(//input[contains(@class,"oxd-input")])[5]');
    this.saveBtn = page.locator('button:has-text("Save")');

    // Employee List Section
    this.employeeListTab = page.locator('a:has-text("Employee List")');
    this.searchEmployeeIdInput = page.locator('(//input[contains(@class,"oxd-input")])[2]');
    this.searchBtn = page.locator('button:has-text("Search")');
  }

  // Click Add Employee
  async clickAddEmployee() {
    await this.addEmployeeBtn.click();
  }

  // Add Employee and return generated ID
  async addEmployee(firstName, lastName) {
    const generatedId = Math.floor(10000 + Math.random() * 90000);

    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);

    // Clear default ID and enter new one
    await this.employeeIdInput.fill('');
    await this.employeeIdInput.fill(generatedId.toString());

    await this.saveBtn.click();

    // Wait until personal details page loads
    await this.page.waitForURL(/viewPersonalDetails/);

    return generatedId;
  }

  // Validate Employee in Employee List
  async validateEmployeeInList(empId) {

    // Click PIM menu to go back
    await this.pimMenu.click();

    // Wait for Employee List page
    await this.page.waitForURL(/viewEmployeeList/);

    // Search using Employee ID
    await this.searchEmployeeIdInput.fill(empId.toString());
    await this.searchBtn.click();

    // Wait for table results
    const employeeRow = this.page.locator(`//div[text()="${empId}"]`);
    await employeeRow.waitFor({ timeout: 10000 });

    return await employeeRow.isVisible();
  }
}

module.exports = PIMPage;