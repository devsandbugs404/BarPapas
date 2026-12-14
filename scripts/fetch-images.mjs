// Descarga las fotos y el logo actuales de barpapas.es a public/img/
// Uso: npm run fetch-images   y luego crea .env con PUBLIC_IMG_BASE=/img/
import { mkdir, writeFile } from 'node:fs/promises';

const base = 'https://www.barpapas.es/users/image/';
const files = [
  'portada.png', 'imagen_1518682056.jpg', 'imagen_1527769712.jpg', 'imagen_1557130335.jpg',
  'imagen_1557130366.jpg', 'imagen_1557130387.jpg', 'imagen_1557130416.jpg', 'imagen_1557130426.jpg',
  'imagen_1518695564.jpg', 'imagen_1518695724.jpg',
];
const extra = { 'logo.png': 'https://www.barpapas.es/skins/BaseM/img/logo.png' };

await mkdir('public/img', { recursive: true });
const jobs = [...files.map((f) => [f, base + f]), ...Object.entries(extra)];
for (const [name, url] of jobs) {
  const r = await fetch(url);
  if (!r.ok) { console.error(`✗ ${name} (${r.status})`); continue; }
  await writeFile(`public/img/${name}`, Buffer.from(await r.arrayBuffer()));
  console.log(`✓ ${name}`);
}
console.log('\nListo. Crea un archivo .env con:  PUBLIC_IMG_BASE=/img/');
