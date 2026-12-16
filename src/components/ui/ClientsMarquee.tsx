import { useTranslation } from 'react-i18next';
import { CLIENTS, type Client } from '../../data/clients';

/**
 * Cuántas veces se repite la lista dentro de cada mitad de la pista. Cada
 * mitad debe ser más ancha que la pantalla para que el bucle no deje huecos:
 * con 3 logos, 3 repeticiones dan ~2.600 px por mitad (cubre monitores de
 * 2560 px). Si cambia, ajustar --animate-marquee en index.css.
 */
const REPEAT_PER_HALF = 3;

/** Pista completa: dos mitades idénticas. La animación desplaza -50%. */
const TRACK: { client: Client; copy: number }[] = Array.from(
  { length: REPEAT_PER_HALF * 2 },
  (_, copy) => CLIENTS.map((client) => ({ client, copy })),
).flat();

/**
 * Diseño estático (una fila centrada, sin copias): con prefers-reduced-motion
 * y mientras un logo tiene el foco de teclado, para que el enlace enfocado
 * siempre esté a la vista.
 */
const STATIC_TRACK =
  'motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-8 ' +
  'group-has-[:focus-visible]:w-full group-has-[:focus-visible]:animate-none group-has-[:focus-visible]:flex-wrap group-has-[:focus-visible]:justify-center group-has-[:focus-visible]:gap-y-8';
const STATIC_HIDDEN = 'motion-reduce:hidden group-has-[:focus-visible]:hidden';

/**
 * Banda "Nuestros clientes" de la Home: solo los logos, en un carrusel
 * automático e infinito (CSS puro, igual en el HTML prerenderizado). Se pausa
 * al pasar el ratón. Con prefers-reduced-motion, o al navegar con teclado por
 * los logos, se queda quieto en una fila centrada.
 *
 * Cada logo se pinta como silueta (mask-image) con el color paper de la
 * paleta, para que todos se lean igual sobre el fondo oscuro sea cual sea su
 * color original. Solo la primera copia de la lista es accesible: las
 * repeticiones del bucle van con aria-hidden y fuera del orden de tabulación.
 */
export default function ClientsMarquee() {
  const { t } = useTranslation('home');

  return (
    <section
      id="clientes"
      aria-labelledby="clients-title"
      className="relative scroll-mt-16 overflow-x-clip bg-carbon py-16"
    >
      <h2
        id="clients-title"
        className="mb-10 px-6 text-center text-xs font-semibold uppercase tracking-[0.3em] text-paper/70"
      >
        {t('clients.title')}
      </h2>

      <div className="group relative [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] motion-reduce:[mask-image:none] has-[:focus-visible]:[mask-image:none]">
        <ul className={`flex w-max items-center animate-marquee group-hover:[animation-play-state:paused] ${STATIC_TRACK}`}>
          {TRACK.map(({ client, copy }) => {
            const isCopy = copy > 0;
            const src = `url(${client.logo})`;
            return (
              <li
                key={`${client.key}-${copy}`}
                aria-hidden={isCopy || undefined}
                className={`shrink-0 px-10 md:px-14 ${isCopy ? STATIC_HIDDEN : ''}`}
              >
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isCopy ? -1 : undefined}
                  aria-label={`${client.name} ${t('clients.newTab')}`}
                  className="group/logo block rounded-md p-2"
                >
                  <span
                    aria-hidden="true"
                    className="block bg-paper/70 transition-colors [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] group-hover/logo:bg-paper"
                    style={{
                      width: Math.round(client.height * client.aspect),
                      height: client.height,
                      maskImage: src,
                      WebkitMaskImage: src,
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                    }}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
