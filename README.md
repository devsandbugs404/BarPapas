# Bar Papas: web nueva en Astro

Rediseño completo de barpapas.es con todo su contenido: carta íntegra con precios, reparto a domicilio, horario, contacto, formulario y los tres textos legales.

## Arrancar

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/ (web estática)
npm run preview
```

## Fotos

Las fotos son las reales del local y, por defecto, se cargan desde el servidor actual (`www.barpapas.es/users/image/…`). Antes de apagar la web antigua, bájalas al proyecto:

```bash
npm run fetch-images                 # las guarda en public/img/
echo "PUBLIC_IMG_BASE=/img/" > .env  # la web pasa a usar las locales
```

Para cambiar una foto basta con sustituir el archivo o editar `src/data/images.ts`. La del bocadillo (342 × 467 px) y la hamburguesa (940 × 640 px) son pequeñas: con fotos nuevas en horizontal de 2000 px o más, todo gana mucho.

## Logo

El logo de la web antigua era un PNG de 272 px. Lo he redibujado en vectorial a partir de la versión más grande que tienen (la de la carta a domicilio), así que se ve nítido a cualquier tamaño:

- `public/logo-bar-papas.svg`: el logo completo, listo para usar fuera de la web.
- `public/favicon.svg`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` e `icon-192/512.png`: el isotipo (la «P» roja en el círculo negro) para la pestaña del navegador, el acceso directo del móvil y `site.webmanifest`.
- En la web se pinta con `<Logo tono="color" />` (píldora blanca, como el original) o `<Logo tono="noche" />` (para fondos oscuros). La portada lo usa como letrero de neón, igual que el de la fachada.

Si tienen el logo original en vectorial (AI, EPS o PDF del diseñador), conviene sustituir los trazados de `src/data/logo.json`.

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Platos, descripciones y precios | `src/data/carta.ts` |
| Teléfono, dirección, horario, zonas de reparto, promoción, alérgenos | `src/data/site.ts` |
| Fotos | `src/data/images.ts` |
| Textos legales | `src/pages/info/legal/tipo/*/lang/es.astro` |

La promoción de la lata de regalo está en `site.ts` con `activa: false` porque en el PDF caducaba en diciembre de 2025. Si sigue vigente, ponla a `true` y actualiza la fecha.

## Formulario de contacto

La web es estática. Sin configurar nada, «Enviar» abre el correo del cliente con el mensaje ya escrito para `info@barpapas.es`. Para que llegue directo, crea un formulario en Formspree, Web3Forms o un Worker de Cloudflare y añade al `.env`:

```
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

Lleva campo trampa contra bots; si quieres captcha, Cloudflare Turnstile encaja bien.

## URLs

Se mantienen las de la web antigua para no perder posicionamiento: `/es`, `/es/carta`, `/es/hamburguesas`, `/es/sandwiches`, `/es/bocadillos`, `/es/raciones-y-ensaladas`, `/es/papas`, `/es/bebidas`, `/es/postres`, `/es/pide-por-telefono`, `/es/contacto` y `/info/legal/tipo/{legal,privacidad,cookies}/lang/es`. `/aviso-legal` redirige al aviso legal.

## Publicar en Cloudflare Pages

Build command `npm run build`, output `dist`, Node 20 o superior. Funciona igual en Netlify o Vercel.

## Animaciones

GSAP + ScrollTrigger y Lenis para el scroll suave. Todo se desactiva con «reducir movimiento» del sistema y la web se lee completa sin JavaScript.

- Portada: la cámara avanza hacia la puerta de la fachada y entra al comedor (`Hero.astro`).
- Papas de la casa: vapor real sobre la foto, dibujado en canvas (`Especialidad.astro`).
- Hamburguesa Papas: zoom por ingrediente con encuadre de cámara (`Anatomia.astro`). Los puntos están medidos sobre la foto actual; si la cambias, ajusta `x`, `y` de cada paso.
- Carta: la foto del plato sigue al cursor (`CartaIndice.astro`) y, en `/es/carta`, cambia según la sección que lees.
- Horario: indica si el bar está abierto ahora mismo, con la hora de Salamanca.
