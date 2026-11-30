import { defineConfig } from "vitest/config"
import { playwright } from "@vitest/browser-playwright"
import solid from "vite-plugin-solid"

export default defineConfig({
  plugins: [solid()],
  test: {
    browser: {
      enabled: true,
      provider: playwright({
        launchOptions: {
          executablePath: process.env.PLAYWRIGHT_LAUNCH_OPTIONS_EXECUTABLE_PATH,
        },
      }),
      // https://vitest.dev/config/browser/playwright
      instances: [
        { browser: "chromium" },
        // { browser: "firefox" },
        // { browser: 'webkit' },
      ],
    },
  },
})
