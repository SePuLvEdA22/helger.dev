// ── Contenido del sitio: única fuente de verdad ─────────────────────────────

export const site = {
  name: 'Helger Santiago',
  firstName: 'Helger',
  role: 'Software Developer',
  intro:
    'Construyo aplicaciones web, de escritorio y sistemas conectados a hardware. Hoy trabajo como desarrollador y acepto proyectos freelance seleccionados.',
  location: 'Cúcuta, Colombia',
  timezone: 'GMT-5',
  // Si conectas un dominio propio, cámbialo aquí, en astro.config.mjs y en public/robots.txt
  url: 'https://helger-dev.vercel.app',
  ogImage: '/og-image.png',
  github: 'https://github.com/SePuLvEdA22',
  githubHandle: 'SePuLvEdA22',
  linkedin: '', // PENDIENTE: ej. https://www.linkedin.com/in/tu-usuario. Vacío = se oculta.
  email: 'hj.santiago.sepulveda@gmail.com',
  cvUrl: '', // PENDIENTE: /cv-helger-santiago.pdf en /public. Vacío = se oculta.
  availability: 'Abierto a proyectos freelance',
};

export type Shot = { src: string; alt: string; caption: string }; // 1280x800 en /public/projects/

// Página propia del proyecto en /proyectos/<slug>/
export type CaseStudy = {
  role: string;
  period: string;
  problem: string[];
  flowTitle: string;
  flow: { title: string; text: string }[];
  modules: { title: string; text: string }[];
  result: string[];
};

export type Project = {
  slug: string; // ancla en la portada y ruta de su página
  title: string;
  summary: string;
  description: string;
  tags: string[];
  year?: string;
  codeUrl: string;
  demoUrl?: string;
  image?: string; // captura 1280x800 en /public/projects/
  gallery?: Shot[]; // si hay varias capturas (la primera es la portada)
  status?: string;
  caseStudy?: CaseStudy; // si existe, se genera su página
};

export const projects: Project[] = [
  {
    slug: 'bodyfitgym',
    title: 'BodyFitGym',
    summary: 'Control de acceso y gestión integral para gimnasios.',
    description:
      'App de escritorio con Electron + React: membresías, pagos recurrentes, SQLite local, auto-update y monitoreo con Sentry. Se comunica por serial con Arduino para operar torniquetes y lectores biométricos en tiempo real.',
    tags: ['Electron', 'React', 'TypeScript', 'SQLite', 'Arduino'],
    codeUrl: 'https://github.com/SePuLvEdA22/software_gym',
    status: 'En producción con hardware real',
    gallery: [
      {
        src: '/projects/bodyfitgym-panel.jpg',
        alt: 'Panel general de BodyFitGym con clientes, ingresos, horas pico y accesos recientes',
        caption: 'Panel general',
      },
      {
        src: '/projects/bodyfitgym-kiosco.jpg',
        alt: 'Kiosco táctil de BodyFitGym con teclado para ingresar el código de acceso',
        caption: 'Kiosco de entrada',
      },
      {
        src: '/projects/bodyfitgym-acceso.jpg',
        alt: 'Pantalla de acceso permitido de BodyFitGym con estado de la membresía y rutina semanal',
        caption: 'Acceso permitido',
      },
    ],
    caseStudy: {
      role: 'Desarrollo freelance',
      period: 'Junio a septiembre de 2026',
      problem: [
        'Un gimnasio cobra membresías por un lado y controla la puerta por otro. Si las dos cosas no se hablan, alguien en recepción tiene que comprobar a mano quién está al día.',
        'BodyFitGym une la administración y la entrada en una sola aplicación de escritorio, con los datos guardados en el propio equipo.',
      ],
      flowTitle: 'Del código a la puerta',
      flow: [
        { title: 'Código', text: 'El cliente escribe su código en el kiosco táctil de la entrada.' },
        { title: 'Membresía', text: 'La app consulta en SQLite si la membresía está activa.' },
        { title: 'Puerta', text: 'Si está al día, envía la orden por serial a un Arduino, que acciona el relé.' },
        { title: 'Registro', text: 'El acceso queda guardado y aparece en el panel general.' },
      ],
      modules: [
        { title: 'Clientes y pagos', text: 'Membresías y cobros en efectivo, tarjeta, Nequi y Daviplata.' },
        { title: 'Inventario y métricas', text: 'Control de inventario y panel con ingresos, horas pico y planes más vendidos.' },
        { title: 'Avisos por WhatsApp', text: 'Notificaciones automáticas para los clientes.' },
        { title: 'Roles y auditoría', text: 'Permisos por usuario y registro de los cambios.' },
      ],
      result: [
        'El sistema está en producción, conectado al hardware de la puerta.',
        'Se actualiza solo, los errores llegan a Sentry y las pruebas corren con Vitest.',
      ],
    },
  },
  {
    slug: 'serene-boutique',
    title: 'Serene Boutique',
    summary: 'E-commerce fullstack con dashboard.',
    description:
      'Next.js + React 19 con catálogo, carrito, autenticación (jose + bcrypt), Postgres en Neon, uploads en Vercel Blob, métricas con Recharts y tests con Vitest.',
    tags: ['Next.js', 'TypeScript', 'Postgres', 'Vitest'],
    codeUrl: 'https://github.com/SePuLvEdA22/serene-boutique',
    demoUrl: 'https://serene-boutique.vercel.app',
    image: '/projects/serene-boutique.jpg',
  },
  {
    slug: 'rh-eventos',
    title: 'RH Eventos',
    summary: 'Landing para una empresa de eventos.',
    description:
      'Galería interactiva, testimonios y formulario de contacto. React, Vite y Tailwind, optimizada para móvil.',
    tags: ['React', 'Vite', 'Tailwind'],
    codeUrl: 'https://github.com/SePuLvEdA22/rh-events',
    demoUrl: 'https://rheventos.vercel.app/',
    image: '/projects/rh-eventos.jpg',
  },
  {
    slug: 'control-gastos',
    title: 'Control Gastos',
    summary: 'App móvil de finanzas personales.',
    description:
      'Expo Router y React Native con persistencia local, Secure Store, autenticación biométrica y estado con Zustand.',
    tags: ['React Native', 'Expo', 'Zustand'],
    codeUrl: 'https://github.com/SePuLvEdA22/control_gastos',
    image: '/projects/control-gastos.jpg',
  },
  {
    slug: 'portfolio-xp',
    title: 'Portfolio XP',
    summary: 'Portafolio con estética de Windows XP.',
    description:
      'Escritorio con ventanas arrastrables, barra de tareas y menú inicio funcionales. React 19 y Vite.',
    tags: ['React', 'Vite', 'CSS'],
    codeUrl: 'https://github.com/SePuLvEdA22/portfolio',
    demoUrl: 'https://portafolioxp.vercel.app/',
    image: '/projects/portfolio-xp.jpg',
  },
];

