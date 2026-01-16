const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // enable if show log in terminal
      // on('task', {
      //   log(message) {
      //     console.log(message)
      //     return null
      //   },
      // })
    },
  },
});
