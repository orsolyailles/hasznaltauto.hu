class Common {
  getAcceptCookiesButton() {
    return cy.get("button[id='didomi-notice-agree-button']");
  }

  clickAcceptCookiesButton() {
    this.getAcceptCookiesButton().click();
  }
}

export const common = new Common();
