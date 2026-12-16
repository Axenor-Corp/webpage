import { Link } from './LocalizedLink';
import { useTranslation } from 'react-i18next';
import LinkedInIcon from './LinkedInIcon';
import Logo from './Logo';
import { APPLY_ROUTE, COMPANY_LINKEDIN, CONTACT, NAV_ROUTES } from '../../data/company';
import { usePrivacyStore } from '../../store/usePrivacyStore';
import { trackContactClick } from '../../lib/tracking';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const links = [...NAV_ROUTES.filter(({ path }) => path !== '/'), APPLY_ROUTE];
  const openPrivacyCenter = usePrivacyStore((s) => s.openPrivacyCenter);

  return (
    <footer className="relative bg-carbon py-14 text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        <div>
          <Logo to="/" size={20} wordmarkClass="text-base" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
            {t('footer.tagline')}
          </p>
          <a
            href={COMPANY_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block text-paper/60 transition-colors hover:text-accent-on-dark"
            aria-label="LinkedIn Axenor Corporations"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
        </div>

        <nav aria-label={t('footer.navTitle')}>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-paper/60">
            {t('footer.navTitle')}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {links.map(({ path, key }) => (
              <li key={path}>
                <Link to={path} className="text-sm text-paper/70 transition-colors hover:text-accent-on-dark">
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/insights" className="text-sm text-paper/70 transition-colors hover:text-accent-on-dark">
                {t('footer.insights')}
              </Link>
            </li>
            <li>
              <Link to="/glosario" className="text-sm text-paper/70 transition-colors hover:text-accent-on-dark">
                {t('footer.glossary')}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-paper/60">
            {t('footer.contactTitle')}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
            <li>
              <a href={`mailto:${CONTACT.email}`} onClick={() => trackContactClick('email')} className="break-all transition-colors hover:text-accent-on-dark">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} onClick={() => trackContactClick('phone')} className="transition-colors hover:text-accent-on-dark">
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>Bogotá, Colombia</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-paper/10 px-6 pt-6">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          {/* el año sale del build en el HTML prerenderizado: puede diferir del
              del navegador (cambio de año) sin que sea un error de hidratación */}
          <p className="text-sm text-paper/60" suppressHydrationWarning>
            © {year} Axenor Corporations S.A.S · {t('footer.rights')}
          </p>
          <div className="flex flex-col gap-2 md:items-end">
            <nav className="flex flex-wrap gap-5 text-sm text-paper/60" aria-label={t('footer.legalLabel')}>
              <Link to="/legal/privacidad" className="transition-colors hover:text-accent-on-dark">
                {t('footer.privacy')}
              </Link>
              <Link to="/legal/terminos" className="transition-colors hover:text-accent-on-dark">
                {t('footer.terms')}
              </Link>
            </nav>
            <button
              type="button"
              onClick={openPrivacyCenter}
              className="text-left text-xs text-paper/60 hover:text-paper/80 transition-colors underline decoration-paper/20 underline-offset-4"
            >
              {t('footer.privacyChoices')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
