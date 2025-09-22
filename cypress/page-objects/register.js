class Registration {
  getNameInputField() {
    return cy.get("input[name='name']");
  }

  fillNameInputField(name) {
    this.getNameInputField().type(name);
  }

  getEmailInputField() {
    return cy.get("input[name='email']");
  }

  fillEmailInputField(email) {
    this.getEmailInputField().type(email);
  }

  getEmailAgainInputField() {
    return cy.get("input[name='confirmEmail']");
  }

  fillEmailAgainInputField(email) {
    this.getEmailAgainInputField().type(email);
  }

  getZipcodeInputField() {
    return cy.get("div.MuiInputBase-root input[role='combobox']");
  }

  fillZipcodeInputField(zipcode, city) {
    this.getZipcodeInputField().type(zipcode);
    cy.contains(city).should("be.visible").click();
  }

  getPasswordInputField() {
    return cy.get("input[name='password']");
  }

  fillPasswordInputField(password) {
    this.getPasswordInputField().type(password);
  }

  getPasswordAgainInputField() {
    return cy.get("input[name='confirmPassword']");
  }

  fillPasswordAgainInputField(password) {
    this.getPasswordAgainInputField().type(password);
  }

  fillAllRegistrationData(name, email, zipcode, city, password) {
    this.fillNameInputField(name);
    this.fillEmailInputField(email);
    this.fillEmailAgainInputField(email);
    this.fillZipcodeInputField(zipcode, city);
    this.fillPasswordInputField(password);
    this.fillPasswordAgainInputField(password);
  }

  getASZFCheckbox() {
    return cy.get('a[href="/aszf"]').parent();
  }

  clickASZFCheckbox() {
    this.getASZFCheckbox().click();
  }

  getRegistrationButton() {
    return cy.get("button[data-testid='submit-button']");
  }

  clickRegistrationButton() {
    this.getRegistrationButton().click();
  }

  getNameErrorMessage() {
    return cy.get(
      "div.MuiFormControl-root:has(input[name='name']) > p.MuiFormHelperText-root"
    );
  }

  getEmailErrorMessage() {
    return cy.get(
      "div.MuiFormControl-root:has(input[name='email']) > p.MuiFormHelperText-root"
    );
  }

  getEmailAgainErrorMessage() {
    return cy.get(
      "div.MuiFormControl-root:has(input[name='confirmEmail']) > p.MuiFormHelperText-root"
    );
  }
}

export const registration = new Registration();
