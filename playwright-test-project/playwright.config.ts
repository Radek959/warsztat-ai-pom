import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
  expect: {
    timeout: 5000,
    // Visual comparison settings
    toHaveScreenshot: {
      threshold: 0.2,
    },
    toMatchSnapshot: {
      threshold: 0.2,
    },
  },
  reporter: "html",
  use: {
    headless: true,
    browserName: "chromium",
    // Visual testing settings
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "visual-tests",
      testMatch: "**/visual-*.spec.ts",
      use: {
        browserName: "chromium",
        viewport: { width: 1280, height: 720 },
        // Consistent settings for visual tests
        colorScheme: "light",
        screenshot: "only-on-failure",
      },
    },
    {
      name: "functional-tests",
      testIgnore: "**/visual-*.spec.ts",
      use: {
        browserName: "chromium",
      },
    },
  ],
});
