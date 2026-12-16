import { create } from 'zustand';

export interface AppState {
  /** progreso de scroll dentro del primer viewport (0 → 1), consumido por la escena 3D */
  heroProgress: number;
  /** prefers-reduced-motion del sistema: desactiva drift, tilt, parallax y la subida de la red al hacer scroll */
  reducedMotion: boolean;
  setHeroProgress: (progress: number) => void;
  setReducedMotion: (reduced: boolean) => void;
}

export const useAppStore = create<AppState>()((set) => ({
  heroProgress: 0,
  reducedMotion: false,
  setHeroProgress: (heroProgress) => set({ heroProgress }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
}));

/**
 * Opacidad relativa de la red de nodos (1 → 0) según el progreso del Hero:
 * se desvanece al salir de él y es 0 a partir de ~87% del primer viewport.
 */
export function networkFade(heroProgress: number): number {
  return Math.max(1 - heroProgress * 1.15, 0);
}

/**
 * true mientras la red se ve y se mueve (sin reduced-motion). La escena pinta
 * en bucle solo entonces. Devuelve un booleano para que quien se suscriba no
 * se vuelva a renderizar en cada evento de scroll.
 */
export const selectNetworkAnimating = (state: AppState): boolean =>
  !state.reducedMotion && networkFade(state.heroProgress) > 0;
