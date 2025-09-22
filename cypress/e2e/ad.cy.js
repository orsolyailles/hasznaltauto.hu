/// <reference types="cypress" />

import { common } from "../page_objects/common";
import { login } from "../page_objects/login";
import { ad } from "../page-objects/ad";

beforeEach("Open registration page", () => {
  cy.visit(
    "/szemelyauto/ford/puma/ford_puma_1.0_ecoboost_mhev_titanium_dct_2024_modell_ecoboost_hybrid_ford_petranyi-20604181"
  );
  common.clickAcceptCookiesButton();
  ad.clickLoginButton();
  login.performLogin();
});

/* 2) Feladat a)
- Vissza a találati oldalra gomb
- Új keresés indítása gomb
- Kép kinagyítása és bezárása
- Kinagyított kép view-ban a bal oldali geléria bezárása és nyitása
- E-mail cím felfedése gomb
*/

// 2) feladat b)
it("adds car to Park", () => {
  ad.removeFromPark();
  ad.clickParkButton();
  ad.getAddedToParkToast().should("be.visible");
  ad.getAddedToParkToast().should(
    "have.text",
    "A jármű parkolóba helyezése sikeres."
  );
  ad.getParkButton().should(
    "have.attr",
    "data-details--parking-is-in-parking-value",
    "true"
  );
});

/* 2) feladat c)
Rendszeres futásnál mire kell figyelni:
- Rendszeres futásnál érdemes egy teszt hirdetésre írni a teszteket és indítani a futásokat, 
mert egy éles hirdetés bármikor inaktívvá válhat vagy módosulhat.
- Lehet hogy az autó már a Parkban van, ezért úgy oldottam meg, hogy futás előtt kiveszi ha 
ez a helyzet. Ha nincs, akkor nem kattint rá. Gondoltam hogy esetleg a teszt végén vegye ki, 
de nem biztos hogy eljut idáig, és akkor a következő futás failed.
- A belépés lehet még kérdéses, mert van olyan verzió is hogy nem vagyunk belépve, és akkor 
nyilván nincs az autó a Parkolóban. De mivel megírtam, hogy ellenőrizze és vegye ki ebben az esetben, 
így még az elején belépek. Ezt beforeEach-be tettem, de természetesen lehetne csak ennél az egy tesztnél is.
Ennek ellenére lehet egy másik eset is, amikor csak megnyitjuk a linket és a 'Parkolóhoz adom' gombra kattintunk, 
utána bejelentkezünk.
*/

// 2) feladat d)
it("navigates to search with 'Új keresés indítása' button", () => {
  ad.clickUjKeresesInditasaButton();
  cy.url().should("include", "/kereso/szemelyauto");
});

it("reveals email with 'E-mail cím felfedése' button", () => {
  ad.clickRevealEmailButton();
  ad.getEmailAddress().should("be.visible");
  ad.getRevealEmailButton().should("not.be.visible");
});
