import type { ReactNode } from 'react';
import PageHeader from '../components/ui/PageHeader';
import { CONTACT } from '../data/company';
import { useLanguage } from '../hooks/useLanguage';
import { SITE } from '../lib/seo';
import { usePrivacyStore } from '../store/usePrivacyStore';

/** Enlaces y botones-enlace dentro del texto legal. */
const linkClass = 'font-medium text-accent-text underline underline-offset-4 hover:no-underline';

/** Correo de contacto como enlace mailto (fuente: data/company.ts). */
function EmailLink() {
  return (
    <a href={`mailto:${CONTACT.email}`} className={linkClass}>
      {CONTACT.email}
    </a>
  );
}

/** Botón en línea que abre el Centro de privacidad (montado en Layout). */
function PrivacyCenterButton({ children }: { children: ReactNode }) {
  const openPrivacyCenter = usePrivacyStore((s) => s.openPrivacyCenter);
  return (
    <button type="button" onClick={openPrivacyCenter} className={linkClass}>
      {children}
    </button>
  );
}

interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  when: string;
}

/**
 * Tabla de cookies y almacenamiento local del sitio. Contenedor con scroll
 * horizontal en móvil (enfocable para poder desplazarlo con teclado).
 */
function CookieTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: readonly [string, string, string, string];
  rows: readonly CookieRow[];
}) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-carbon/20">
            {headers.map((header) => (
              <th key={header} scope="col" className="py-3 pr-4 font-semibold text-carbon">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-carbon/10 align-top">
              <th scope="row" className="py-3 pr-4 font-mono font-medium text-carbon">
                {row.name}
              </th>
              <td className="py-3 pr-4">{row.provider}</td>
              <td className="py-3 pr-4">{row.purpose}</td>
              <td className="py-3 pr-4">{row.when}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const COOKIES_ES: readonly CookieRow[] = [
  {
    name: '_ga',
    provider: 'Google Analytics',
    purpose: 'Distinguir a los visitantes para elaborar estadísticas de uso del sitio.',
    when: 'Solo con su consentimiento de analítica.',
  },
  {
    name: '_ga_<id>',
    provider: 'Google Analytics',
    purpose: 'Mantener el estado de la sesión para esas mismas estadísticas.',
    when: 'Solo con su consentimiento de analítica.',
  },
  {
    name: '_gcl_au',
    provider: 'Google Ads',
    purpose: 'Medir las conversiones de nuestros anuncios.',
    when: 'Solo con su consentimiento de publicidad.',
  },
  {
    name: '_fbp',
    provider: 'Meta (Meta Pixel)',
    purpose: 'Medir y atribuir las visitas y conversiones de nuestros anuncios en Meta.',
    when: 'Solo con su consentimiento de publicidad.',
  },
  {
    name: 'axenor_privacy_consent',
    provider: 'Axenor',
    purpose:
      'Recordar sus preferencias de privacidad. No es una cookie: se guarda en el almacenamiento local de su navegador y no se envía a ningún servidor.',
    when: 'Cuando usted elige una opción en el aviso de cookies o en el Centro de privacidad.',
  },
];

const COOKIES_EN: readonly CookieRow[] = [
  {
    name: '_ga',
    provider: 'Google Analytics',
    purpose: 'Distinguish visitors in order to compile website usage statistics.',
    when: 'Only with your analytics consent.',
  },
  {
    name: '_ga_<id>',
    provider: 'Google Analytics',
    purpose: 'Keep the session state for those same statistics.',
    when: 'Only with your analytics consent.',
  },
  {
    name: '_gcl_au',
    provider: 'Google Ads',
    purpose: 'Measure the conversions of our ads.',
    when: 'Only with your advertising consent.',
  },
  {
    name: '_fbp',
    provider: 'Meta (Meta Pixel)',
    purpose: 'Measure and attribute the visits and conversions of our ads on Meta.',
    when: 'Only with your advertising consent.',
  },
  {
    name: 'axenor_privacy_consent',
    provider: 'Axenor',
    purpose:
      'Remember your privacy preferences. It is not a cookie: it is kept in the local storage of your browser and is never sent to any server.',
    when: 'When you choose an option in the cookie notice or in the Privacy center.',
  },
];

export default function PrivacyPolicy() {
  return useLanguage() === 'en' ? <PrivacyPolicyEn /> : <PrivacyPolicyEs />;
}

function PrivacyPolicyEs() {
  return (
    <div>
      <PageHeader title="Política de Privacidad Internacional" />

      <section className="relative bg-paper pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-sm text-carbon-soft/75">Fecha de entrada en vigor: 25 de junio de 2026</p>
          <p className="mt-1 text-sm text-carbon-soft/75">Última actualización: 16 de diciembre de 2026</p>

          <div className="mt-10 space-y-12 text-carbon-soft/80">
            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">1. Introducción y Responsable del Tratamiento</h2>
              <p className="leading-relaxed">
                Esta Política de Privacidad describe el marco legal bajo el cual <strong>Axenor Corporations S.A.S.</strong> ("Axenor", "Nosotros", "Nuestro"), constituida bajo las leyes de la República de Colombia con domicilio principal en la CALLE 181 C 13 91, Bogotá D.C., Colombia, recopila, procesa y protege su información personal. Axenor actúa como el responsable del tratamiento de los datos frente a nuestras aplicaciones móviles, plataformas web y servicios de Inteligencia Artificial (en adelante, el "Servicio" o los "Servicios").
              </p>
              <p className="mt-4 leading-relaxed">
                Nuestros Servicios están dirigidos principalmente a empresas, pymes y negocios (B2B). En consecuencia, no recopilamos deliberadamente información de personas menores de 18 años.
              </p>
              <p className="mt-4 leading-relaxed">
                Esta política está diseñada para cumplir con la <strong>Ley 1581 de 2012 (Colombia)</strong>, el <strong>Reglamento General de Protección de Datos (GDPR - Europa)</strong>, y la <strong>Ley de Privacidad del Consumidor de California (CCPA / CPRA)</strong>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">2. Información que Recopilamos</h2>
              <p className="leading-relaxed mb-4">Al interactuar con nuestros Servicios, recopilamos los siguientes datos:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Datos de Cuenta y Perfil:</strong> Nombre, correo electrónico, datos de facturación de la empresa y credenciales.</li>
                <li><strong>Datos de Uso y Telemetría:</strong> Direcciones IP, interacciones dentro de las aplicaciones y datos de rendimiento.</li>
                <li><strong>Datos Locales e Híbridos:</strong> Parte de la información es procesada en sus dispositivos y posteriormente sincronizada con nuestra infraestructura, que puede incluir servicios en la nube de proveedores como Google Cloud Platform (GCP), Amazon Web Services (AWS) o Microsoft Azure, entre otros, según el proyecto; bases de datos y servicios gestionados, como Supabase, entre otros; y, cuando corresponda, servidores propios. Los datos pueden alojarse en distintas regiones según el proveedor y el proyecto.</li>
                <li><strong>Datos para Inteligencia Artificial:</strong> Recopilamos los <em>inputs</em>, contextos y comandos que usted suministra a nuestros modelos de IA, así como los metadatos generados al interactuar con IAs nativas de su sistema operativo.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">3. Uso de la Información, Sub-procesadores y Base Legal</h2>
              <p className="leading-relaxed mb-4">
                Procesamos su información basándonos en la ejecución de nuestro contrato corporativo, nuestro interés legítimo y, cuando corresponde, su consentimiento explícito. Los fines incluyen:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Operación de la Plataforma:</strong> Proveer la funcionalidad de nuestras aplicaciones.</li>
                <li><strong>Infraestructura y Procesamiento Externo:</strong> Para escalar y mantener nuestras aplicaciones, compartimos datos estrictamente necesarios con sub-procesadores de terceros que, según el proyecto, pueden incluir proveedores de infraestructura en la nube, como Google Cloud Platform (GCP), Amazon Web Services (AWS) o Microsoft Azure, entre otros; proveedores de modelos de inteligencia artificial, como OpenAI, Google, Anthropic o Microsoft, entre otros; y proveedores de bases de datos y servicios gestionados, como Supabase, entre otros.</li>
                <li><strong>Entrenamiento de IA Propietaria:</strong> Utilizamos datos anonimizados para entrenar y mejorar modelos de IA propios, alojados en infraestructura propia o de nuestros proveedores en la nube.</li>
                <li><strong>Tecnología de Decisiones Automatizadas (ADMT):</strong> Empleamos ADMT para optimizar flujos comerciales y predecir comportamientos de la plataforma.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">4. Publicidad y "Venta/Intercambio" de Datos (CCPA)</h2>
              <p className="leading-relaxed mb-4">
                Para nuestros esfuerzos de comercialización, integramos píxeles y tecnologías de rastreo, como <strong>Google Ads y Meta Pixel</strong>, entre otras. Bajo la definición estricta de la Ley de Privacidad de California (CCPA), el uso de estas herramientas para publicidad dirigida (<em>behavioral advertising</em>) constituye un "intercambio" (Sharing) de información.
              </p>
              <p className="leading-relaxed">
                Usted tiene el derecho inalienable de excluirse (<em>opt-out</em>) de este rastreo a través del <PrivacyCenterButton>Centro de privacidad</PrivacyCenterButton> de este sitio web o configurando en su navegador la señal <em>Global Privacy Control</em> (GPC), la cual nuestra infraestructura respetará de manera automática.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">5. Retención y Eliminación de Datos (Soft-Delete)</h2>
              <p className="leading-relaxed mb-4">
                Retenemos la información personal y los registros del sistema operativo por el <strong>tiempo máximo permitido por las leyes aplicables</strong> relativas a la retención de documentación contable, fiscal y comercial (generalmente 10 años en jurisdicciones como Colombia).
              </p>
              <p className="leading-relaxed mb-4">
                Cuando un usuario ejerce su derecho a la eliminación de la cuenta (Derecho al Olvido), Axenor ejecuta un procedimiento de <strong>retención bloqueada o "Soft-Delete"</strong>. Esto significa que:
              </p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Su perfil y datos desaparecen del entorno en vivo (frontend) y cesa todo procesamiento para marketing o entrenamiento de IA.</li>
                <li>Los datos son encriptados y conservados en nuestra base de datos en un estado inactivo de acceso restringido, única y exclusivamente para cumplir con requerimientos de autoridades legales, auditorías fiscales y defensa ante reclamaciones judiciales. Finalizado el periodo legal obligatorio de conservación, los datos son purgados permanentemente.</li>
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">6. Transferencias Internacionales de Datos</h2>
              <p className="leading-relaxed">
                Dado que trabajamos con proveedores y sub-procesadores ubicados en distintos países, entre ellos proveedores de infraestructura en la nube, de modelos de inteligencia artificial, de bases de datos y servicios gestionados, de alojamiento y entrega del sitio, de envío de correo y de analítica y publicidad, su información puede procesarse de forma transfronteriza y alojarse en distintas regiones según el proveedor y el proyecto. Cualquiera que sea el proveedor utilizado, estas transferencias se realizan con las garantías adecuadas que exija la normativa aplicable. Para residentes del Espacio Económico Europeo (EEE), todas las transferencias fuera del EEE, como las dirigidas a Colombia o a Estados Unidos, entre otros destinos, están protegidas mediante las Cláusulas Contractuales Tipo (SCCs) aprobadas por la Comisión Europea u otras garantías adecuadas previstas en el GDPR.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">7. Sus Derechos Legales</h2>
              <p className="leading-relaxed mb-4">
                Independientemente de si usted actúa bajo el amparo de la Ley 1581 (Colombia), el GDPR o la CCPA, Axenor le garantiza los siguientes derechos fundamentales:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Acceso y Portabilidad:</strong> Solicitar una copia de la información que tenemos sobre usted.</li>
                <li><strong>Rectificación:</strong> Actualizar o corregir datos inexactos.</li>
                <li><strong>Supresión:</strong> Solicitar la eliminación de su cuenta, sujeta a la política de <em>Soft-Delete</em> por cumplimiento legal detallada en la Sección 5.</li>
                <li><strong>Oposición y Restricción:</strong> Oponerse al procesamiento de datos para fines de marketing directo o uso en modelos de ADMT.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">8. Este Sitio Web: Formulario, Alojamiento, Analítica y Cookies</h2>
              <p className="leading-relaxed">
                Esta sección describe específicamente los datos que trata el sitio web corporativo de Axenor (<a href={SITE} className={linkClass}>{SITE}</a>).
              </p>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.1. Formulario «Aplicar»</h3>
              <p className="leading-relaxed mb-4">
                Cuando envía el formulario de la página Aplicar, recogemos su nombre, su correo electrónico, el nombre de su empresa (opcional), la descripción de su reto y el idioma de la página, junto con la fecha y hora en que nos otorgó su autorización. Usamos estos datos para evaluar y responder su solicitud, y solo los tratamos si usted marca la casilla con la que nos da su autorización previa, expresa e informada, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.
              </p>
              <p className="leading-relaxed">
                La solicitud se procesa en la infraestructura de alojamiento del sitio (ver 8.2) y se nos entrega por correo electrónico mediante un proveedor de envío de correo, como <strong>Resend</strong>; el sitio no la guarda en ninguna base de datos. Conservamos la información de las solicitudes durante el plazo que permita la ley aplicable. Si usted autorizó la analítica o la publicidad (ver 8.3), el envío del formulario se registra como una conversión en esas herramientas, sin incluir los datos que escribió en él.
              </p>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.2. Alojamiento y Entrega del Sitio</h3>
              <p className="leading-relaxed">
                El sitio se aloja y se entrega mediante proveedores de alojamiento y de red de distribución de contenidos (CDN), como <strong>Cloudflare</strong>, entre otros, que también pueden ejecutar el envío del formulario Aplicar. Para servir y proteger el sitio, estos proveedores procesan datos técnicos de cada visita, como la dirección IP y la información que su navegador envía con cada solicitud.
              </p>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.3. Analítica y Publicidad, Solo con su Consentimiento</h3>
              <p className="leading-relaxed mb-4">
                El sitio no carga herramientas de analítica ni de publicidad hasta que usted lo autoriza en el aviso de cookies o en el Centro de privacidad, y puede conceder cada permiso por separado:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Analítica:</strong> Herramientas como Google Analytics y Google Tag Manager, para medir las visitas, el uso del sitio y su rendimiento.</li>
                <li><strong>Publicidad:</strong> Herramientas como Google Ads y Meta (Pixel), para medir las conversiones de nuestras campañas y para la publicidad dirigida descrita en la Sección 4.</li>
              </ul>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.4. Cookies y Almacenamiento Local</h3>
              <p className="leading-relaxed mb-4">
                A modo de ejemplo, estas son algunas de las cookies que pueden instalar las herramientas anteriores (entre otras, según los proveedores activos), únicamente si usted las autoriza, y el dato que el propio sitio guarda en su navegador:
              </p>
              <CookieTable
                caption="Ejemplos de cookies y almacenamiento local del sitio"
                headers={['Nombre', 'Proveedor', 'Finalidad', 'Cuándo se usa']}
                rows={COOKIES_ES}
              />

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.5. Cómo Cambiar o Retirar su Consentimiento</h3>
              <p className="leading-relaxed mb-4">
                Puede cambiar o retirar su consentimiento de analítica y de publicidad en cualquier momento desde el <PrivacyCenterButton>Centro de privacidad</PrivacyCenterButton>, también disponible en el pie de página del sitio. Los cambios se aplican de inmediato en este navegador. Las cookies que ya se hubieran instalado pueden eliminarse desde la configuración de su navegador.
              </p>
              <p className="leading-relaxed">
                Para revocar la autorización que otorgó en el formulario Aplicar o ejercer sus derechos sobre esos datos, escríbanos al correo indicado en la Sección 9.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">9. Contacto</h2>
              <p className="leading-relaxed">
                Para ejercer cualquiera de sus derechos, presentar una queja sobre el manejo de sus datos o realizar solicitudes a través de plataformas DROP, debe comunicarse directamente con nuestro equipo de cumplimiento de privacidad mediante el correo electrónico oficial: <EmailLink />. Atenderemos su solicitud dentro de los plazos estipulados por la ley correspondiente a su país de residencia.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PrivacyPolicyEn() {
  return (
    <div>
      <PageHeader title="International Privacy Policy" />

      <section className="relative bg-paper pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-sm text-carbon-soft/75">Effective date: June 25, 2026</p>
          <p className="mt-1 text-sm text-carbon-soft/75">Last updated: December 16, 2026</p>
          <p className="mt-2 text-sm text-carbon-soft/75">
            This English version is provided for convenience. In the event of any discrepancy, the Spanish version shall prevail.
          </p>

          <div className="mt-10 space-y-12 text-carbon-soft/80">
            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">1. Introduction and Data Controller</h2>
              <p className="leading-relaxed">
                This Privacy Policy describes the legal framework under which <strong>Axenor Corporations S.A.S.</strong> ("Axenor", "We", "Our"), incorporated under the laws of the Republic of Colombia with its principal place of business at CALLE 181 C 13 91, Bogotá D.C., Colombia, collects, processes and protects your personal information. Axenor acts as the data controller for our mobile applications, web platforms and Artificial Intelligence services (hereinafter, the "Service" or the "Services").
              </p>
              <p className="mt-4 leading-relaxed">
                Our Services are aimed primarily at companies, SMEs and businesses (B2B). Accordingly, we do not knowingly collect information from individuals under 18 years of age.
              </p>
              <p className="mt-4 leading-relaxed">
                This policy is designed to comply with <strong>Law 1581 of 2012 (Colombia)</strong>, the <strong>General Data Protection Regulation (GDPR, Europe)</strong> and the <strong>California Consumer Privacy Act (CCPA / CPRA)</strong>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">2. Information We Collect</h2>
              <p className="leading-relaxed mb-4">When you interact with our Services, we collect the following data:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Account and Profile Data:</strong> Name, email address, company billing information and credentials.</li>
                <li><strong>Usage and Telemetry Data:</strong> IP addresses, in-app interactions and performance data.</li>
                <li><strong>Local and Hybrid Data:</strong> Some information is processed on your devices and later synchronized with our infrastructure, which may include cloud services from providers such as Google Cloud Platform (GCP), Amazon Web Services (AWS) or Microsoft Azure, among others, depending on the project; managed databases and services, such as Supabase, among others; and, where applicable, our own servers. Data may be hosted in different regions depending on the provider and the project.</li>
                <li><strong>Artificial Intelligence Data:</strong> We collect the <em>inputs</em>, contexts and commands you provide to our AI models, as well as the metadata generated when you interact with your operating system's native AI.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">3. Use of Information, Sub-processors and Legal Basis</h2>
              <p className="leading-relaxed mb-4">
                We process your information on the basis of the performance of our corporate contract, our legitimate interest and, where applicable, your explicit consent. The purposes include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Platform Operation:</strong> Providing the functionality of our applications.</li>
                <li><strong>Infrastructure and External Processing:</strong> To scale and maintain our applications, we share strictly necessary data with third-party sub-processors which, depending on the project, may include cloud infrastructure providers, such as Google Cloud Platform (GCP), Amazon Web Services (AWS) or Microsoft Azure, among others; artificial intelligence model providers, such as OpenAI, Google, Anthropic or Microsoft, among others; and managed database and service providers, such as Supabase, among others.</li>
                <li><strong>Proprietary AI Training:</strong> We use anonymized data to train and improve our own AI models, hosted on our own infrastructure or on that of our cloud providers.</li>
                <li><strong>Automated Decision-Making Technology (ADMT):</strong> We use ADMT to optimize business workflows and predict platform behavior.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">4. Advertising and "Sale/Sharing" of Data (CCPA)</h2>
              <p className="leading-relaxed mb-4">
                For our marketing efforts, we integrate pixels and tracking technologies, such as <strong>Google Ads and Meta Pixel</strong>, among others. Under the strict definition of the California Consumer Privacy Act (CCPA), the use of these tools for targeted advertising (<em>behavioral advertising</em>) constitutes "sharing" of information.
              </p>
              <p className="leading-relaxed">
                You have the inalienable right to opt out of this tracking through the <PrivacyCenterButton>Privacy center</PrivacyCenterButton> on this website or by enabling the <em>Global Privacy Control</em> (GPC) signal in your browser, which our infrastructure will honor automatically.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">5. Data Retention and Deletion (Soft-Delete)</h2>
              <p className="leading-relaxed mb-4">
                We retain personal information and operating system records for the <strong>maximum period permitted by applicable laws</strong> on the retention of accounting, tax and commercial records (generally 10 years in jurisdictions such as Colombia).
              </p>
              <p className="leading-relaxed mb-4">
                When a user exercises their right to account deletion (Right to Be Forgotten), Axenor carries out a <strong>blocked retention or "Soft-Delete"</strong> procedure. This means that:
              </p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Your profile and data disappear from the live environment (frontend), and all processing for marketing or AI training stops.</li>
                <li>The data is encrypted and kept in our database in an inactive, restricted-access state, solely and exclusively to comply with requests from legal authorities, tax audits and the defense of legal claims. Once the mandatory legal retention period ends, the data is permanently purged.</li>
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">6. International Data Transfers</h2>
              <p className="leading-relaxed">
                Because we work with providers and sub-processors located in different countries, including providers of cloud infrastructure, artificial intelligence models, managed databases and services, website hosting and delivery, email delivery, and analytics and advertising, your information may be processed across borders and hosted in different regions depending on the provider and the project. Whichever provider is used, these transfers are made with the appropriate safeguards required by applicable law. For residents of the European Economic Area (EEA), all transfers outside the EEA, such as those to Colombia or the United States, among other destinations, are protected by the Standard Contractual Clauses (SCCs) approved by the European Commission or by other appropriate safeguards provided for in the GDPR.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">7. Your Legal Rights</h2>
              <p className="leading-relaxed mb-4">
                Regardless of whether you are protected by Law 1581 (Colombia), the GDPR or the CCPA, Axenor guarantees you the following fundamental rights:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Access and Portability:</strong> Request a copy of the information we hold about you.</li>
                <li><strong>Rectification:</strong> Update or correct inaccurate data.</li>
                <li><strong>Erasure:</strong> Request the deletion of your account, subject to the <em>Soft-Delete</em> policy for legal compliance described in Section 5.</li>
                <li><strong>Objection and Restriction:</strong> Object to the processing of your data for direct marketing purposes or for use in ADMT models.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">8. This Website: Form, Hosting, Analytics and Cookies</h2>
              <p className="leading-relaxed">
                This section specifically describes the data processed by Axenor's corporate website (<a href={SITE} className={linkClass}>{SITE}</a>).
              </p>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.1. "Apply" Form</h3>
              <p className="leading-relaxed mb-4">
                When you submit the form on the Apply page, we collect your name, your email address, your company name (optional), the description of your challenge and the language of the page, together with the date and time at which you gave us your authorization. We use this data to evaluate and respond to your application, and we only process it if you tick the box by which you give us your prior, express and informed authorization, in accordance with Colombian Law 1581 of 2012 and Decree 1377 of 2013.
              </p>
              <p className="leading-relaxed">
                Your application is processed on the website's hosting infrastructure (see 8.2) and delivered to us by email through an email delivery provider, such as <strong>Resend</strong>; the website does not store it in any database. We keep the information from applications for as long as applicable law permits. If you have allowed analytics or advertising (see 8.3), the form submission is recorded as a conversion in those tools, without including the data you entered in it.
              </p>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.2. Website Hosting and Delivery</h3>
              <p className="leading-relaxed">
                The website is hosted and delivered through hosting and content delivery network (CDN) providers, such as <strong>Cloudflare</strong>, among others, which may also run the submission of the Apply form. To serve and protect the website, these providers process technical data from each visit, such as your IP address and the information your browser sends with each request.
              </p>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.3. Analytics and Advertising, Only with Your Consent</h3>
              <p className="leading-relaxed mb-4">
                The website does not load any analytics or advertising tools until you allow them in the cookie notice or in the Privacy center, and you can grant each permission separately:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Analytics:</strong> Tools such as Google Analytics and Google Tag Manager, to measure visits, website usage and performance.</li>
                <li><strong>Advertising:</strong> Tools such as Google Ads and Meta (Pixel), to measure the conversions of our campaigns and for the targeted advertising described in Section 4.</li>
              </ul>

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.4. Cookies and Local Storage</h3>
              <p className="leading-relaxed mb-4">
                By way of example, these are some of the cookies the tools above may set (among others, depending on the active providers), only if you allow them, and the item the website itself stores in your browser:
              </p>
              <CookieTable
                caption="Examples of website cookies and local storage"
                headers={['Name', 'Provider', 'Purpose', 'When it is used']}
                rows={COOKIES_EN}
              />

              <h3 className="mt-8 mb-3 text-lg font-semibold text-carbon">8.5. How to Change or Withdraw Your Consent</h3>
              <p className="leading-relaxed mb-4">
                You can change or withdraw your analytics and advertising consent at any time from the <PrivacyCenterButton>Privacy center</PrivacyCenterButton>, which is also available in the website footer. Changes take effect immediately in this browser. Cookies that have already been set can be deleted from your browser settings.
              </p>
              <p className="leading-relaxed">
                To revoke the authorization you gave in the Apply form or to exercise your rights over that data, write to us at the email address given in Section 9.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-carbon mb-4">9. Contact</h2>
              <p className="leading-relaxed">
                To exercise any of your rights, file a complaint about the handling of your data or submit requests through DROP platforms, you must contact our privacy compliance team directly at the official email address: <EmailLink />. We will respond to your request within the time limits set by the law applicable in your country of residence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