// Página propia si la tiene; si no, su tarjeta en la portada
export const projectHref = (p: Project) => (p.caseStudy ? `/proyectos/${p.slug}/` : `/#proyecto-${p.slug}`);

// Capturas que se recorren en la ventana del proyecto; la primera es la portada
export const projectShots = (p: Project): Shot[] =>
  p.gallery ?? (p.image ? [{ src: p.image, alt: `Captura de ${p.title}`, caption: '' }] : []);

export const stack: { group: string; items: string[] }[] = [
  { group: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Postgres', 'SQLite'] },
  { group: 'Escritorio y móvil', items: ['Electron', 'React Native', 'Expo'] },
  { group: 'Infra', items: ['Docker', 'AWS', 'Vercel', 'GitHub Actions'] },
  { group: 'Hardware', items: ['Arduino', 'Comunicación serial', 'Biometría'] },
];

// `project` es el slug del proyecto que sirve de ejemplo
export type Service = { title: string; text: string; project: string };

export const services: Service[] = [
  { title: 'Sitios y landing pages', text: 'Rápidos, con SEO técnico y desplegados en tu cuenta.', project: 'rh-eventos' },
  { title: 'Apps de escritorio', text: 'Software instalable con base de datos local y actualizaciones automáticas.', project: 'bodyfitgym' },
  { title: 'E-commerce y dashboards', text: 'Catálogo, carrito, autenticación y paneles con métricas.', project: 'serene-boutique' },
  { title: 'Hardware e IoT', text: 'Software que controla torniquetes, lectores y sensores en tiempo real.', project: 'bodyfitgym' },
];

// Opciones de plazo del formulario de contacto
export const deadlines: string[] = ['Lo antes posible', 'De 1 a 3 meses', 'Más de 3 meses', 'Aún no lo sé'];

export const processSteps: string[] = [
  'Llamada corta para entender el problema. Recibes alcance, precio cerrado y plazo.',
  'Validamos estructura y diseño antes de escribir código.',
  'Construyo por hitos con demos semanales.',
  'Entrego desplegado, con el código en tu repositorio.',
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  { question: '¿Cuánto cuesta un proyecto?', answer: 'Depende del alcance. Cuéntame qué necesitas y te envío una propuesta con precio cerrado y plazo, sin compromiso.' },
  { question: '¿En cuánto tiempo lo tienes listo?', answer: 'Una landing toma de 1 a 3 semanas; una app a medida se divide en hitos con demos semanales. El plazo exacto va en la propuesta.' },
  { question: '¿El código queda en mis manos?', answer: 'Sí. Todo queda en tu repositorio, desplegado en tus cuentas y documentado.' },
  { question: '¿Ofreces mantenimiento?', answer: 'Sí. Después de la entrega puedes contratar mejoras por horas o por mes.' },
];
