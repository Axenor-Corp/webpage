/**
 * Datos canónicos de Axenor Corporations S.A.S.
 * Única fuente de verdad para información de contacto, equipo y navegación.
 */

/** Rutas del menú principal; la clave referencia common:nav.* */
export const NAV_ROUTES = [
  { path: '/', key: 'inicio' },
  { path: '/servicios', key: 'servicios' },
  { path: '/casos', key: 'casos' },
  { path: '/como-trabajamos', key: 'comoTrabajamos' },
  { path: '/nosotros', key: 'nosotros' },
  { path: '/contacto', key: 'contacto' },
] as const;

export const APPLY_ROUTE = { path: '/aplicar', key: 'aplicar' } as const;

export const CONTACT = {
  email: 'contact@axenorcorporations.com',
  phoneDisplay: '+57 314 814 8026',
  phoneHref: 'tel:+573148148026',
  whatsappHref: 'https://wa.me/573148148026',
} as const;

export const COMPANY_LINKEDIN =
  'https://www.linkedin.com/company/axenorcorporations/';

export interface TeamMember {
  name: string;
  initials: string;
  /** clave de rol en los recursos de i18n (about:team.roles.* y team.bios.*) */
  roleKey: 'ceo' | 'it' | 'legal';
  linkedin: string;
  /** Quien encabeza el equipo: va al centro de la fila en escritorio (Team.tsx). */
  lead?: boolean;
}

/**
 * En orden de lectura (móvil, tabulación y lectores de pantalla): el CEO
 * primero. En escritorio (3 columnas) la persona `lead` pasa al centro.
 */
export const TEAM: TeamMember[] = [
  {
    name: 'Nicolas Ardila Barrera',
    initials: 'NA',
    roleKey: 'ceo',
    linkedin: 'https://www.linkedin.com/in/nicolas-ardila-barrera-a79624330/',
    lead: true,
  },
  {
    name: 'Tomas Alberto Rodriguez Peña',
    initials: 'TR',
    roleKey: 'it',
    linkedin: 'https://www.linkedin.com/in/tomasalbertorodriguez/',
  },
  {
    name: 'Martin Gonzalez',
    initials: 'MG',
    roleKey: 'legal',
    linkedin:
      'https://www.linkedin.com/in/martin-esteban-gonzalez-nu%C3%B1ez-09a912263/',
  },
];
