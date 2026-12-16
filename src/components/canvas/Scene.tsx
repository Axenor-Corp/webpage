import { Canvas } from '@react-three/fiber';
import NodeNetwork from './NodeNetwork';
import { selectNetworkAnimating, useAppStore } from '../../store/useAppStore';

// Fuera del componente: Scene se vuelve a renderizar al cambiar el frameloop
// y así la configuración del Canvas no cambia de identidad.
const CAMERA = { position: [0, 0, 8] as [number, number, number], fov: 55 };
const DPR: [number, number] = [1, 1.75];
const GL = { antialias: true, alpha: true, powerPreference: 'default' } as const;

/**
 * Canvas 3D fijo detrás de toda la UI. pointer-events-none para que nunca
 * interfiera con la interacción del DOM; el seguimiento del ratón se hace
 * con un listener global en NodeNetwork.
 *
 * Bucle continuo solo mientras la red se ve y se mueve. El resto del tiempo
 * (red ya desvanecida o reduced-motion) el canvas pinta bajo demanda:
 * NodeNetwork pide un frame (invalidate) cuando algo visible cambia, y fuera
 * del Hero no se calcula ni se dibuja nada.
 */
export default function Scene() {
  // Selector booleano: no re-renderiza en cada evento de scroll.
  const animating = useAppStore(selectNetworkAnimating);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={CAMERA}
        dpr={DPR}
        gl={GL}
        frameloop={animating ? 'always' : 'demand'}
      >
        <NodeNetwork />
      </Canvas>
    </div>
  );
}
