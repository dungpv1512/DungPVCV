/**
 * Copies the CV PDF(s) from the repository root into public/ so the site always serves the latest CV.
 * Runs automatically before `npm run dev`, `npm test` and `npm run build` (npm pre-scripts).
 * Spec: openspec/specs/cv-content → "Downloadable PDF CV".
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const pdfs = readdirSync(root).filter((name) => name.toLowerCase().endsWith('.pdf'));

if (pdfs.length === 0) {
  console.warn('[sync-cv-pdf] No PDF in the repository root; public/ left unchanged.');
} else {
  mkdirSync(publicDir, { recursive: true });
  for (const name of pdfs) {
    const source = join(root, name);
    const target = join(publicDir, name);
    if (existsSync(target) && readFileSync(source).equals(readFileSync(target))) continue;
    copyFileSync(source, target);
    console.log(`[sync-cv-pdf] public/${name} updated from the repository root.`);
  }
}
