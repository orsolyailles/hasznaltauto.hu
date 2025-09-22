class SikeresRegisztracio {
  getRegistrationSuccessTitle() {
    return cy.contains("Sikeres regisztráció!");
  }

  getRegistrationSuccessBody() {
    return cy.contains(
      "Az aktiváláshoz szükséges információkat elküldtük a megadott e-mail címre."
    );
  }

  getBackToMainPageButton() {
    return cy.get("a[href='/']").contains("Vissza a főoldalra");
  }
}

export const success = new SikeresRegisztracio();
