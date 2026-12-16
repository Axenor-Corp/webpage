import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { networkFade, useAppStore } from '../../store/useAppStore';

const NODE_COUNT = 120;
const BOUNDS = { x: 10, y: 5.5, z: 3.5 };
const CONNECT_DIST = 2.4;
const DRIFT_AMP = 0.4;
const ACCENT_RATIO = 0.28; // proporción de nodos de acento vs. nodos carbón

// Colores del tema (src/index.css): la red sigue a la paleta. `@theme static`
// emite las variables siempre, aunque ninguna clase las use.
const THEME_VARS = {
  accent: '--color-accent', // nodos de acento
  node: '--color-carbon', // resto de nodos
  line: '--color-carbon-soft', // conexiones
} as const;

interface NetworkData {
  basePositions: Float32Array;
  phases: Float32Array;
  speeds: Float32Array;
  /** 1 si el nodo va en color de acento, 0 si va en carbón */
  accentNodes: Uint8Array;
  pairs: Array<[number, number]>;
  pointsGeometry: THREE.BufferGeometry;
  linesGeometry: THREE.BufferGeometry;
}

/** Copia en las líneas la posición actual de los extremos de cada conexión. */
function writeLines(
  positions: Float32Array,
  pairs: Array<[number, number]>,
  linePositions: Float32Array,
) {
  for (let k = 0; k < pairs.length; k++) {
    const [i, j] = pairs[k];
    linePositions[k * 6] = positions[i * 3];
    linePositions[k * 6 + 1] = positions[i * 3 + 1];
    linePositions[k * 6 + 2] = positions[i * 3 + 2];
    linePositions[k * 6 + 3] = positions[j * 3];
    linePositions[k * 6 + 4] = positions[j * 3 + 1];
    linePositions[k * 6 + 5] = positions[j * 3 + 2];
  }
}

function buildNetwork(): NetworkData {
  const basePositions = new Float32Array(NODE_COUNT * 3);
  const phases = new Float32Array(NODE_COUNT * 3);
  const speeds = new Float32Array(NODE_COUNT);
  const accentNodes = new Uint8Array(NODE_COUNT);

  for (let i = 0; i < NODE_COUNT; i++) {
    basePositions[i * 3] = (Math.random() - 0.5) * 2 * BOUNDS.x;
    basePositions[i * 3 + 1] = (Math.random() - 0.5) * 2 * BOUNDS.y;
    basePositions[i * 3 + 2] = (Math.random() - 0.5) * 2 * BOUNDS.z;
    phases[i * 3] = Math.random() * Math.PI * 2;
    phases[i * 3 + 1] = Math.random() * Math.PI * 2;
    phases[i * 3 + 2] = Math.random() * Math.PI * 2;
    speeds[i] = 0.2 + Math.random() * 0.5;
    accentNodes[i] = Math.random() < ACCENT_RATIO ? 1 : 0;
  }

  // Conexiones fijas entre nodos cercanos en su posición base; los extremos
  // se actualizan cada frame siguiendo el drift de los nodos.
  const pairs: Array<[number, number]> = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      const dx = basePositions[i * 3] - basePositions[j * 3];
      const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
      const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
      if (dx * dx + dy * dy + dz * dz < CONNECT_DIST * CONNECT_DIST) {
        pairs.push([i, j]);
      }
    }
  }

  const pointsGeometry = new THREE.BufferGeometry();
  pointsGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(basePositions.slice(), 3),
  );
  // Los colores se rellenan con los del tema al montar (applyThemeColors).
  pointsGeometry.setAttribute(
    'color',
    new THREE.BufferAttribute(new Float32Array(NODE_COUNT * 3), 3),
  );

  // Líneas ya colocadas en la posición base: con reduced-motion los nodos no
  // se mueven y no se vuelven a calcular.
  const linePositions = new Float32Array(pairs.length * 6);
  writeLines(basePositions, pairs, linePositions);
  const linesGeometry = new THREE.BufferGeometry();
  linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

  return { basePositions, phases, speeds, accentNodes, pairs, pointsGeometry, linesGeometry };
}

/** Lee un color del tema; null si la variable no está definida. */
function readThemeColor(styles: CSSStyleDeclaration, name: string): THREE.Color | null {
  const value = styles.getPropertyValue(name).trim();
  return value ? new THREE.Color(value) : null;
}

