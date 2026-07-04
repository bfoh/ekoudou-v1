// Downloads FIND Real Estate assets to public/. Run: node scripts/download-assets.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const MEDIA = 'https://findrealestate.com/_next/static/media/';
const IMG_DIR = 'public/images';
const VID_DIR = 'public/videos';
const SEO_DIR = 'public/seo';

// [destName, sourceUrl]
const images = [
  ['back.jpg', MEDIA + 'back.f53e9773.jpg'],
  ['house.png', MEDIA + 'house.8ed9b3db.png'],
  ['cloud.png', MEDIA + 'cloud.c8800fa9.png'],
  ['smoke.png', MEDIA + 'smoke.9f683cb4.png'],
  ['agents-1.jpg', MEDIA + '1.e7a1ff18.jpg'],
  ['agents-2.jpg', MEDIA + '2.58bf2fb8.jpg'],
  ['agents-3.jpg', MEDIA + '3.483e04ae.jpg'],
  ['agents-4.jpg', MEDIA + '4.ea5fa732.jpg'],
  ['fa-1.jpg', MEDIA + '1.f6e8f2e8.jpg'],
  ['fa-2.jpg', MEDIA + '2.41633fa6.jpg'],
  ['fa-3.jpg', MEDIA + '1.52131ac7.jpg'],
  ['buy.jpg', MEDIA + 'buy.fed72bc8.jpg'],
  ['sell.jpg', MEDIA + 'sell.90b8e66b.jpg'],
  ['rent.jpg', MEDIA + 'rent.6736c732.jpg'],
  ['mortgage-services.jpg', MEDIA + 'mortgage-services.e92904b1.jpg'],
  ['property-management.jpg', MEDIA + 'property-management.7a9cbb34.jpg'],
  ['development.jpg', MEDIA + 'development.0de63e1b.jpg'],
  ['outro-bg.jpg', MEDIA + 'bg.ec610793.jpg'],
  ['blog-1.png', 'https://fresh-boot-3c0a0dc212.media.strapiapp.com/nyc_604e40fa02.png'],
  ['blog-2.jpg', 'https://fresh-boot-3c0a0dc212.media.strapiapp.com/jonathan_gong_tl3jdt_Z_u_YM_unsplash_5f055e7e75.jpg'],
  ['blog-3.jpg', 'https://fresh-boot-3c0a0dc212.media.strapiapp.com/gregreese_building_6662138_1920_96e6ea69b1.jpg'],
];
const videos = [['why-us.mp4', 'https://findrealestate.com/videos/why-us.mp4']];
const seo = [
  ['favicon.ico', 'https://findrealestate.com/favicon.ico'],
  ['icon.svg', 'https://findrealestate.com/icon.svg?4da604c165d9faaa'],
  ['apple-icon.png', 'https://findrealestate.com/apple-icon.png?a541775b48fe0eb0'],
  ['opengraph-image.png', 'https://findrealestate.com/opengraph-image.png?8c59c28bc49b67f5'],
];

async function fetchOne([name, url], dir) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) { console.error(`✗ ${name} (${res.status}) ${url}`); return false; }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(join(dir, name), buf);
    console.log(`✓ ${name} (${(buf.length / 1024).toFixed(0)}kb)`);
    return true;
  } catch (e) { console.error(`✗ ${name}: ${e.message}`); return false; }
}

async function batch(list, dir) {
  await mkdir(dir, { recursive: true });
  for (let i = 0; i < list.length; i += 4) {
    await Promise.all(list.slice(i, i + 4).map((x) => fetchOne(x, dir)));
  }
}

await batch(images, IMG_DIR);
await batch(videos, VID_DIR);
await batch(seo, SEO_DIR);
console.log('Done.');
