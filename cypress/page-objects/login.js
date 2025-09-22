class Login {
  getUsernameInputField() {
    return cy.get("div[data-testid='loginform-username']");
  }

  fillUsernameInputField(username) {
    this.getUsernameInputField().type(username);
  }

  getPasswordInputField() {
    return cy.get("div[data-testid='loginform-password']");
  }

  fillPasswordInputField(password) {
    this.getPasswordInputField().type(password);
  }

  getLoginButton() {
    return cy.get("button[data-testid='loginform-submit']");
  }

  clickLoginButton() {
    this.getLoginButton().click();
  }

  performLogin() {
    this.fillUsernameInputField(Cypress.config("username"));
    this.fillPasswordInputField(Cypress.config("password"));
    this.clickLoginButton();
  }
}

export const login = new Login();
