/**
 * Clientes del carrusel de la Home (ClientsMarquee), en el orden en que
 * aparecen. Los logos son los oficiales de cada sitio, guardados en
 * public/clientes/. Se pintan como silueta con el color de la paleta, así que
 * el archivo necesita fondo transparente.
 *
 * - `aspect`: ancho / alto del archivo (viewBox del SVG o píxeles del raster).
 * - `height`: alto en px con el que se pinta. Se ajusta a ojo para que los
 *   logos pesen lo mismo visualmente (un wordmark largo y fino necesita menos
 *   alto que uno compacto).
 *
 * Cliente nuevo: logo en public/clientes/ y una entrada aquí.
 */
export const CLIENTS = [
  {
    key: 'endeavor',
    name: 'Endeavor Colombia',
    url: 'https://colombia.endeavor.org/',
    logo: '/clientes/endeavor.svg',
    aspect: 216 / 28,
    height: 26,
  },
  {
    key: 'jaimeBarcenas',
    name: 'Jaime Bárcenas',
    url: 'https://jaimebarcenas.com/',
    logo: '/clientes/jaime-barcenas.svg',
    aspect: 433.846 / 89.672,
    height: 42,
  },
  {
    key: 'aristo',
    name: 'Aristo',
    url: 'https://aristo-web-422799210305.us-central1.run.app/',
    logo: '/clientes/aristo.webp',
    aspect: 913 / 240,
    height: 32,
  },
] as const;

export type Client = (typeof CLIENTS)[number];
