class Ad {
  getLoginButton() {
    return cy.get("button").contains("Belépés");
  }

  clickLoginButton() {
    this.getLoginButton().click();
  }

  getParkButton() {
    return cy.get('button[data-controller="details--parking"]');
  }

  clickParkButton() {
    this.getParkButton().click();
  }

  removeFromPark() {
    this.getParkButton()
      .invoke("attr", "data-details--parking-is-in-parking-value")
      .then((isInPark) => {
        if (isInPark === "true") {
          this.getParkButton().click();
        } else {
          cy.log("Car is not in Park");
        }
      });
  }

  getAddedToParkToast() {
    return cy
      .get(".toast-body")
      .contains("A jármű parkolóba helyezése sikeres.");
  }

  getRemoveFromParkToast() {
    return cy.get(".toast-body").contains("A jármű kikerült a parkolóból.");
  }

  getUjKeresesInditasaButton() {
    return cy.get("a[href='/kereso/szemelyauto']");
  }

  clickUjKeresesInditasaButton() {
    this.getUjKeresesInditasaButton().click();
  }

  getRevealEmailButton() {
    return cy.get("button[data-testid='details-seller-email']").first();
  }

  clickRevealEmailButton() {
    this.getRevealEmailButton().click();
  }

  getEmailAddress() {
    return cy.get("a[href='mailto:fordstorebudaors@fordpetranyi.hu']").first();
  }
}
export const ad = new Ad();

//<div class="toast-body text-center rounded-2 text-bg-success text-white">A jármű parkolóba helyezése sikeres.</div>
//<div class="toast-body text-center rounded-2 text-bg-success text-white">A jármű kikerült a parkolóból.</div>
