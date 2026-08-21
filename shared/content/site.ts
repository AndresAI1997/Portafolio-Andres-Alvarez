import type { Certification, Experience, Hobby, Localized, Skill, TechSkill } from '../types'

/** Identidad y datos de contacto. */
export const profile = {
  name: 'Andrés Álvarez',
  avatar: 'media/kiosko.webp',
  portrait: 'media/retrato.webp',
  location: { es: 'Tandil, Buenos Aires, Argentina', en: 'Tandil, Buenos Aires, Argentina' },
  cvUrl: 'Andres-Alvarez-CV.pdf',
  githubUser: 'AndresAI1997',
  role: {
    es: 'Desarrollador full stack y analista de datos',
    en: 'Full stack developer and data analyst',
  } satisfies Localized<string>,
  tagline: {
    es: 'Construyo aplicaciones web de punta a punta y convierto datos en decisiones.',
    en: 'I build web applications end to end and turn data into decisions.',
  } satisfies Localized<string>,
  about: {
    es: [
      'Estudio la Tecnicatura Universitaria en Desarrollo de Aplicaciones Informáticas (TUDAI) en la Facultad de Ciencias Exactas de la UNICEN, en Tandil.',
      'Trabajo principalmente con Java, JavaScript, TypeScript, PHP, Python y SQL. Desarrollo aplicaciones web con React y Node.js, mantengo un sistema de gestión en PHP sobre Firebird, y uso Git y GitHub para el control de versiones. Me interesa el backend y las decisiones de arquitectura que hacen que un sistema siga siendo mantenible cuando crece.',
      'También aplico análisis y ciencia de datos con SQL, BigQuery, R y Tableau para transformar datos en información accionable, incluyendo modelos de clasificación y dashboards para comunicar resultados.',
      'Incorporé la IA a mi forma de trabajar: uso agentes de código para acelerar refactors, tests y documentación, con instrucciones propias para que respeten las convenciones de cada proyecto. Las decisiones de diseño las tomo yo, y verifico la salida antes de integrarla.',
    ],
    en: [
      'I am studying Applied Software Development (TUDAI) at the Faculty of Exact Sciences, UNICEN, in Tandil, Argentina.',
      'I work mainly with Java, JavaScript, TypeScript, PHP, Python and SQL. I build web applications with React and Node.js, maintain a management system in PHP over Firebird, and use Git and GitHub for version control. I am drawn to backend work and to the architectural decisions that keep a system maintainable as it grows.',
      'I also apply data analysis and data science with SQL, BigQuery, R and Tableau to turn data into actionable insight, including classification models and dashboards to communicate results.',
      'I have made AI part of how I work: I use coding agents to speed up refactors, tests and documentation, with my own instructions so they respect the conventions of each project. I make the design decisions, and I verify the output before integrating it.',
    ],
  } satisfies Localized<string[]>,
} as const

export const contact = {
  phone: '+54 223 546 7038',
  phoneHref: 'tel:+542235467038',
  linkedin: 'https://linkedin.com/in/andres-alvarez-933409219',
  github: 'https://github.com/AndresAI1997',
} as const

/**
 * Stack declarado con nivel de dominio autoevaluado. La UI lo etiqueta como
 * autoevaluación: inflar barras sin decirlo es ruido, no información.
 */
export const techSkills: TechSkill[] = [
  { name: 'Java', level: 85, category: 'lenguaje' },
  { name: 'JavaScript', level: 80, category: 'lenguaje' },
  { name: 'PHP', level: 80, category: 'lenguaje' },
  { name: 'TypeScript', level: 40, category: 'lenguaje' },
  { name: 'Python', level: 70, category: 'lenguaje' },
  { name: 'SQL', level: 80, category: 'datos' },
  { name: 'R', level: 55, category: 'datos' },
  { name: 'React', level: 75, category: 'frontend' },
  { name: 'HTML & CSS', level: 85, category: 'frontend' },
  { name: 'Node.js', level: 70, category: 'backend' },
  { name: 'Express', level: 70, category: 'backend' },
  { name: 'REST APIs', level: 55, category: 'backend' },
  { name: 'MySQL', level: 75, category: 'datos' },
  { name: 'Firebird', level: 70, category: 'datos' },
  { name: 'BigQuery', level: 55, category: 'datos' },
  { name: 'Tableau', level: 70, category: 'datos' },
  { name: 'Git & GitHub', level: 80, category: 'herramientas' },
  { name: 'GitHub Actions', level: 65, category: 'herramientas' },
  { name: 'Vite', level: 65, category: 'herramientas' },
  { name: 'Vitest', level: 60, category: 'herramientas' },
  { name: 'Claude Code', level: 75, category: 'herramientas' },
  { name: 'Linux', level: 60, category: 'herramientas' },
]

