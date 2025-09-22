/// <reference types="cypress" />

import { common } from "../page_objects/common";
import { registration } from "../page-objects/register";
import { success } from "../page-objects/sikeresRegisztracio";

beforeEach("Open registration page", () => {
  cy.visit("/regisztracio");
  common.clickAcceptCookiesButton();
});

// 1) Feladat a)

it("triggers error message for incorrect name", () => {
  registration.fillNameInputField("A");
  registration.getEmailInputField().click();
  registration
    .getNameErrorMessage()
    .should("have.text", "A névnek legalább 3 karakternek kell lennie.");
});

it("triggers error message for not matching emails", () => {
  registration.fillEmailInputField("test1@test.hu");
  registration.fillEmailAgainInputField("test2@test.hu");
  registration.getNameInputField().click();
  registration
    .getEmailAgainErrorMessage()
    .should("have.text", "Az email címek nem egyeznek.");
});

it("triggers error message for empty name input field", () => {
  registration.getNameInputField().click();
  registration.getEmailInputField().click();
  registration
    .getNameErrorMessage()
    .should("have.text", "A mező kitöltése kötelező.");
});

// 1) Feladat b)

it("registers with valid data", () => {
  const email = `teszt${Date.now()}@teszt.hu`;
  registration.fillAllRegistrationData(
    "Teszt Elek",
    email,
    "1101",
    "1101 Budapest",
    "Jelszo123"
  );
  registration.clickASZFCheckbox();
  registration.clickRegistrationButton();
  success.getRegistrationSuccessTitle().should("be.visible");
  success.getRegistrationSuccessBody().should("be.visible");
  success.getBackToMainPageButton().should("be.visible");
});

/*  Nehézségek:
 - Checkboxoknak nincs egyedi ID-ja. Ezt úgy oldottam meg hogy az ÁSZF link alapján keres, és a parentre, a szövegre kattint.
 - Hibaüzeneteknek nincs egyedi ID-ja. Ezt úgy oldottam meg, hogy a mező alapján keresem a szülő div-et, és azon belül a p elemet.
 - Az irányítószám beírásánál pluszban ki kell választani a várost. - A megoldásomat sajnos nem tudom ellenőrizni, mert védve van a hasznaltauto.hu és nem fut a Cypress.
 - Cookie-k elfogadása. - Szerintem ez minden teszt előtt megjelenne, így a beforeEach-be tettem.
 - Verify you are human megjelenése random. - Feltételesen ellenőrizném, ha megjelenik akkor kattintok rá.
 - Legnagyobb nehézség, hogy nem tudtam futtatni a megírt teszteket.
 */
