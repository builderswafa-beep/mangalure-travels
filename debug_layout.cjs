
const { chromium } = require('playwright');
(async () => {
  try {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('http://localhost:5174/explore');
    const h1 = page.locator('h1');
    const eyebrow = page.locator('.explore-hero__eyebrow');
    const contentCol = page.locator('.explore-hero__content-col');
    const container = page.locator('.explore-hero__container');
    console.log('container:', await container.boundingBox());
    console.log('contentCol:', await contentCol.boundingBox());
    console.log('eyebrow:', await eyebrow.boundingBox());
    console.log('h1:', await h1.boundingBox());
    const h1Styles = await h1.evaluate(el => {
      const s = window.getComputedStyle(el);
      return { display: s.display, position: s.position, margin: s.margin, float: s.float, textAlign: s.textAlign };
    });
    console.log('h1Styles:', h1Styles);
    await browser.close();
  } catch (err) {
    console.error('Err:', err.message);
  }
})();
