import fs from 'node:fs';
import path from 'node:path';

// Zdjęcia leżą w public/zdjecia/ jako NAZWA-<szerokość>.webp (np. hero-800.webp).
// Tworzy je scripts/zdjecia.mjs z plików JPG/PNG. Brak pliku = zaślepka.
const dir = path.join(process.cwd(), 'public', 'zdjecia');

export function photoSizes(name: string): number[] {
  if (!fs.existsSync(dir)) return [];
  const re = new RegExp(`^${name}-(\\d+)\\.webp$`);
  return fs
    .readdirSync(dir)
    .map((f) => f.match(re)?.[1])
    .filter(Boolean)
    .map(Number)
    .sort((a, b) => a - b);
}

export function fileExists(file: string): boolean {
  return fs.existsSync(path.join(dir, file));
}