/**
 * Experiencia laboral. El orden es del puesto más reciente hacia atrás, y la UI
 * lo renderiza como lista ordenada porque acá la secuencia significa algo.
 */
export const experience: Experience[] = [
  {
    id: 'soporte-remoto',
    role: { es: 'Asistente técnico — Soporte remoto', en: 'Technical assistant — Remote support' },
    org: { es: 'Servicios de internet y TV', en: 'Internet and TV services' },
    period: '2020 – 2026',
    highlights: {
      es: [
        'Soporte técnico remoto para hasta 4 clientes en simultáneo, con cerca de 25 incidencias por día en los picos de demanda.',
        'Resolución de fallas y gestión de incidentes hasta su cierre, priorizando por urgencia y volumen de cada cliente.',
        'Monitoreo de código PHP y consultas a bases de datos para diagnosticar problemas de servicio.',
        'Coordinación con técnicos en campo para la activación de servicios y el seguimiento de casos.',
      ],
      en: [
        'Remote technical support for up to 4 clients at once, handling around 25 incidents a day at peak demand.',
        'Fault resolution and incident management through to closure, prioritised by each client urgency and volume.',
        'Monitoring PHP code and querying databases to diagnose service problems.',
        'Coordinating with field technicians on service activation and case follow-up.',
      ],
    },
  },
]

/** Certificaciones con su carga horaria: el dato que hace comparable un curso. */
export const certifications: Certification[] = [
  {
    id: 'google-data-analytics',
    name: {
      es: 'Google Data Analytics Professional Certificate',
      en: 'Google Data Analytics Professional Certificate',
    },
    issuer: 'Coursera',
    hours: 120,
    topics: {
      es: 'SQL, BigQuery, R, Tableau y presentación de reportes.',
      en: 'SQL, BigQuery, R, Tableau and report presentation.',
    },
  },
  {
    id: 'conectar-empleo',
    name: { es: 'Conectar Empleo', en: 'Conectar Empleo' },
    issuer: 'Fundación Telefónica Movistar',
    hours: 100,
    topics: {
      es: 'HTML y CSS, Java estándar, Big Data e introducción al diseño de videojuegos.',
      en: 'HTML and CSS, standard Java, Big Data and an introduction to game design.',
    },
  },
]

