import { useState } from 'react';
import type { FormEvent } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import { Link } from '../components/ui/LocalizedLink';
import { CONTACT } from '../data/company';
import { trackLead } from '../lib/tracking';
import { useLanguage } from '../hooks/useLanguage';
import { useReveal } from '../hooks/useReveal';

const STEP_KEYS = ['review', 'conversation', 'proposal'] as const;

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Endpoint de la Cloudflare Pages Function que envía el correo por Resend. */
const APPLY_ENDPOINT = '/api/apply';

/** Casilla de autorización de tratamiento de datos (Ley 1581 de 2012). */
const CONSENT_ID = 'apply-consent';
const CONSENT_ERROR_ID = 'apply-consent-error';

const inputClass =
  'w-full rounded-md border border-carbon/55 bg-paper px-4 py-3 text-carbon placeholder:text-carbon-soft/70 focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/30';

export default function Apply() {
  const { t } = useTranslation('apply');
  const lang = useLanguage();
  const steps = useReveal<HTMLDivElement>(0.1);

  // `website` es un campo trampa (honeypot): invisible para humanos; si llega
  // con valor, lo envía un bot y el servidor lo descarta.
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    challenge: '',
    website: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  // Autorización previa, expresa e informada para tratar los datos (Ley 1581 de
  // 2012 y Decreto 1377 de 2013): sin ella no se envía nada.
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const update = (field: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;

    // Si un requerido está vacío o es solo espacios, enfoca el primero. (La
    // validación nativa cubre el vacío; esto cubre además el caso solo-espacios.)
    // La casilla de autorización se valida aquí y no con `required` nativo, para
    // mostrar nuestro mensaje de error traducido y accesible.
    const firstEmpty = !form.name.trim()
      ? 'apply-name'
      : !form.email.trim()
        ? 'apply-email'
        : !form.challenge.trim()
          ? 'apply-challenge'
          : !consent
            ? CONSENT_ID
            : null;
    if (firstEmpty) {
      if (firstEmpty === CONSENT_ID) setConsentError(true);
      document.getElementById(firstEmpty)?.focus();
      return;
    }

    setStatus('sending');
    try {
      // Se envía a la Cloudflare Pages Function, que manda el correo por Resend.
      // Viaja por HTTPS (cifrado en tránsito); no se guarda en ninguna BD.
      const res = await fetch(APPLY_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          challenge: form.challenge.trim(),
          locale: lang,
          consent, // autorización de tratamiento de datos (el servidor exige true)
          website: form.website, // honeypot
        }),
      });

      if (!res.ok) {
        setStatus('error');
        return;
      }

      setStatus('sent');
      trackLead(); // conversión: GA4 generate_lead + Google Ads + Meta Lead
      setForm({ name: '', email: '', company: '', challenge: '', website: '' });
      setConsent(false);
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHeader title={t('header.title')} subtitle={t('header.subtitle')} />

      <section className="relative bg-paper py-20">
        <div className="mx-auto max-w-2xl px-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-carbon/10 bg-surface p-8 shadow-sm md:p-10"
          >
            <div className="grid gap-6">
              {/* Honeypot anti-bots: oculto a usuarios reales (off-screen), los
                  bots tienden a rellenarlo y el servidor descarta esos envíos. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
                value={form.website}
                onChange={(e) => update('website')(e.target.value)}
              />
              <div>
                <label htmlFor="apply-name" className="mb-2 block text-sm font-semibold text-carbon">
                  {t('form.name')} <span className="text-accent-text">*</span>
                </label>
                <input
                  id="apply-name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => update('name')(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="apply-email" className="mb-2 block text-sm font-semibold text-carbon">
                  {t('form.email')} <span className="text-accent-text">*</span>
                </label>
                <input
                  id="apply-email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => update('email')(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="apply-company" className="mb-2 block text-sm font-semibold text-carbon">
                  {t('form.company')}
                </label>
                <input
                  id="apply-company"
                  type="text"
                  maxLength={160}
                  autoComplete="organization"
                  className={inputClass}
                  value={form.company}
                  onChange={(e) => update('company')(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="apply-challenge" className="mb-2 block text-sm font-semibold text-carbon">
                  {t('form.challenge')} <span className="text-accent-text">*</span>
                </label>
                <textarea
                  id="apply-challenge"
                  required
                  rows={6}
                  maxLength={5000}
                  className={inputClass}
                  placeholder={t('form.challengeHint')}
                  value={form.challenge}
                  onChange={(e) => update('challenge')(e.target.value)}
                />
              </div>

              {/* Autorización de tratamiento de datos. El foco visible lo pone la
                  regla global :focus-visible de index.css; la política se abre en
                  otra pestaña para no perder lo escrito en el formulario. */}
              <div>
                <div className="flex items-start gap-3">
                  <input
                    id={CONSENT_ID}
                    type="checkbox"
                    aria-required="true"
                    aria-invalid={consentError || undefined}
                    aria-describedby={consentError ? CONSENT_ERROR_ID : undefined}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-focus"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (e.target.checked) setConsentError(false);
                    }}
                  />
                  <label htmlFor={CONSENT_ID} className="text-sm leading-relaxed text-carbon">
                    <Trans
                      t={t}
                      i18nKey="form.consent"
                      components={{
                        policy: (
                          <Link
                            to="/legal/privacidad"
                            target="_blank"
                            rel="noopener"
                            className="font-medium text-accent-text underline underline-offset-4 hover:no-underline"
                          />
                        ),
                        newTab: <span className="sr-only" />,
                      }}
                    />{' '}
                    <span className="text-accent-text">*</span>
                  </label>
                </div>
                {consentError && (
                  <p
                    id={CONSENT_ERROR_ID}
                    role="alert"
                    className="mt-3 rounded-md border border-red-600/30 bg-red-600/10 px-4 py-2 text-sm font-medium text-carbon"
                  >
                    {t('form.consentError')}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-md bg-accent px-8 py-3.5 font-semibold text-on-accent shadow-lg shadow-accent/25 transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? t('form.sending') : t('form.submit')}
              </button>
              {status === 'sent' && (
                <p role="status" className="rounded-md border border-green-600/30 bg-green-600/10 px-4 py-3 text-sm font-medium text-carbon">
                  {t('form.confirmation')}
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="rounded-md border border-red-600/30 bg-red-600/10 px-4 py-3 text-sm font-medium text-carbon">
                  {t('form.error')}
                </p>
              )}
              <p className="text-sm leading-relaxed text-carbon-soft/75">{t('form.note')}</p>
            </div>
          </form>

          <p className="mt-8 text-center text-carbon-soft/70">
            <span className="font-semibold text-carbon">{t('direct.title')}</span>{' '}
            {t('direct.text')}{' '}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-accent-text hover:underline">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>

      {/* Proceso de selección */}
      <section className="relative bg-surface py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading title={t('steps.title')} />
          <div ref={steps.ref} className="grid gap-8 md:grid-cols-3">
            {STEP_KEYS.map((key, index) => (
              <article
                key={key}
                className={`rounded-xl bg-carbon p-8 text-paper shadow-lg transition-all duration-700 ease-out motion-reduce:transition-none ${
                  steps.visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <span className="text-3xl font-bold text-accent-on-dark">{t(`steps.items.${key}.num`)}</span>
                <h3 className="mt-4 text-xl font-semibold">{t(`steps.items.${key}.title`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">
                  {t(`steps.items.${key}.text`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
