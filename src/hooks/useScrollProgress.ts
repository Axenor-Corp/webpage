import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

/**
 * Publica en el store el progreso de scroll dentro del primer viewport (0 → 1).
 * La escena 3D lo consume para desvanecer y desplazar la red de nodos al salir del Hero.
 * Como mucho una lectura por frame (requestAnimationFrame), y solo escribe si el
 * valor cambia: pasado el primer viewport el scroll ya no despierta a nadie.
 */
export function useScrollProgress() {
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight || 1;
      // Acotado a 0 por abajo: el rebote del scroll en iOS da scrollY negativo.
      const progress = Math.min(Math.max(window.scrollY / viewport, 0), 1);
      const { heroProgress, setHeroProgress } = useAppStore.getState();
      if (progress !== heroProgress) setHeroProgress(progress);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
}
