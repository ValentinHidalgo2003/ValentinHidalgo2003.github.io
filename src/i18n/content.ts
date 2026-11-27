// Single source for every visible string on the site, in both languages.
// Facts come from the CVs (public/cv-*.pdf). PSCOOP descriptions are high-level
// summaries of what each system does and which stack it uses — no code,
// hostnames, IPs, credentials or member data.

export type Lang = 'es' | 'en';

export const SITE_URL = 'https://valentinhidalgo2003.github.io';
export const EMAIL = 'vale2003hidalgo@gmail.com';
export const GITHUB_URL = 'https://github.com/ValentinHidalgo2003';
// The CVs only say "LinkedIn: Valentin Hidalgo" without a URL.
// Set the public profile URL here; until then the link opens a LinkedIn search.
export const LINKEDIN_URL: string | null = null;
export const LINKEDIN_FALLBACK =
  'https://www.linkedin.com/search/results/people/?keywords=Valentin%20Hidalgo%20Full%20Stack';

export const paths: Record<Lang, string> = { es: '/', en: '/en/' };

type Flow = { title: string; text: string }[];

interface Project {
  id: string;
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  flowLabel: string;
  flow: Flow;
}

interface Content {
  meta: { title: string; description: string; ogLocale: string; ogAlt: string };
  skip: string;
  nav: { pscoop: string; projects: string; experience: string; contact: string; label: string };
  themeToggle: string;
  langSwitch: { label: string; short: string; target: Lang };
  hero: {
    role: string;
    statement: string;
    intro: string;
    location: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  pscoop: {
    heading: string;
    lead: string;
    context: string[];
    diagramTitle: string;
    diagramDesc: string;
    diagramScrollHint: string;
    d: Record<
      | 'people' | 'frontend' | 'frontendSub' | 'gateway' | 'gatewaySub' | 'users' | 'usersSub'
      | 'telecom' | 'telecomSub' | 'notif' | 'notifSub' | 'db' | 'sync' | 'syncSub'
      | 'whatsapp' | 'adminDb' | 'adminDbSub' | 'docker' | 'syncEdge' | 'external',
      string
    >;
    componentsHeading: string;
    components: { name: string; text: string }[];
    decisionsHeading: string;
    decisions: string[];
  };
  projects: { heading: string; lead: string; items: Project[] };
  experience: {
    heading: string;
    jobs: { role: string; company: string; period: string; start: string; end: string | null; points: string[]; stack: string[] }[];
  };
  skills: { heading: string; groups: { name: string; items: string[] }[] };
  education: {
    heading: string;
    items: { title: string; place: string; period: string }[];
    languagesHeading: string;
    languages: { name: string; level: string }[];
  };
  contact: {
    heading: string;
    text: string;
    emailLabel: string;
    linkedin: string;
    github: string;
    cvHeading: string;
    cvEs: string;
    cvEn: string;
  };
  footer: string;
  stackLabel: string;
}

const es: Content = {
  meta: {
    title: 'Valentín Hidalgo — Desarrollador Full Stack, IA e infraestructura cloud',
    description:
      'Portfolio de Valentín Hidalgo, desarrollador full stack de Córdoba, Argentina. Diseñó y lideró PSCOOP, la plataforma de microservicios de una cooperativa con más de 10.000 socios.',
    ogLocale: 'es_AR',
    ogAlt: 'Valentín Hidalgo, desarrollador full stack',
  },
  skip: 'Saltar al contenido',
  nav: { pscoop: 'PSCOOP', projects: 'Proyectos', experience: 'Experiencia', contact: 'Contacto', label: 'Secciones' },
  themeToggle: 'Cambiar entre modo claro y oscuro',
  langSwitch: { label: 'Read this page in English', short: 'EN', target: 'en' },
  hero: {
    role: 'Desarrollador Full Stack, integración de IA e infraestructura cloud',
    statement: 'Construí la plataforma digital de una cooperativa con más de 10.000 socios.',
    intro:
      'Diseño sistemas de punta a punta: base de datos, APIs, frontend y despliegue. Hoy estoy profundizando en infraestructura cloud (AWS) e integración aplicada de IA.',
    location: 'Córdoba, Argentina. Abierto a reubicación.',
    ctaPrimary: 'Ver el caso PSCOOP',
    ctaSecondary: 'Contactarme',
  },
  pscoop: {
    heading: 'PSCOOP, la plataforma de la Cooperativa Eléctrica de Justiniano Posse',
    lead:
      'Un ecosistema de microservicios en Docker que gestiona los servicios de fibra óptica, VoIP/ONT e internet de más de 10.000 socios. Lo diseñé y lideré su desarrollo, desde el modelo de datos hasta el frontend.',
    context: [
      'La cooperativa da electricidad, agua y telecomunicaciones a su localidad. Necesitaba un sistema propio para administrar la red de fibra y los servicios de cada socio, sin perder sincronía con el sistema administrativo que ya usaba.',
      'En lugar de un monolito, armé la plataforma alrededor de un API gateway: cada dominio vive en su propio servicio con su propia base de datos, y todo se levanta con Docker en desarrollo y producción.',
    ],
    diagramTitle: 'Arquitectura de PSCOOP',
    diagramDesc:
      'Los socios y el personal usan una aplicación web en React. Todas sus solicitudes pasan por el API gateway, que autentica con JWT y deriva a los servicios de usuarios, telecomunicaciones y notificaciones. Usuarios y telecomunicaciones tienen cada uno su base MariaDB. Notificaciones envía mensajes por WhatsApp. Un servicio de sincronización mantiene esas bases al día con la base administrativa de la cooperativa. Todo corre en contenedores Docker.',
    diagramScrollHint: 'Deslizá el diagrama para verlo completo.',
    d: {
      people: 'Socios y personal',
      frontend: 'Aplicación web',
      frontendSub: 'React, Vite, Tailwind',
      gateway: 'API Gateway',
      gatewaySub: 'Flask, JWT, Redis',
      users: 'Usuarios',
      usersSub: 'Django REST',
      telecom: 'Telecomunicaciones',
      telecomSub: 'Django REST, Redis',
      notif: 'Notificaciones',
      notifSub: 'Flask',
      db: 'MariaDB',
      sync: 'Sync bridge',
      syncSub: 'Flask, ODBC',
      whatsapp: 'WhatsApp',
      adminDb: 'Base administrativa',
      adminDbSub: 'de la cooperativa',
      docker: 'Contenedores Docker',
      syncEdge: 'sincroniza',
      external: 'Externo',
    },
    componentsHeading: 'Qué hace cada pieza',
    components: [
      {
        name: 'API gateway',
        text: 'Punto de entrada único. Valida el login contra el servicio de usuarios, emite tokens de acceso y de refresco en cookies HTTP-only, los renueva cuando vencen y reenvía cada pedido al servicio que corresponde junto con los roles y secciones del usuario.',
      },
      {
        name: 'Servicio de usuarios',
        text: 'Registro, login, roles y permisos. También define qué secciones ve cada usuario, así el menú de la aplicación se arma según su perfil.',
      },
      {
        name: 'Servicio de telecomunicaciones',
        text: 'Inventario de la red de fibra (equipos OLT y ONT) y de los servicios de internet y VoIP de cada socio.',
      },
      {
        name: 'Servicio de notificaciones',
        text: 'Envía por WhatsApp los códigos de verificación del registro, con tiempo de validez.',
      },
      {
        name: 'Sync bridge',
        text: 'Lee la base administrativa de la cooperativa y mantiene PSCOOP actualizado, para que socios y servicios coincidan con lo que ya existe.',
      },
    ],
    decisionsHeading: 'Decisiones de diseño',
    decisions: [
      'Autorización en dos niveles: el gateway autentica y cada servicio decide si el usuario puede usar cada endpoint según los permisos que recibe.',
      'Una base de datos por servicio, para que cada dominio evolucione y se despliegue por separado.',
      'Redes de Docker separadas para frontend y backend: los servicios internos no quedan expuestos directamente.',
      'La base administrativa sigue siendo la fuente de verdad; PSCOOP se sincroniza con ella en vez de reemplazarla.',
    ],
  },
  projects: {
    heading: 'Proyectos destacados',
    lead: 'Tres sistemas que construí para la cooperativa, en uso por socios y personal.',
    items: [
      {
        id: 'tickets',
        name: 'Sistema de tickets y reclamos',
        summary:
          'Centraliza los reclamos de telecomunicaciones, agua y energía para que atención al cliente y técnicos trabajen sobre la misma cola.',
        points: [
          'Acceso por roles: atención al cliente ve todo; cada técnico gestiona su área.',
          'Prioridades, asignación automática al técnico del área y derivación entre técnicos.',
          'Pausar o resolver exige una nota, y los tickets pausados más de 15 días se cierran solos.',
          'Calificaciones y una vista móvil para usar desde el celular.',
          'Documenté la API y escribí la guía de despliegue en producción.',
        ],
        stack: ['React', 'Material UI', 'Node.js', 'Express', 'SQLite', 'JWT', 'Docker', 'Nginx', 'Ubuntu Server'],
        flowLabel: 'Ciclo de vida de un ticket',
        flow: [
          { title: 'Abierto', text: 'Se asigna solo al técnico del área.' },
          { title: 'En pausa', text: 'Con nota obligatoria. A los 15 días se cierra.' },
          { title: 'Resuelto', text: 'Con nota obligatoria y calificación.' },
        ],
      },
      {
        id: 'voz',
        name: 'Asistente de voz con IA',
        summary:
          'Un asistente que atiende por teléfono los reclamos de los clientes, para que el personal pueda dedicarse a otras tareas.',
        points: [
          'Atiende las llamadas de reclamos con un agente conversacional de IA.',
          'Funciona en producción, dentro de la atención diaria de la cooperativa.',
        ],
        stack: ['IA conversacional', 'Automatización de voz', 'Integración de LLM'],
        flowLabel: 'Cómo se atiende un reclamo',
        flow: [
          { title: 'Llamada', text: 'El cliente llama para hacer un reclamo.' },
          { title: 'Asistente', text: 'La IA conversa con el cliente y toma el reclamo.' },
          { title: 'Personal', text: 'El equipo queda libre para otras tareas.' },
        ],
      },
      {
        id: 'registro',
        name: 'Registro con WhatsApp y vinculación de servicios',
        summary:
          'El alta de usuarios en PSCOOP: verifica el celular por WhatsApp y conecta la cuenta con los servicios que el socio ya tiene en la cooperativa.',
        points: [
          'Verificación del celular con un código por WhatsApp que vence.',
          'Vinculación de cada cuenta con sus registros de servicio en la cooperativa.',
          'Soporta socios con varios servicios y acceso compartido entre cuentas.',
        ],
        stack: ['React', 'Django REST Framework', 'Flask', 'MariaDB', 'WhatsApp'],
        flowLabel: 'Pasos del alta',
        flow: [
          { title: 'Registro', text: 'El socio crea su cuenta con su celular.' },
          { title: 'Código', text: 'Recibe un código por WhatsApp y lo confirma.' },
          { title: 'Vinculación', text: 'La cuenta se conecta con sus servicios.' },
        ],
      },
    ],
  },
  experience: {
    heading: 'Experiencia',
    jobs: [
      {
        role: 'Full Stack Developer',
        company: 'Cooperativa Eléctrica de Justiniano Posse',
        period: 'Abr 2024 – presente',
        start: '2024-04',
        end: null,
        points: [
          'Diseñé y lideré el desarrollo de PSCOOP, el ecosistema de microservicios que gestiona fibra óptica, VoIP/ONT e internet para más de 10.000 socios.',
          'Armé la plataforma en torno a un API gateway con servicios independientes y un servicio de sincronización con la base administrativa.',
          'Desarrollé el sistema de tickets y reclamos, el registro con verificación por WhatsApp y el asistente de voz con IA.',
          'Desarrollo y mantengo aplicaciones con MariaDB, Python, Django REST Framework y React, y administro servidores Linux de desarrollo y producción.',
        ],
        stack: ['Python', 'Django REST', 'Flask', 'React', 'Node.js', 'MariaDB', 'Docker', 'Linux'],
      },
      {
        role: 'Backend Developer',
        company: 'KINGCONF',
        period: 'Sep 2023 – May 2024',
        start: '2023-09',
        end: '2024-05',
        points: [
          'Desarrollé y optimicé funcionalidades de sistemas existentes y diseñé la arquitectura de mejoras nuevas.',
          'Encontré y resolví problemas de backend para mejorar la estabilidad del sistema.',
          'Administré y optimicé bases SQL Server que sostienen la operación central del negocio.',
        ],
        stack: ['C#', '.NET', 'ASP.NET', 'SQL Server', 'JavaScript', 'Git'],
      },
    ],
  },
  skills: {
    heading: 'Habilidades técnicas',
    groups: [
      { name: 'Lenguajes', items: ['Python', 'JavaScript', 'TypeScript', 'C#', 'Java'] },
      {
        name: 'Frameworks y librerías',
        items: ['Django', 'Django REST Framework', 'React', 'Node.js', 'Express', 'ASP.NET', '.NET', 'Angular', 'Next.js', 'Tailwind CSS', 'Material UI', 'Bootstrap'],
      },
      { name: 'Bases de datos', items: ['MariaDB', 'MySQL', 'PostgreSQL', 'SQL Server', 'SQLite', 'Redis'] },
      {
        name: 'Cloud e infraestructura',
        items: ['Docker', 'Microservicios', 'API Gateway', 'APIs REST', 'Autenticación JWT', 'Nginx', 'Servidores Linux', 'AWS: S3, Lambda, DynamoDB y SQS (autodidacta)'],
      },
      { name: 'IA y automatización', items: ['Agentes conversacionales', 'Automatización de voz con IA', 'Integración con OpenAI GPT'] },
      { name: 'Herramientas', items: ['Git', 'GitHub', 'GitLab', 'Jira'] },
    ],
  },
  education: {
    heading: 'Educación',
    items: [
      { title: 'Tecnicatura Universitaria en Programación', place: 'Universidad Tecnológica Nacional, Facultad Regional Córdoba', period: '2021 – 2023' },
      { title: 'Curso de introducción a la programación', place: 'Universidad Nacional de Córdoba', period: '2021' },
    ],
    languagesHeading: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio (B1–B2)' },
    ],
  },
  contact: {
    heading: 'Contacto',
    text: 'Busco roles de desarrollo full stack, integración de IA o ingeniería cloud, en Argentina o en el exterior. Escribime y te respondo.',
    emailLabel: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cvHeading: 'Descargar CV',
    cvEs: 'CV en español (PDF)',
    cvEn: 'CV en inglés (PDF)',
  },
  footer: 'Valentín Hidalgo. Sitio hecho con Astro.',
  stackLabel: 'Stack',
};

