// Zamienia zdjęcia JPG/PNG na WebP przed każdym buildem.
// Źródła: zdjecia-oryginaly/ oraz public/zdjecia/ (można tam wrzucać JPG prosto z Gemini).
// Wynik: public/zdjecia/NAZWA-800.webp i NAZWA-<pełna szerokość, max 1600>.webp
// Wyjątek: og-image → public/zdjecia/og-image.jpg w rozmiarze 1200×630.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const out = path.join('public', 'zdjecia');
const sources = ['zdjecia-oryginaly', out];
const isImg = (f) => /\.(jpe?g|png)$/i.test(f);
// „og-image.jpg.jpg” → „og-image”
const baseName = (f) => f.replace(/(\.(jpe?g|png|webp))+$/i, '').toLowerCase();

fs.mkdirSync(out, { recursive: true });
let made = 0;

for (const dir of sources) {
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).filter(isImg)) {
    const src = path.join(dir, file);
    const name = baseName(file);
    const srcTime = fs.statSync(src).mtimeMs;
    const fresh = (p) => fs.existsSync(p) && fs.statSync(p).mtimeMs >= srcTime;

    if (name === 'og-image') {
      const target = path.join(out, 'og-image.jpg');
      if (path.resolve(src) === path.resolve(target)) continue;
      if (fresh(target)) continue;
      await sharp(src).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(target);
      made++;
      continue;
    }

    const { width } = await sharp(src).metadata();
    const widths = [...new Set([Math.min(800, width), Math.min(1600, width)])];
    for (const w of widths) {
      const target = path.join(out, `${name}-${w}.webp`);
      if (fresh(target)) continue;
      await sharp(src).resize({ width: w }).webp({ quality: 80 }).toFile(target);
      made++;
    }
  }
}
console.log(`[zdjecia] gotowe, nowe pliki WebP: ${made}`);
