// Renders reel.html frame by frame.
// usage: node record.mjs <absolute path to reel.html> <frames dir> [fps] [t1,t2,... stills only]
import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const [,, html, outDir, fpsArg, only] = process.argv;
const fps = +(fpsArg || 30);
const TL = JSON.parse(fs.readFileSync(new URL('./timeline.json', import.meta.url), 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  channel: 'chrome', // uses the installed Google Chrome
  headless: true, args: ['--hide-scrollbars', '--allow-file-access-from-files']
});
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
await page.evaluateOnNewDocument(tl => { window.TL = tl; }, TL);
await page.goto('file:///' + html.replace(/\\/g, '/'), { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);

const times = only ? only.split(',').map(Number) : Array.from({ length: Math.round(TL.total * fps) }, (_, i) => i / fps);
let i = 0;
for (const t of times) {
  await page.evaluate(t => window.render(t), t);
  const name = only ? `still_${t}.png` : `f${String(i).padStart(5, '0')}.jpg`;
  await page.screenshot({ path: path.join(outDir, name), type: only ? 'png' : 'jpeg', quality: only ? undefined : 94 });
  if (++i % 150 === 0) console.log(i, '/', times.length);
}
await browser.close();
console.log('done', times.length);
