/**
 * Caso Autodiagnóstico (/casos/autodiagnostico-emprendedores): portada pública
 * de la herramienta, usada como imagen de su tarjeta en el índice de casos.
 * Mismo tamaño que las capturas de Faro (1140×860) para que las dos tarjetas
 * tengan la misma proporción.
 */
export const TOOL_COVER = {
  src: '/proyectos/autodiagnostico/inicio.webp',
  width: 1140,
  height: 860,
} as const;

/** Clase de Tailwind con la proporción de la portada (1140/860 = 57/43). */
export const TOOL_ASPECT = 'aspect-[57/43]';
