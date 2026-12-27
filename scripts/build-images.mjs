// Builds responsive portrait WebP files and the 1200x630 social share image
// from public/assets/akash/portrait-source.jpg.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'public/assets/akash/portrait-source.jpg';
const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

for (const width of [1100, 720, 420]) {
  await sharp(SRC)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`${OUT}/portrait-${width}.webp`);
}

// Crop portrait cleanly for the right side of the Open Graph card.
const portrait = await sharp(SRC)
  .resize({ width: 520, height: 630, fit: 'cover', position: 'top' })
  .toBuffer();

const fadeOverlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#07070a" stop-opacity="1" />
        <stop offset="0.58" stop-color="#07070a" stop-opacity="1" />
        <stop offset="0.78" stop-color="#07070a" stop-opacity="0" />
        <stop offset="0.93" stop-color="#07070a" stop-opacity="0" />
        <stop offset="1" stop-color="#07070a" stop-opacity="0.45" />
      </linearGradient>
      <radialGradient id="glow" cx="76%" cy="42%" r="48%">
        <stop offset="0" stop-color="#e5132b" stop-opacity="0.32" />
        <stop offset="1" stop-color="#e5132b" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#fade)" />
    <rect width="1200" height="630" fill="url(#glow)" />
    <text x="72" y="295" font-family="Impact, 'Arial Narrow', sans-serif" font-size="136" fill="#f4f1ec" letter-spacing="6">AKASH</text>
    <text x="78" y="348" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="25" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
    <text x="78" y="416" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="4">FULL-STACK • AI / ML • AGENTIC AI</text>
  </svg>
`);

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    { input: portrait, left: 680, top: 0 },
    { input: fadeOverlay, left: 0, top: 0 },
  ])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('Portrait and OG images built.');