/** Pinta nodos y líneas con los colores actuales del tema. */
function applyThemeColors(network: NetworkData, linesMaterial: THREE.LineBasicMaterial | null) {
  const styles = getComputedStyle(document.documentElement);
  const accent = readThemeColor(styles, THEME_VARS.accent);
  const node = readThemeColor(styles, THEME_VARS.node);
  const line = readThemeColor(styles, THEME_VARS.line);

  if (accent && node) {
    const colorAttr = network.pointsGeometry.getAttribute('color') as THREE.BufferAttribute;
    for (let i = 0; i < NODE_COUNT; i++) {
      const color = network.accentNodes[i] ? accent : node;
      colorAttr.setXYZ(i, color.r, color.g, color.b);
    }
    colorAttr.needsUpdate = true;
  }
  if (line && linesMaterial) linesMaterial.color.copy(line);
}

export default function NodeNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsMatRef = useRef<THREE.PointsMaterial>(null);
  const linesMatRef = useRef<THREE.LineBasicMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  // Reloj propio del drift: el de R3F se reinicia al cambiar de frameloop.
  const driftTime = useRef(0);
  const invalidate = useThree((state) => state.invalidate);

  const network = useMemo(buildNetwork, []);

  // El canvas tiene pointer-events: none, así que el ratón se sigue a nivel de window.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Colores leídos de las variables CSS del tema antes del primer frame.
  useLayoutEffect(() => {
    applyThemeColors(network, linesMatRef.current);
    invalidate();
  }, [network, invalidate]);

  // Fuera del bucle continuo (frameloop 'demand', ver Scene) solo se pinta un
  // frame cuando cambia algo visible: el fundido por scroll (p. ej. con
  // reduced-motion) o el propio reduced-motion. Ya desvanecida, el scroll no
  // pide frames.
  useEffect(
    () =>
      useAppStore.subscribe((state, prev) => {
        if (
          state.reducedMotion !== prev.reducedMotion ||
          networkFade(state.heroProgress) !== networkFade(prev.heroProgress)
        ) {
          invalidate();
        }
      }),
    [invalidate],
  );

  useEffect(() => {
    return () => {
      network.pointsGeometry.dispose();
      network.linesGeometry.dispose();
    };
  }, [network]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const { heroProgress, reducedMotion } = useAppStore.getState();

    // Al salir del Hero la red se desvanece; invisible, no se calcula ni se dibuja.
    const fade = networkFade(heroProgress);
    group.visible = fade > 0;
    if (fade === 0) return;

    const { basePositions, phases, speeds, pairs, pointsGeometry, linesGeometry } =
      network;

    if (!reducedMotion) {
      // delta acotado: tras una pausa (frameloop 'demand') la red sigue donde estaba.
      driftTime.current += Math.min(delta, 0.1);
      const time = driftTime.current;

      const posAttr = pointsGeometry.getAttribute('position') as THREE.BufferAttribute;
      const positions = posAttr.array as Float32Array;
      for (let i = 0; i < NODE_COUNT; i++) {
        const s = speeds[i];
        positions[i * 3] =
          basePositions[i * 3] + Math.sin(time * s + phases[i * 3]) * DRIFT_AMP;
        positions[i * 3 + 1] =
          basePositions[i * 3 + 1] + Math.cos(time * s + phases[i * 3 + 1]) * DRIFT_AMP;
        positions[i * 3 + 2] =
          basePositions[i * 3 + 2] +
          Math.sin(time * s * 0.8 + phases[i * 3 + 2]) * DRIFT_AMP;
      }
      posAttr.needsUpdate = true;

      const lineAttr = linesGeometry.getAttribute('position') as THREE.BufferAttribute;
      writeLines(positions, pairs, lineAttr.array as Float32Array);
      lineAttr.needsUpdate = true;

      // Parallax sutil hacia el puntero
      const targetRotY = pointer.current.x * 0.18;
      const targetRotX = -pointer.current.y * 0.12;
      const lerp = Math.min(delta * 2.5, 1);
      group.rotation.y += (targetRotY - group.rotation.y) * lerp;
      group.rotation.x += (targetRotX - group.rotation.x) * lerp;

      // Al salir del Hero la red asciende mientras se desvanece
      group.position.y = heroProgress * 1.5;
    } else {
      // Con reduced-motion la red queda quieta: sin parallax ni subida, solo el fundido.
      group.rotation.set(0, 0, 0);
      group.position.y = 0;
    }

    if (pointsMatRef.current) pointsMatRef.current.opacity = 0.85 * fade;
    if (linesMatRef.current) linesMatRef.current.opacity = 0.16 * fade;
  });

  return (
    <group ref={groupRef}>
      <points geometry={network.pointsGeometry}>
        <pointsMaterial
          ref={pointsMatRef}
          size={0.09}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments geometry={network.linesGeometry}>
        <lineBasicMaterial
          ref={linesMatRef}
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
