// Fotos reales del local, tal y como están en barpapas.es.
// Por defecto se sirven desde el servidor actual. Para alojarlas en la propia web:
//   1) npm run fetch-images   (las descarga a public/img/)
//   2) crea un .env con PUBLIC_IMG_BASE=/img/
const LOCAL = import.meta.env.PUBLIC_IMG_BASE as string | undefined;
const BASE = LOCAL ?? 'https://www.barpapas.es/users/image/';

export const files = {
  fachada: 'portada.png',
  interior: 'imagen_1518682056.jpg',
  papasCasa: 'imagen_1527769712.jpg',
  hamburguesas: 'imagen_1557130335.jpg',
  sandwiches: 'imagen_1557130366.jpg',
  bocadillos: 'imagen_1557130387.jpg',
  raciones: 'imagen_1557130416.jpg',
  papas: 'imagen_1557130426.jpg',
  bebidas: 'imagen_1518695564.jpg',
  postres: 'imagen_1518695724.jpg',
} as const;

export const img = Object.fromEntries(
  Object.entries(files).map(([k, v]) => [k, BASE + v]),
) as Record<keyof typeof files, string>;

export const logo = LOCAL ? `${LOCAL}logo.png` : 'https://www.barpapas.es/skins/BaseM/img/logo.png';
