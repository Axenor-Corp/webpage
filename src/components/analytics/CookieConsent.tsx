import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '../ui/LocalizedLink';
import { usePrivacyStore } from '../../store/usePrivacyStore';

export default function CookieConsent() {
  const { t } = useTranslation();
  const consent = usePrivacyStore((s) => s.consent);
  const setConsent = usePrivacyStore((s) => s.setConsent);
  const isPrivacyCenterOpen = usePrivacyStore((s) => s.isPrivacyCenterOpen);
  const [showPreferences, setShowPreferences] = useState(false);

  const [localConsent, setLocalConsent] = useState({
    analytics: false,
    ads: false,
    aiTraining: false,
  });

  // El Centro de privacidad es modal: mientras está abierto el banner se oculta
  // para no taparlo, y vuelve al cerrarlo si sigue sin haber decisión.
  if (consent !== null || isPrivacyCenterOpen) return null;

  const handleAcceptAll = () => {
    setConsent({
      analytics: true,
      ads: true,
      aiTraining: true,
      admt: true,
      doNotSellShare: false,
    });
  };

  const handleRejectAll = () => {
    setConsent({
      analytics: false,
      ads: false,
      aiTraining: false,
      admt: false,
      doNotSellShare: true,
    });
  };

  const handleSavePreferences = () => {
    setConsent({
      analytics: localConsent.analytics,
      ads: localConsent.ads,
      aiTraining: localConsent.aiTraining,
      admt: localConsent.aiTraining, // ADMT va con el entrenamiento de IA
      doNotSellShare: !localConsent.ads, // sin publicidad no se vende ni comparte
    });
  };

  return (
    <div
      role="dialog"
      aria-label={t('cookies.label')}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-paper/10 bg-carbon/95 p-4 shadow-2xl backdrop-blur-md md:p-6"
    >
      <div className="mx-auto max-w-6xl">
        {!showPreferences ? (
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm leading-relaxed text-paper/80 md:max-w-2xl">
              {t('cookies.text')}{' '}
              <Link
                to="/legal/privacidad"
                className="font-medium text-accent-on-dark underline-offset-4 hover:underline"
              >
                {t('cookies.policy')}
              </Link>
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="rounded-md border border-paper/20 px-4 py-2.5 text-sm font-semibold text-paper/90 transition hover:bg-paper/10"
              >
                {t('cookies.preferences')}
              </button>
              <button
                type="button"
                onClick={handleRejectAll}
                className="rounded-md border border-paper/30 px-4 py-2.5 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent-on-dark"
              >
                {t('cookies.rejectAll')}
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent shadow-lg shadow-accent/20 transition hover:bg-accent/90"
              >
                {t('cookies.acceptAll')}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-paper">{t('cookies.prefsTitle')}</h3>
              <button type="button" onClick={() => setShowPreferences(false)} className="text-sm text-paper/60 hover:text-paper">{t('cookies.back')}</button>
            </div>
            
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-paper/10 bg-paper/5 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-paper">{t('cookies.analytics')}</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      aria-label={t('cookies.analytics')}
                      checked={localConsent.analytics}
                      onChange={(e) => setLocalConsent({ ...localConsent, analytics: e.target.checked })}
                    />
                    <div className="peer h-5 w-9 rounded-full bg-paper/20 ring-1 ring-inset ring-paper/40 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-surface after:bg-paper after:transition-all after:content-[''] peer-checked:bg-accent peer-checked:after:translate-x-full peer-checked:after:border-on-accent peer-checked:after:bg-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-focus-visible:ring-5 peer-focus-visible:ring-paper"></div>
                  </label>
                </div>
                <p className="text-xs text-paper/60">{t('cookies.analyticsDesc')}</p>
              </div>

              <div className="rounded-lg border border-paper/10 bg-paper/5 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-paper">{t('cookies.ads')}</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      aria-label={t('cookies.ads')}
                      checked={localConsent.ads}
                      onChange={(e) => setLocalConsent({ ...localConsent, ads: e.target.checked })}
                    />
                    <div className="peer h-5 w-9 rounded-full bg-paper/20 ring-1 ring-inset ring-paper/40 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-surface after:bg-paper after:transition-all after:content-[''] peer-checked:bg-accent peer-checked:after:translate-x-full peer-checked:after:border-on-accent peer-checked:after:bg-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-focus-visible:ring-5 peer-focus-visible:ring-paper"></div>
                  </label>
                </div>
                <p className="text-xs text-paper/60">{t('cookies.adsDesc')}</p>
              </div>

              <div className="rounded-lg border border-paper/10 bg-paper/5 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-paper">{t('cookies.aiTraining')}</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      aria-label={t('cookies.aiTraining')}
                      checked={localConsent.aiTraining}
                      onChange={(e) => setLocalConsent({ ...localConsent, aiTraining: e.target.checked })}
                    />
                    <div className="peer h-5 w-9 rounded-full bg-paper/20 ring-1 ring-inset ring-paper/40 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-surface after:bg-paper after:transition-all after:content-[''] peer-checked:bg-accent peer-checked:after:translate-x-full peer-checked:after:border-on-accent peer-checked:after:bg-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-focus-visible:ring-5 peer-focus-visible:ring-paper"></div>
                  </label>
                </div>
                <p className="text-xs text-paper/60">{t('cookies.aiTrainingDesc')}</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleRejectAll}
                className="rounded-md border border-paper/30 px-5 py-2.5 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent-on-dark"
              >
                {t('cookies.rejectAll')}
              </button>
              <button
                type="button"
                onClick={handleSavePreferences}
                className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent shadow-lg shadow-accent/20 transition hover:bg-accent/90"
              >
                {t('cookies.save')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
