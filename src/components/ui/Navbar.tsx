import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from './LocalizedLink';
import { useTranslation } from 'react-i18next';
import { APPLY_ROUTE, NAV_ROUTES } from '../../data/company';
import LanguageSwitcher from './LanguageSwitcher';
import Logo from './Logo';

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { key: locationKey } = useLocation();

  // Layout no se desmonta al navegar, así que el menú se cierra con cualquier
  // navegación: atrás/adelante, selector de idioma, logo o enlaces. La key
  // cambia también al pulsar un enlace a la página en la que ya se está.
  useEffect(() => {
    setOpen(false);
  }, [locationKey]);

  // Con el menú abierto: Escape lo cierra y devuelve el foco al botón, y un
  // clic/tap fuera del header también lo cierra.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setOpen(false);
      // El foco vuelve al botón solo si estaba en el header (o en ningún
      // sitio): no se le quita a quien está en otra parte de la página.
      const active = document.activeElement;
      if (!active || active === document.body || headerRef.current?.contains(active)) {
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  // Cualquier enlace del header (logo, menú, idioma) cierra el menú al
  // instante: la navegación es una transición y la página nueva puede tardar
  // en cargar. El efecto de arriba cubre el resto de navegaciones.
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap text-sm uppercase tracking-wider transition-colors hover:text-accent-on-dark ${
      isActive ? 'text-accent-on-dark' : 'text-paper/80'
    }`;

  return (
    <header
      ref={headerRef}
      onClick={closeOnLinkClick}
      className="fixed inset-x-0 top-0 z-50 bg-carbon/95 backdrop-blur"
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo to="/" />

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <ul className="flex items-center gap-5 xl:gap-6">
            {NAV_ROUTES.map(({ path, key }) => (
              <li key={path}>
                <NavLink to={path} end={path === '/'} className={linkClass}>
                  {t(`nav.${key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to={APPLY_ROUTE.path}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold uppercase tracking-wider text-on-accent transition hover:bg-accent/90"
          >
            {t(`nav.${APPLY_ROUTE.key}`)}
          </Link>
          <LanguageSwitcher />
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="p-2 text-paper lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Siempre en el DOM (oculto con `hidden` cuando está cerrado) para que
          aria-controls del botón apunte a un elemento existente. Con altura
          máxima y scroll propio para móviles en horizontal. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-paper/10 px-6 pb-6 pt-3 lg:hidden"
      >
        <ul className="flex flex-col gap-4">
          {NAV_ROUTES.map(({ path, key }) => (
            <li key={path}>
              <NavLink to={path} end={path === '/'} className={linkClass}>
                {t(`nav.${key}`)}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              to={APPLY_ROUTE.path}
              className="inline-block rounded-md bg-accent px-4 py-2 text-sm font-semibold uppercase tracking-wider text-on-accent"
            >
              {t(`nav.${APPLY_ROUTE.key}`)}
            </Link>
          </li>
        </ul>
        <div className="mt-5">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
