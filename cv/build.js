// Render cv/cv.html to the published one-page PDF.
// Usage: node cv/build.js   (needs Playwright with Chromium)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = path.join(__dirname, 'cv.html');
  const out = path.join(__dirname, '..', 'jari-timonen-cv.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('wrote ' + out);
})();
