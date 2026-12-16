import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { applyConsent, hasTracking, trackPageView } from '../../lib/tracking';
import CookieConsent from './CookieConsent';
import { usePrivacyStore } from '../../store/usePrivacyStore';

/**
 * Analítica consent-gated: carga trackers y registra páginas según los permisos
 * aceptados en usePrivacyStore.
 */
export default function Analytics() {
  // Solo los permisos que afectan a los trackers: cambiar otra preferencia
  // (p. ej. entrenamiento de IA) no vuelve a ejecutar los efectos.
  const analytics = usePrivacyStore((s) => Boolean(s.consent?.analytics));
  const ads = usePrivacyStore((s) => Boolean(s.consent?.ads));
  const [mounted, setMounted] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Cada tracker se carga solo con su permiso (analítica o publicidad) y se apaga
  // si el visitante lo retira desde el Centro de privacidad.
  useEffect(() => {
    applyConsent({ analytics, ads });
  }, [analytics, ads]);

  // page_view en cada cambio de ruta y, cuando se concede un permiso, para la
  // ruta actual. trackPageView no repite la misma página en el mismo tracker.
  useEffect(() => {
    if (analytics || ads) trackPageView(pathname);
  }, [analytics, ads, pathname]);

  if (!mounted || !hasTracking) return null;

  return <CookieConsent />;
}
