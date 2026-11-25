// Gebruik: node tools/render-og.js "3e van 9" "4–3" "69"
// Maakt og.png (1200x630) in de hoofdmap. Vereist Playwright met Chromium.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const [stand, balans, punten] = process.argv.slice(2);
  if (!stand || !balans || !punten) { console.error('args: "<stand>" "<balans>" "<punten>"'); process.exit(1); }
  const root = path.resolve(__dirname, '..');
  let html = fs.readFileSync(path.join(__dirname, 'og-template.html'), 'utf8')
    .replace('__STAND__', stand).replace('__BALANS__', balans).replace('__PUNTEN__', punten);
  const tmp = path.join(__dirname, '_og.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + tmp); await p.waitForTimeout(1500);
  await p.screenshot({ path: path.join(root, 'og.png') }); await b.close(); fs.unlinkSync(tmp);
  console.log('og.png bijgewerkt:', stand, balans, punten);
})();
