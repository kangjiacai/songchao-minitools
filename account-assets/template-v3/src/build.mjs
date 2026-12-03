import puppeteer from '/workspace/xhs/note41/src/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = '/workspace/xhs/template-v3-trial';
const SRC = path.join(ROOT, 'src');
mkdirSync(path.join(ROOT, 'inspect'), { recursive: true });

const slides = [
  { id: 'cover',     file: 'sample01-cover.png',     html: 'slide01.html' },
  { id: 'structure', file: 'sample02-structure.png', html: 'slide02.html' },
  { id: 'compare',   file: 'sample03-compare.png',   html: 'slide03.html' },
  { id: 'closing',   file: 'sample04-closing.png',   html: 'slide04.html' },
];

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'shell',
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1440, deviceScaleFactor: 2 });

for (const s of slides) {
  const url = pathToFileURL(path.join(SRC, s.html)).href;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(async () => {
    await Promise.all([...document.images].map((img) =>
      img.complete ? null : new Promise((res) => { img.onload = res; img.onerror = res; })
    ));
    if (document.fonts) await document.fonts.ready;
  });
  await new Promise((r) => setTimeout(r, 200));
  const dest = path.join(ROOT, `_render-${s.id}.png`);
  await page.screenshot({ path: dest, type: 'png' });
  console.log('wrote', dest);
}
await browser.close();

execSync(`python3 << 'PY'
from PIL import Image
import os
ROOT = "/workspace/xhs/template-v3-trial"
mapping = [
    ("_render-cover.png", "sample01-cover.png"),
    ("_render-structure.png", "sample02-structure.png"),
    ("_render-compare.png", "sample03-compare.png"),
    ("_render-closing.png", "sample04-closing.png"),
]
slides = []
for src, dest in mapping:
    im = Image.open(os.path.join(ROOT, src)).convert("RGB")
    im = im.resize((1080, 1440), Image.Resampling.LANCZOS)
    im.save(os.path.join(ROOT, dest), "PNG", optimize=True)
    slides.append(im)
    print("saved", dest, im.size)

cover = slides[0]
thumb = cover.resize((180, 240), Image.Resampling.LANCZOS)
thumb.save(os.path.join(ROOT, "inspect/cover-thumb-180.png"), "PNG")
big = thumb.resize((720, 960), Image.Resampling.NEAREST)
big.save(os.path.join(ROOT, "inspect/cover-thumb-180-4x.png"), "PNG")

pad, tw, th = 28, 270, 360
sheet = Image.new("RGB", (pad * 3 + tw * 2, pad * 3 + th * 2), (245, 229, 206))
for i, im in enumerate(slides):
    r, c = divmod(i, 2)
    tile = im.resize((tw, th), Image.Resampling.LANCZOS)
    sheet.paste(tile, (pad + c * (tw + pad), pad + r * (th + pad)))
sheet.save(os.path.join(ROOT, "sheet.png"), "PNG")
print("sheet and thumbs done")
PY`)
console.log('done');