export const skills: Skill[] = [
  {
    id: 'backend',
    variant: 'tech',
    icon: 'server',
    title: { es: 'Desarrollo y backend', en: 'Development and backend' },
    items: {
      es: [
        'Diseño de APIs REST con Node.js y Express, con validación de entrada y manejo de errores centralizado.',
        'Aplicaciones web en PHP sobre Firebird: consultas preparadas, cálculo de precios y planes, y endpoints propios para el front.',
        'Programación orientada a objetos en Java: herencia, encapsulamiento y composición.',
        'Modelado de datos y consultas SQL sobre MySQL y BigQuery.',
        'Control de versiones con Git y flujo de trabajo basado en ramas.',
      ],
      en: [
        'REST API design with Node.js and Express, with input validation and centralised error handling.',
        'PHP web applications over Firebird: prepared statements, pricing and plan calculations, and custom endpoints for the front end.',
        'Object-oriented programming in Java: inheritance, encapsulation and composition.',
        'Data modelling and SQL queries over MySQL and BigQuery.',
        'Version control with Git and a branch-based workflow.',
      ],
    },
  },
  {
    id: 'frontend',
    variant: 'soft',
    icon: 'layout',
    title: { es: 'Frontend y producto', en: 'Frontend and product' },
    items: {
      es: [
        'Interfaces en React con TypeScript, estado derivado y componentes reutilizables.',
        'Accesibilidad: navegación por teclado, contraste y foco visible.',
        'Diseño responsivo con CSS moderno (grid, custom properties, container queries).',
        'Rendimiento: carga diferida, división de bundle y control de re-renderizados.',
      ],
      en: [
        'React interfaces with TypeScript, derived state and reusable components.',
        'Accessibility: keyboard navigation, contrast and visible focus.',
        'Responsive design with modern CSS (grid, custom properties, container queries).',
        'Performance: lazy loading, bundle splitting and re-render control.',
      ],
    },
  },
  {
    id: 'data',
    variant: 'analytics',
    icon: 'chart',
    title: { es: 'Datos y análisis', en: 'Data and analysis' },
    items: {
      es: [
        'Limpieza y modelado de datasets grandes con Python, R y SQL.',
        'Análisis exploratorio para detectar patrones de uso y comportamiento.',
        'Entrenamiento y evaluación de modelos de clasificación (Regresión Logística, Random Forest), con métricas de desempeño.',
        'Dashboards en Tableau para comunicar hallazgos a públicos no técnicos.',
      ],
      en: [
        'Cleaning and modelling large datasets with Python, R and SQL.',
        'Exploratory analysis to detect usage and behaviour patterns.',
        'Training and evaluating classification models (Logistic Regression, Random Forest), with performance metrics.',
        'Tableau dashboards to communicate findings to non-technical audiences.',
      ],
    },
  },
  {
    id: 'ia',
    variant: 'ai',
    icon: 'bot',
    title: { es: 'IA aplicada al desarrollo', en: 'AI applied to development' },
    items: {
      es: [
        'Trabajo diario con agentes de código: delego tareas acotadas y reviso cada cambio antes de integrarlo.',
        'Escribo instrucciones y convenciones propias del proyecto para que el agente las siga en vez de improvisar.',
        'Uso la IA para acelerar refactors, tests y documentación; las decisiones de arquitectura las tomo yo.',
        'Nada entra al repositorio sin pasar tipos, lint y tests: la salida del agente se verifica, no se asume.',
      ],
      en: [
        'Daily work with coding agents: I delegate well-scoped tasks and review every change before it lands.',
        'I write project-specific instructions and conventions so the agent follows them instead of improvising.',
        'I use AI to speed up refactors, tests and documentation; I make the architectural decisions myself.',
        'Nothing lands in the repository without passing types, lint and tests: agent output is verified, not assumed.',
      ],
    },
  },
  {
    id: 'languages',
    variant: 'languages',
    icon: 'globe',
    title: { es: 'Idiomas y comunicación', en: 'Languages and communication' },
    items: {
      es: [
        'Español nativo, con foco en redacción clara de documentación técnica.',
        'Inglés intermedio-avanzado: lectura fluida de documentación y reuniones.',
        'Portugués básico: lectura y comprensión general.',
        'Traducción de resultados técnicos en historias claras para stakeholders.',
        'Documentación de decisiones para que el equipo pueda retomarlas después.',
      ],
      en: [
        'Native Spanish, with a focus on clear technical documentation.',
        'Upper-intermediate English: fluent reading of documentation and meetings.',
        'Basic Portuguese: reading and general comprehension.',
        'Translating technical results into clear stories for stakeholders.',
        'Documenting decisions so the team can pick them up later.',
      ],
    },
  },
]

export const hobbies: Hobby[] = [
  {
    id: 'dev',
    variant: 'dev',
    icon: 'code',
    title: { es: 'Desarrollo', en: 'Development' },
    text: {
      es: 'Explorar tecnologías nuevas y profundizar en las que ya conozco. Últimamente me interesa mucho el uso de la inteligencia artificial para optimizar procesos y crear soluciones más inteligentes.',
      en: 'Exploring new technologies and going deeper into the ones I already know. Lately I am especially interested in using AI to streamline processes and build smarter solutions.',
    },
  },
  {
    id: 'sports',
    variant: 'sports',
    icon: 'activity',
    title: { es: 'Deportes', en: 'Sports' },
    text: {
      es: 'Practico fútbol y básquet, dos deportes que me ayudan a mantener el foco y conectar con otras personas. Jugar en equipo me enseñó a comunicarme mejor y a disfrutar cada desafío.',
      en: 'I play football and basketball, two sports that help me stay focused and connect with people. Playing as a team taught me to communicate better and to enjoy every challenge.',
    },
  },
  {
    id: 'anime',
    variant: 'anime',
    icon: 'sparkles',
    title: { es: 'Héroes y anime', en: 'Heroes and anime' },
    text: {
      es: 'Los personajes de mis series favoritas me inspiran a seguir mis ideas. Sus historias me enseñaron resiliencia y la importancia del esfuerzo constante, valores que aplico en cada proyecto.',
      en: 'Characters from my favourite series inspire me to follow my ideas. Their stories taught me resilience and the value of consistent effort, which I apply to every project.',
    },
  },
  {
    id: 'reading',
    variant: 'reading',
    icon: 'book',
    title: { es: 'Lectura', en: 'Reading' },
    text: {
      es: 'Leer se convirtió en uno de mis hábitos más valiosos. Mi género favorito es la literatura —Borges es mi autor de cabecera—, aunque también disfruto de los cómics.',
      en: 'Reading became one of my most valuable habits. Literature is my favourite genre — Borges is my go-to author — though I also enjoy comics.',
    },
  },
]
