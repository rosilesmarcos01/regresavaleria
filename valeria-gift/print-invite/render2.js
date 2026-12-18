const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 504, height: 696 }, deviceScaleFactor: 600/96 });
  await p.goto('file://' + __dirname + '/invite.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  await p.screenshot({ path: 'out/full-bleed-600dpi.png' });
  await b.close();
})();
