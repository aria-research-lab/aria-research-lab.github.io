// Browser tests of the project catalog, run against a finished build instead of a server:
//   JEKYLL_ENV=production bundle exec jekyll build && npm run test:projects
// SITE_DIR picks another build folder. CHROMIUM_PATH picks an installed browser.
module.exports = {
  testDir: __dirname,
  timeout: 30000,
  fullyParallel: true,
  use: {
    baseURL: "https://aria-research-lab.github.io",
    permissions: ["clipboard-read", "clipboard-write"],
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
};
