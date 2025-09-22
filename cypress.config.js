const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.hasznaltauto.hu/",
    username: "teszt@teszt.hu",
    password: "Jelszo123",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
