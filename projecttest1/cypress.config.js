const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    supportFile: false  // <-- Add this line inside the `e2e` object
  },
  watchForFileChanges:false
});