const en: Content = {
  meta: {
    title: 'Valentín Hidalgo — Full Stack Developer, AI Integration & Cloud',
    description:
      'Portfolio of Valentín Hidalgo, a full stack developer from Córdoba, Argentina. He designed and led PSCOOP, the microservices platform of a utility cooperative serving 10,000+ members.',
    ogLocale: 'en_US',
    ogAlt: 'Valentín Hidalgo, full stack developer',
  },
  skip: 'Skip to content',
  nav: { pscoop: 'PSCOOP', projects: 'Projects', experience: 'Experience', contact: 'Contact', label: 'Sections' },
  themeToggle: 'Switch between light and dark mode',
  langSwitch: { label: 'Leer esta página en español', short: 'ES', target: 'es' },
  hero: {
    role: 'Full Stack Developer, AI Integration & Cloud Infrastructure',
    statement: 'I built the platform that runs a utility cooperative with 10,000+ members.',
    intro:
      'I design systems end to end: database, APIs, frontend and deployment. Right now I’m going deeper into cloud infrastructure (AWS) and applied AI integration.',
    location: 'Córdoba, Argentina. Open to relocation.',
    ctaPrimary: 'Read the PSCOOP case',
    ctaSecondary: 'Get in touch',
  },
  pscoop: {
    heading: 'PSCOOP, the platform behind the Justiniano Posse Electric Cooperative',
    lead:
      'A Docker-based microservices ecosystem that manages fiber optic, VoIP/ONT and internet services for more than 10,000 members. I designed it and led its development, from the data model to the frontend.',
    context: [
      'The cooperative supplies electricity, water and telecom services to its town. It needed its own system to manage the fiber network and each member’s services, while staying in step with the administrative system it already relied on.',
      'Instead of a monolith, I built the platform around an API gateway: each domain lives in its own service with its own database, and the whole stack runs on Docker in development and production.',
    ],
    diagramTitle: 'PSCOOP architecture',
    diagramDesc:
      'Members and staff use a React web app. Every request goes through the API gateway, which authenticates with JWT and routes to the users, telecom and notifications services. Users and telecom each own a MariaDB database. Notifications sends WhatsApp messages. A sync bridge keeps those databases in line with the cooperative’s administrative database. Everything runs in Docker containers.',
    diagramScrollHint: 'Swipe the diagram to see all of it.',
    d: {
      people: 'Members & staff',
      frontend: 'Web app',
      frontendSub: 'React, Vite, Tailwind',
      gateway: 'API Gateway',
      gatewaySub: 'Flask, JWT, Redis',
      users: 'Users',
      usersSub: 'Django REST',
      telecom: 'Telecom',
      telecomSub: 'Django REST, Redis',
      notif: 'Notifications',
      notifSub: 'Flask',
      db: 'MariaDB',
      sync: 'Sync bridge',
      syncSub: 'Flask, ODBC',
      whatsapp: 'WhatsApp',
      adminDb: 'Administrative DB',
      adminDbSub: 'of the cooperative',
      docker: 'Docker containers',
      syncEdge: 'syncs',
      external: 'External',
    },
    componentsHeading: 'What each part does',
    components: [
      {
        name: 'API gateway',
        text: 'The single entry point. It checks logins against the users service, issues access and refresh tokens in HTTP-only cookies, refreshes them when they expire, and forwards each request to the right service along with the user’s roles and sections.',
      },
      {
        name: 'Users service',
        text: 'Sign-up, login, roles and permissions. It also defines which sections each user can see, so the app builds its menu from the user’s profile.',
      },
      {
        name: 'Telecom service',
        text: 'Inventory of the fiber network (OLT and ONT equipment) and of each member’s internet and VoIP services.',
      },
      {
        name: 'Notifications service',
        text: 'Sends the sign-up verification codes over WhatsApp, each with an expiry time.',
      },
      {
        name: 'Sync bridge',
        text: 'Reads the cooperative’s administrative database and keeps PSCOOP up to date, so members and services match the records that already exist.',
      },
    ],
    decisionsHeading: 'Design decisions',
    decisions: [
      'Two-level authorization: the gateway authenticates, and each service decides whether the user may call each endpoint based on the permissions it receives.',
      'One database per service, so each domain can evolve and ship on its own.',
      'Separate Docker networks for frontend and backend, so internal services are never exposed directly.',
      'The administrative database stays the source of truth; PSCOOP syncs with it instead of replacing it.',
    ],
  },
  projects: {
    heading: 'Selected projects',
    lead: 'Three systems I built for the cooperative, used by members and staff.',
    items: [
      {
        id: 'tickets',
        name: 'Ticket and claims system',
        summary:
          'Brings telecom, water and electricity claims into one place so customer service and technicians work from the same queue.',
        points: [
          'Role-based access: customer service sees everything; each technician handles their own area.',
          'Priorities, automatic assignment to the area’s technician, and hand-offs between technicians.',
          'Pausing or resolving requires a note, and tickets paused for more than 15 days close automatically.',
          'Ratings, plus a mobile view for working from a phone.',
          'I documented the API and wrote the production deployment guide.',
        ],
        stack: ['React', 'Material UI', 'Node.js', 'Express', 'SQLite', 'JWT', 'Docker', 'Nginx', 'Ubuntu Server'],
        flowLabel: 'Ticket lifecycle',
        flow: [
          { title: 'Open', text: 'Assigned automatically to the area’s technician.' },
          { title: 'Paused', text: 'Requires a note. Closes after 15 days.' },
          { title: 'Resolved', text: 'Requires a note and gets a rating.' },
        ],
      },
      {
        id: 'voz',
        name: 'AI voice assistant',
        summary:
          'An assistant that takes customer claims over the phone, so staff can spend their time on other work.',
        points: [
          'Handles claim calls with a conversational AI agent.',
          'Runs in production as part of the cooperative’s day-to-day customer service.',
        ],
        stack: ['Conversational AI', 'Voice automation', 'LLM integration'],
        flowLabel: 'How a claim is handled',
        flow: [
          { title: 'Call', text: 'The customer calls in with a claim.' },
          { title: 'Assistant', text: 'The AI talks with the customer and takes the claim.' },
          { title: 'Staff', text: 'The team is free for other work.' },
        ],
      },
      {
        id: 'registro',
        name: 'WhatsApp sign-up and service linking',
        summary:
          'How members join PSCOOP: their phone is verified over WhatsApp and the account is connected to the services they already have with the cooperative.',
        points: [
          'Phone verification with a WhatsApp code that expires.',
          'Each account is linked to the member’s service records at the cooperative.',
          'Supports members with several services and shared access between accounts.',
        ],
        stack: ['React', 'Django REST Framework', 'Flask', 'MariaDB', 'WhatsApp'],
        flowLabel: 'Sign-up steps',
        flow: [
          { title: 'Sign up', text: 'The member creates an account with their phone.' },
          { title: 'Code', text: 'They get a WhatsApp code and confirm it.' },
          { title: 'Link', text: 'The account connects to their services.' },
        ],
      },
    ],
  },
  experience: {
    heading: 'Experience',
    jobs: [
      {
        role: 'Full Stack Developer',
        company: 'Cooperativa Eléctrica de Justiniano Posse',
        period: 'Apr 2024 – present',
        start: '2024-04',
        end: null,
        points: [
          'Designed and led development of PSCOOP, the microservices ecosystem that manages fiber optic, VoIP/ONT and internet services for 10,000+ members.',
          'Built the platform around an API gateway with independent services and a sync service tied to the administrative database.',
          'Built the ticket and claims system, WhatsApp-verified sign-up, and the AI voice assistant.',
          'Build and maintain applications with MariaDB, Python, Django REST Framework and React, and run Linux servers for development and production.',
        ],
        stack: ['Python', 'Django REST', 'Flask', 'React', 'Node.js', 'MariaDB', 'Docker', 'Linux'],
      },
      {
        role: 'Backend Developer',
        company: 'KINGCONF',
        period: 'Sep 2023 – May 2024',
        start: '2023-09',
        end: '2024-05',
        points: [
          'Built and optimized features in existing systems and designed the architecture for new improvements.',
          'Tracked down and fixed backend issues to make the system more stable.',
          'Administered and tuned the SQL Server databases behind core business operations.',
        ],
        stack: ['C#', '.NET', 'ASP.NET', 'SQL Server', 'JavaScript', 'Git'],
      },
    ],
  },
  skills: {
    heading: 'Technical skills',
    groups: [
      { name: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C#', 'Java'] },
      {
        name: 'Frameworks & libraries',
        items: ['Django', 'Django REST Framework', 'React', 'Node.js', 'Express', 'ASP.NET', '.NET', 'Angular', 'Next.js', 'Tailwind CSS', 'Material UI', 'Bootstrap'],
      },
      { name: 'Databases', items: ['MariaDB', 'MySQL', 'PostgreSQL', 'SQL Server', 'SQLite', 'Redis'] },
      {
        name: 'Cloud & infrastructure',
        items: ['Docker', 'Microservices', 'API Gateway', 'REST APIs', 'JWT authentication', 'Nginx', 'Linux servers', 'AWS: S3, Lambda, DynamoDB and SQS (self-directed)'],
      },
      { name: 'AI & automation', items: ['Conversational AI agents', 'AI voice automation', 'OpenAI GPT integration'] },
      { name: 'Tools', items: ['Git', 'GitHub', 'GitLab', 'Jira'] },
    ],
  },
  education: {
    heading: 'Education',
    items: [
      { title: 'University Degree in Programming (Tecnicatura Universitaria en Programación)', place: 'Universidad Tecnológica Nacional, Córdoba', period: '2021 – 2023' },
      { title: 'Introduction to Programming course', place: 'Universidad Nacional de Córdoba', period: '2021' },
    ],
    languagesHeading: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Intermediate (B2)' },
    ],
  },
  contact: {
    heading: 'Contact',
    text: 'I’m looking for full stack, AI integration or cloud engineering roles, in Argentina or abroad. Send me a message and I’ll get back to you.',
    emailLabel: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cvHeading: 'Download my CV',
    cvEs: 'CV in Spanish (PDF)',
    cvEn: 'CV in English (PDF)',
  },
  footer: 'Valentín Hidalgo. Built with Astro.',
  stackLabel: 'Stack',
};

export const content: Record<Lang, Content> = { es, en };
