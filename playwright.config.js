const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  forbidOnly: true,
  timeout: 60000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    browserName: "chromium",
    baseURL: process.env.BASE_URL || "http://localhost:4747",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
  },
});
