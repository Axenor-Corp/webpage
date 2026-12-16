import { Link } from '../components/ui/LocalizedLink';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/ui/PageHeader';
import CTABanner from '../components/ui/CTABanner';
import { FARO_ASPECT, FARO_METRICS, FARO_SCREEN_SIZE, faroScreen } from '../data/faro';
import { TOOL_ASPECT, TOOL_COVER } from '../data/autodiagnostico';

/** Cifras de cada tarjeta: las mismas de la página del caso (fuente única). */
const FARO_FIGURES = ['companies', 'canvases', 'modes'] as const;
const HOSTING_FIGURES = ['registered', 'completed', 'reprints'] as const;

/** Cada caso con su captura de portada, con el tamaño y la proporción de su propio set. */
const CASES = [
  { key: 'faro', to: '/casos/faro', image: faroScreen('journey').src, size: FARO_SCREEN_SIZE, aspect: FARO_ASPECT },
  {
    key: 'hosting',
    to: '/casos/autodiagnostico-emprendedores',
    image: TOOL_COVER.src,
    size: TOOL_COVER,
    aspect: TOOL_ASPECT,
  },
] as const;

/** Índice de casos: /casos */
export default function Cases() {
  // faro y hosting: las cifras del índice salen de los namespaces de cada caso.
  const { t } = useTranslation(['cases', 'faro', 'hosting']);

  const figuresOf = (key: (typeof CASES)[number]['key']) =>
    key === 'faro'
      ? FARO_FIGURES.map((k) => ({
          value: FARO_METRICS.find((m) => m.key === k)!.value,
          label: t(`faro:metrics.${k}`),
        }))
      : HOSTING_FIGURES.map((k) => ({
          value: t(`hosting:stats.${k}.value`),
          label: t(`hosting:stats.${k}.label`),
        }));

  return (
    <>
      <PageHeader title={t('header.title')} subtitle={t('header.subtitle')} intro={t('header.intro')} />

      <section className="relative bg-surface py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          {CASES.map(({ key, to, image, size, aspect }) => {
            const figures = figuresOf(key);
            return (
              <Link
                key={key}
                to={to}
                className="group flex flex-col overflow-hidden rounded-xl bg-paper shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={image}
                  width={size.width}
                  height={size.height}
                  alt={t(`items.${key}.imageAlt`)}
                  className={`${aspect} w-full border-b border-carbon/10 object-cover object-top`}
                />
                <div className="flex flex-1 flex-col p-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent-text">
                    {t(`items.${key}.tag`)}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-carbon">{t(`items.${key}.title`)}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-carbon-soft/80">{t(`items.${key}.text`)}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-carbon/10 pt-5">
                    {figures.map(({ value, label }) => (
                      <div key={label} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1 text-xs leading-snug text-carbon-soft/75">{label}</dt>
                        <dd className="text-2xl font-bold text-accent-text">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent-text">
                    {t('view')}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 transition group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mx-auto mt-12 max-w-3xl px-6 text-center text-sm leading-relaxed text-carbon-soft/75">
          {t('note')}
        </p>
      </section>

      <CTABanner secondary="contact" />
    </>
  );
}
