import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { CONTACT } from '../../data/company';
import { DENIED_CONSENT, usePrivacyStore, type PrivacyConsent } from '../../store/usePrivacyStore';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Toggle({
  label,
  checked,
  disabled = false,
  onChange,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label
      className={`relative inline-flex shrink-0 items-center ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <input
        type="checkbox"
        className="sr-only peer"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div className="peer h-6 w-11 rounded-full bg-paper/20 ring-1 ring-inset ring-paper/40 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-surface after:bg-paper after:transition-all after:content-[''] peer-checked:bg-accent peer-checked:after:translate-x-full peer-checked:after:border-on-accent peer-checked:after:bg-on-accent peer-disabled:opacity-50 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-focus-visible:ring-5 peer-focus-visible:ring-paper"></div>
    </label>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h3 className="font-medium text-paper">{title}</h3>
        <p className="text-sm text-paper/60">{description}</p>
      </div>
      <Toggle label={title} checked={checked} disabled={disabled} onChange={onChange} />
    </div>
  );
}

/** Centro de privacidad (modal). Solo se monta mientras está abierto. */
export default function PrivacyCenter() {
  const isOpen = usePrivacyStore((s) => s.isPrivacyCenterOpen);
  if (!isOpen) return null;
  return <PrivacyCenterDialog />;
}

function PrivacyCenterDialog() {
  const { t } = useTranslation();
  const consent = usePrivacyStore((s) => s.consent);
  const gpc = usePrivacyStore((s) => s.gpc);
  const updateConsent = usePrivacyStore((s) => s.updateConsent);
  const closePrivacyCenter = usePrivacyStore((s) => s.closePrivacyCenter);
  const clearBrowserData = usePrivacyStore((s) => s.clearBrowserData);
  const dialogRef = useRef<HTMLDivElement>(null);
  const clearButtonRef = useRef<HTMLButtonElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [cleared, setCleared] = useState(false);

  // Sin decisión previa rige "todo denegado"; cualquier cambio la registra.
  const current = consent ?? DENIED_CONSENT;

  // Al abrir: foco al diálogo, scroll del body bloqueado, Escape cierra y Tab
  // no sale del diálogo. Al cerrar: todo se restaura y el foco vuelve al
  // elemento que lo abrió.
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    // Compensa la barra de scroll que desaparece para que la página no salte.
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    dialog?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePrivacyCenter();
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialog || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      opener?.focus();
    };
  }, [closePrivacyCenter]);

  // Clic en el fondo (fuera del panel) cierra. mousedown, para que arrastrar
  // desde dentro del panel y soltar fuera no lo cierre. preventDefault evita
  // que el navegador, al procesar el mousedown sobre el fondo ya desmontado,
  // quite el foco que el cierre acaba de devolver al elemento que lo abrió.
  const handleBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    e.preventDefault();
    closePrivacyCenter();
  };

  // El botón con foco desaparece al pasar de "Borrar" a "Confirmar/Cancelar" (y
  // al revés): se pinta en el acto y el foco pasa al botón nuevo, para que no
  // caiga en el body.
  const showClearConfirm = (confirming: boolean) => {
    flushSync(() => setConfirmingClear(confirming));
    (confirming ? confirmButtonRef : clearButtonRef).current?.focus();
  };

  const handleClear = () => {
    clearBrowserData();
    setCleared(true);
    showClearConfirm(false);
  };

  // Cualquier cambio de preferencias deja obsoleto el aviso de "datos borrados".
  const update = (partial: Partial<PrivacyConsent>) => {
    setCleared(false);
    updateConsent(partial);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/80 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdrop}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-center-title"
        tabIndex={-1}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-xl border border-paper/10 bg-carbon p-6 shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-paper/10 pb-4">
          <h2 id="privacy-center-title" className="text-xl font-bold text-paper">
            {t('privacyCenter.title')}
          </h2>
          <button
            type="button"
            onClick={closePrivacyCenter}
            aria-label={t('privacyCenter.close')}
            className="text-paper/60 hover:text-paper"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <PreferenceRow
            title={t('privacyCenter.analytics')}
            description={t('privacyCenter.analyticsDesc')}
            checked={current.analytics}
            onChange={(checked) => update({ analytics: checked })}
          />

          {/* Publicidad y "No vender ni compartir" (CCPA) son el mismo permiso
              visto desde los dos lados: activar uno apaga el otro. Con GPC la
              publicidad queda apagada y no se puede activar. */}
          <PreferenceRow
            title={t('privacyCenter.ads')}
            description={t('privacyCenter.adsDesc')}
            checked={current.ads}
            disabled={gpc}
            onChange={(checked) => update({ ads: checked })}
          />
          <PreferenceRow
            title={t('privacyCenter.doNotSell')}
            description={t('privacyCenter.doNotSellDesc')}
            checked={current.doNotSellShare}
            disabled={gpc}
            onChange={(checked) => update({ doNotSellShare: checked })}
          />
          {gpc && <p className="text-sm text-paper/70">{t('privacyCenter.gpcNotice')}</p>}

          {/* GDPR/CCPA: entrenamiento de IA y decisiones automatizadas (ADMT) */}
          <PreferenceRow
            title={t('privacyCenter.aiTraining')}
            description={t('privacyCenter.aiTrainingDesc')}
            checked={current.aiTraining}
            onChange={(checked) => update({ aiTraining: checked, admt: checked })}
          />

          <hr className="border-paper/10" />

          {/* Borra lo guardado en este navegador; lo enviado por formularios se pide por correo */}
          <div>
            <h3 className="font-medium text-paper">{t('privacyCenter.clearTitle')}</h3>
            <p className="mb-3 text-sm text-paper/60">{t('privacyCenter.clearDesc')}</p>

            {!confirmingClear ? (
              <button
                ref={clearButtonRef}
                type="button"
                onClick={() => showClearConfirm(true)}
                className="rounded-md border border-paper/30 px-4 py-2 text-sm font-medium text-paper transition hover:bg-paper/10"
              >
                {t('privacyCenter.clearButton')}
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  ref={confirmButtonRef}
                  type="button"
                  onClick={handleClear}
                  className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-on-accent transition hover:bg-accent/90"
                >
                  {t('privacyCenter.clearConfirm')}
                </button>
                <button
                  type="button"
                  onClick={() => showClearConfirm(false)}
                  className="rounded-md border border-paper/20 px-4 py-2 text-sm font-medium text-paper/80 transition hover:bg-paper/10"
                >
                  {t('privacyCenter.cancel')}
                </button>
              </div>
            )}

            {/* La región viva existe siempre para que el lector de pantalla anuncie el cambio */}
            <p role="status" className={`text-sm text-paper/80 ${cleared ? 'mt-3' : ''}`}>
              {cleared ? t('privacyCenter.cleared') : ''}
            </p>
          </div>

          <div>
            <h3 className="font-medium text-paper">{t('privacyCenter.formsTitle')}</h3>
            <p className="text-sm text-paper/60">
              {t('privacyCenter.formsDesc')}{' '}
              <a
                href={`mailto:${CONTACT.email}`}
                className="break-all font-medium text-accent-on-dark underline-offset-4 hover:underline"
              >
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
