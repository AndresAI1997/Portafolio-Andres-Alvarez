import type { Project } from '../types'

/**
 * Catálogo de proyectos. Es la única fuente de verdad: la consume tanto la app
 * de React (modo estático) como la API de Express (modo full stack).
 *
 * Para agregar un proyecto, copiá un objeto y editalo. TypeScript avisa si
 * falta un campo o si una traducción quedó incompleta.
 */
export const projects: Project[] = [
  {
    id: 'kiosko-digital',
    category: 'fullstack',
    year: 2025,
    featured: true,
    image: 'media/kiosko.webp',
    repo: 'AndresAI1997/Kiosko',
    tags: ['Node.js', 'React', 'REST API', 'Full Stack'],
    title: {
      es: 'Kiosko Digital Inteligente',
      en: 'Smart Digital Kiosk',
    },
    summary: {
      es: 'Kiosko virtual con API en Node.js, panel de administración y dashboards de venta en tiempo real.',
      en: 'Virtual kiosk with a Node.js API, an admin panel and real-time sales dashboards.',
    },
    description: {
      es: [
        'Kiosko virtual pensado para automatizar la venta de artículos de librería y snacks en entornos educativos.',
        'El sistema combina una API en Node.js con una interfaz responsiva en React, sincronizada con un panel de administración que permite actualizar precios, stock y combos promocionales en tiempo real.',
        'Incluye autenticación de vendedores, tickets de compra imprimibles y dashboards de ventas que ayudan a detectar productos estrella y horarios pico.',
      ],
      en: [
        'A virtual kiosk built to automate the sale of stationery and snacks in educational settings.',
        'The system pairs a Node.js API with a responsive React interface, synchronised with an admin panel that updates prices, stock and promo bundles in real time.',
        'It includes seller authentication, printable receipts and sales dashboards that surface best sellers and peak hours.',
      ],
    },
    highlights: {
      es: [
        'Separación clara entre API, panel de administración y punto de venta.',
        'Autenticación de vendedores y control de acceso por rol.',
        'Dashboards que cruzan ventas por producto y por franja horaria.',
      ],
      en: [
        'Clear separation between API, admin panel and point of sale.',
        'Seller authentication with role-based access control.',
        'Dashboards cross-referencing sales by product and by time slot.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/AndresAI1997/Kiosko',
        label: { es: 'Ver repositorio', en: 'View repository' },
      },
    ],
  },
  {
    id: 'castillos-europeos',
    category: 'fullstack',
    year: 2026,
    featured: true,
    image: 'media/castillo.webp',
    repo: 'AndresAI1997/proyecto-Castillos',
    tags: ['TypeScript', 'Express', 'REST API', 'Wikidata', 'Machine Learning'],
    title: {
      es: 'Atlas Interactivo de Castillos Europeos',
      en: 'Interactive Atlas of European Castles',
    },
    summary: {
      es: 'API REST propia sobre 23.259 castillos reales de Wikidata, con 101 tests, y un explorador web que consume sus estadísticas en vivo.',
      en: 'A REST API of my own over 23,259 real castles from Wikidata, with 101 tests, and a web explorer consuming its live statistics.',
    },
    description: {
      es: [
        'Empezó como análisis de datos sobre una base sintética de 10.000 castillos: consultas en BigQuery, tableros en Tableau y una app Java orientada a objetos.',
        'Auditar esa base fue lo que cambió el proyecto. Comprobé que las filas estaban generadas: los nombres eran códigos correlativos, los años quedaban cortados exactamente en 1000 y 1899, y las coordenadas caían dentro del país pero sin relación con la región declarada (Sajonia acertaba el 39,9 % de las veces). Así que la reemplacé por datos reales.',
        'Hoy el sistema corre sobre 23.259 castillos de Wikidata, con nombre, ubicación y declaración patrimonial verificables: cada ficha enlaza a su origen. Escribí una API REST en TypeScript y Express con búsqueda, filtros combinables, orden y paginado, que expone como endpoints las mismas consultas del análisis. Los campos que Wikidata no documenta se devuelven como null, y la API informa el porcentaje de cobertura de cada uno en lugar de rellenarlos.',
        'El front es un explorador sin dependencias ni compilación que consume esa API. Los filtros se resuelven en el servidor y las estadísticas se recalculan sobre el subconjunto visible, así que acotar a un país actualiza los cuatro gráficos junto con la tabla.',
      ],
      en: [
        'It started as data analysis over a synthetic dataset of 10,000 castles: BigQuery queries, Tableau dashboards and an object-oriented Java app.',
        'Auditing that dataset is what changed the project. I verified the rows were generated: names were sequential codes, years were clipped at exactly 1000 and 1899, and coordinates fell inside the country but bore no relation to the declared region (Saxony matched only 39.9% of the time). So I replaced it with real data.',
        'The system now runs on 23,259 castles from Wikidata, with verifiable names, locations and heritage status: every record links back to its source. I wrote a REST API in TypeScript and Express with search, combinable filters, sorting and pagination, exposing the analysis queries as endpoints. Fields Wikidata does not document are returned as null, and the API reports the coverage of each one rather than filling them in.',
        'The front end is a dependency-free, build-free explorer consuming that API. Filtering happens on the server and statistics recompute over the visible subset, so narrowing to one country updates all four charts along with the table.',
      ],
    },
    highlights: {
      es: [
        'Auditoría que detectó que el dataset original era sintético, y migración a 23.259 castillos reales de Wikidata.',
        'API REST tipada de punta a punta, con 101 tests y validación de cada parámetro con Zod.',
        'Los campos sin dato se declaran como tales y la API publica su cobertura: 13 % tiene año, 5 % tiene estilo.',
        'Modelo de clasificación evaluado con partición por grupos: pasa de +5,5 puntos sobre la tasa base a −17 al reservar regiones enteras, que es la medida de la fuga espacial.',
        'El paginado desempata por id: sin ese criterio estable, dos llamadas iguales podían repetir o saltear un registro.',
      ],
      en: [
        'An audit that found the original dataset was synthetic, and a migration to 23,259 real castles from Wikidata.',
        'A fully typed REST API with 101 tests and every parameter validated with Zod.',
        'Missing fields are declared as such and the API publishes their coverage: 13% have a year, 5% have a style.',
        'A classification model evaluated with grouped splits: it goes from +5.5 points over the base rate to −17 when whole regions are held out, which measures the spatial leakage.',
        'Pagination breaks ties by id: without that stable criterion, two identical calls could repeat or skip a record.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/AndresAI1997/proyecto-Castillos',
        label: { es: 'Ver repositorio', en: 'View repository' },
      },
      {
        kind: 'demo',
        url: 'https://andresai1997.github.io/proyecto-Castillos/',
        label: { es: 'Abrir versión web', en: 'Open live version' },
      },
    ],
  },
  {
    id: 'bike-sharing-ds',
    category: 'data',
    year: 2025,
    featured: true,
    image: 'media/bike-sharing.webp',
    repo: 'AndresAI1997/Proyecto-Data-Scientist',
    tags: ['Python', 'Machine Learning', 'Tableau', 'EDA'],
    title: {
      es: 'Bike Sharing — Data Science',
      en: 'Bike Sharing — Data Science',
    },
    summary: {
      es: 'Proyecto end-to-end: limpieza, análisis exploratorio, dashboard y modelos para predecir el tipo de usuario.',
      en: 'End-to-end project: cleaning, exploratory analysis, dashboard and models predicting user type.',
    },
    description: {
      es: [
        'Proyecto end-to-end para entender el uso de un sistema de bicicletas compartidas y detectar patrones en horarios, tipos de usuario y estilos de viaje.',
        'Realicé limpieza y preparación del dataset, análisis exploratorio profundo y la construcción de un dashboard en Tableau que compara hábitos de usuarios member vs casual.',
        'Entrené modelos de Machine Learning (Regresión Logística y Random Forest) para predecir el tipo de usuario según las características de cada viaje, integrando programación, visualización y modelado.',
      ],
      en: [
        'End-to-end project to understand the use of a bike-sharing system and detect patterns in schedules, user types and trip styles.',
        'I handled dataset cleaning and preparation, deep exploratory analysis and a Tableau dashboard comparing member vs casual habits.',
        'I trained machine learning models (Logistic Regression and Random Forest) to predict user type from trip features, combining programming, visualisation and modelling.',
      ],
    },
    highlights: {
      es: [
        'Comparación de dos algoritmos y evaluación de métricas.',
        'Feature engineering sobre duración, horario y estación de origen.',
        'Conclusiones traducidas a recomendaciones de negocio.',
      ],
      en: [
        'Comparison of two algorithms with metric evaluation.',
        'Feature engineering on duration, time of day and start station.',
        'Findings translated into business recommendations.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/AndresAI1997/Proyecto-Data-Scientist',
        label: { es: 'Ver proyecto', en: 'View project' },
      },
    ],
  },
  {
    id: 'tudai-api-login',
    category: 'web',
    year: 2022,
    featured: true,
    image: 'media/trabajo-pelis.webp',
    tags: ['JavaScript', 'REST API', 'Autenticación'],
    title: {
      es: 'Web con API y login — TUDAI',
      en: 'Web app with API and login — TUDAI',
    },
    summary: {
      es: 'Página dinámica en equipo: consumo de API, tabla interactiva, login y control de acceso.',
      en: 'Team-built dynamic site: API consumption, interactive table, login and access control.',
    },
    description: {
      es: [
        'Desarrollé junto a un compañero una página web dinámica que integra una API actualizable y una tabla interactiva para mostrar datos en tiempo real.',
        'Incluye un sistema de login, control de acceso y un catálogo visual adaptable, combinando diseño y funcionalidad.',
        'Fue parte de la cursada de la carrera TUDAI, y destacó por el trabajo en equipo y la integración de tecnologías web.',
      ],
      en: [
        'Together with a classmate I built a dynamic website integrating an updatable API and an interactive table showing live data.',
        'It includes a login system, access control and a responsive visual catalogue, combining design and functionality.',
        'It was part of the TUDAI degree coursework, and stood out for the teamwork and web technology integration.',
      ],
    },
    highlights: {
      es: [
        'Trabajo en equipo con control de versiones compartido.',
        'Consumo de API y renderizado dinámico de la tabla.',
        'Sesión de usuario y rutas protegidas.',
      ],
      en: [
        'Teamwork with shared version control.',
        'API consumption and dynamic table rendering.',
        'User session handling and protected routes.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/mmorandeira/TPE-TIO2022-G8',
        label: { es: 'Ver repositorio', en: 'View repository' },
      },
    ],
  },
  {
    id: 'portal-noticias',
    category: 'java',
    year: 2023,
    featured: false,
    image: 'media/portal-noticias.webp',
    tags: ['Java', 'POO', 'Colecciones'],
    title: {
      es: 'Portal de Noticias — Java',
      en: 'News Portal — Java',
    },
    summary: {
      es: 'Portal que organiza noticias por categoría, con búsqueda y filtros sobre colecciones.',
      en: 'Portal organising news by category, with search and filters over collections.',
    },
    description: {
      es: [
        'Desarrollé un portal de noticias en Java que organiza la información en categorías como deportes o policiales.',
        'El sistema permite buscar y filtrar noticias según distintos criterios, devolviendo listas dinámicas de resultados.',
        'Su estructura orientada a objetos facilita la expansión y el manejo eficiente del contenido.',
      ],
      en: [
        'A news portal in Java that organises information into categories such as sports or crime.',
        'The system searches and filters news by different criteria, returning dynamic result lists.',
        'Its object-oriented structure makes it easy to extend and to manage content efficiently.',
      ],
    },
    highlights: {
      es: [
        'Jerarquía de clases con herencia y polimorfismo.',
        'Filtros combinables sobre colecciones tipadas.',
      ],
      en: [
        'Class hierarchy using inheritance and polymorphism.',
        'Composable filters over typed collections.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/AndresAI1997/java_proyectos/tree/c59871251e0673a4af535de6fd0034ebb0611fc0/portal-noticias',
        label: { es: 'Ver repositorio', en: 'View repository' },
      },
    ],
  },
  {
    id: 'agencia-viajes',
    category: 'java',
    year: 2023,
    featured: false,
    image: 'media/agencia-viajes.webp',
    tags: ['Java', 'POO', 'Diseño modular'],
    title: {
      es: 'Agencia de Viajes — Java',
      en: 'Travel Agency — Java',
    },
    summary: {
      es: 'Gestión de clientes, paquetes y ofertas con un buscador multi-criterio.',
      en: 'Customer, package and offer management with a multi-criteria search.',
    },
    description: {
      es: [
        'Aplicación en Java orientada a objetos que gestiona clientes, paquetes de viaje y ofertas especiales.',
        'Incluye un buscador con filtros para consultar paquetes contratados por fecha, destino, precio o estado.',
        'Su diseño modular facilita agregar nuevas categorías y reglas de negocio sin tocar el resto del sistema.',
      ],
      en: [
        'An object-oriented Java application managing customers, travel packages and special offers.',
        'It includes a search tool filtering booked packages by date, destination, price or status.',
        'Its modular design makes it easy to add categories and business rules without touching the rest of the system.',
      ],
    },
    highlights: {
      es: [
        'Reglas de negocio aisladas del modelo de datos.',
        'Búsqueda combinando varios criterios a la vez.',
      ],
      en: [
        'Business rules isolated from the data model.',
        'Search combining several criteria at once.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/AndresAI1997/java_proyectos/tree/c59871251e0673a4af535de6fd0034ebb0611fc0/VIAJES',
        label: { es: 'Ver repositorio', en: 'View repository' },
      },
    ],
  },
  {
    id: 'sistema-farmacia',
    category: 'java',
    year: 2023,
    featured: false,
    image: 'media/farmacia.webp',
    tags: ['Java', 'POO', 'Herencia'],
    title: {
      es: 'Sistema de Farmacia — Java',
      en: 'Pharmacy System — Java',
    },
    summary: {
      es: 'Farmacia digital con registro de clientes, inventario y filtros de consumo por cliente.',
      en: 'Digital pharmacy with customer registry, inventory and per-customer consumption filters.',
    },
    description: {
      es: [
        'Ejercicio desarrollado en la cursada de Programación Orientada a Objetos (Java).',
        'El sistema simula una farmacia digital, con registro de clientes y productos farmacéuticos, además de un filtro de búsqueda que permite consultar qué productos consume cada cliente y gestionar el inventario.',
        'Se enfoca en aplicar principios de POO como herencia, encapsulamiento y composición para lograr un diseño modular.',
      ],
      en: [
        'An exercise built during the Object-Oriented Programming (Java) course.',
        'The system simulates a digital pharmacy with customer and product registries, plus a search filter to check what each customer consumes and to manage inventory.',
        'It focuses on applying OOP principles such as inheritance, encapsulation and composition for a modular design.',
      ],
    },
    highlights: {
      es: [
        'Uso explícito de herencia, encapsulamiento y composición.',
        'Inventario y consumo modelados como entidades separadas.',
      ],
      en: [
        'Explicit use of inheritance, encapsulation and composition.',
        'Inventory and consumption modelled as separate entities.',
      ],
    },
    links: [
      {
        kind: 'repo',
        url: 'https://github.com/AndresAI1997/java_proyectos/tree/c59871251e0673a4af535de6fd0034ebb0611fc0/farmacia',
        label: { es: 'Ver repositorio', en: 'View repository' },
      },
    ],
  },
  {
    id: 'alquiler-bicis-analytics',
    category: 'data',
    year: 2024,
    featured: false,
    image: 'media/alquiler-bici.webp',
    tags: ['R', 'SQL', 'Tableau', 'Google Sheets'],
    title: {
      es: 'Análisis de Alquiler de Bicicletas',
      en: 'Bike Rental Analysis',
    },
    summary: {
      es: 'Proyecto final del curso de Analista de Datos: comportamiento de usuarios y estrategias de suscripción.',
      en: 'Data Analyst course capstone: user behaviour and subscription strategy.',
    },
    description: {
      es: [
        'Proyecto final del curso de Analista de Datos, enfocado en una empresa de alquiler de bicicletas públicas.',
        'Utilicé Google Sheets y Tableau junto con R y SQL para analizar el comportamiento de los usuarios y proponer estrategias que mejoren la suscripción de clientes.',
        'El trabajo integró visualizaciones, limpieza de datos y análisis comparativo entre usuarios casuales y miembros activos.',
      ],
      en: [
        'Capstone project of the Data Analyst course, focused on a public bike-rental company.',
        'I used Google Sheets and Tableau together with R and SQL to analyse user behaviour and propose strategies to grow subscriptions.',
        'The work combined visualisations, data cleaning and comparative analysis between casual users and active members.',
      ],
    },
    highlights: {
      es: [
        'Comparación casual vs member sobre métricas de uso.',
        'Recomendaciones accionables derivadas de los datos.',
      ],
      en: [
        'Casual vs member comparison across usage metrics.',
        'Actionable recommendations derived from the data.',
      ],
    },
    links: [
      {
        kind: 'doc',
        url: 'https://github.com/AndresAI1997/Cursos_realizados/blob/e00cb4d56e07818856d9be0cf7f16eb4730462a2/Caso%20de%20prueba%20para%20certificado-%20Analisis%20de%20empresa%20de%20servicio%20de%20bicis.pdf',
        label: { es: 'Ver informe', en: 'View report' },
      },
    ],
  },
  {
    id: 'formacion-complementaria',
    category: 'web',
    year: 2024,
    featured: false,
    image: 'media/cursos.webp',
    tags: ['HTML', 'Java', 'Big Data'],
    title: {
      es: 'Formación complementaria',
      en: 'Complementary training',
    },
    summary: {
      es: 'Cursos fuera del ámbito académico: diseño web, Java Standard, videojuegos y Big Data.',
      en: 'Courses beyond the degree: web design, Standard Java, game design and Big Data.',
    },
    description: {
      es: [
        'Realicé distintos cursos fuera del ámbito académico para fortalecer mis conocimientos y explorar nuevas áreas por curiosidad y motivación personal.',
        'Entre ellos destacan: Diseño web con HTML, Programación en Java Standard, Introducción al diseño de videojuegos y Principios básicos de Big Data.',
        'Estos cursos me ayudaron a ampliar mi visión sobre el desarrollo, el análisis de datos y la creatividad aplicada a la tecnología.',
      ],
      en: [
        'I took several courses outside the degree to strengthen my knowledge and explore new areas out of curiosity.',
        'Highlights include: web design with HTML, Standard Java programming, an introduction to game design and Big Data fundamentals.',
        'They broadened my view of development, data analysis and creativity applied to technology.',
      ],
    },
    highlights: {
      es: [
        'Aprendizaje autodirigido y continuo.',
        'Exploración de áreas fuera del plan de estudios.',
      ],
      en: ['Self-directed, continuous learning.', 'Exploration of areas outside the curriculum.'],
    },
    links: [
      {
        kind: 'doc',
        url: 'https://github.com/AndresAI1997/Cursos_realizados/blob/e00cb4d56e07818856d9be0cf7f16eb4730462a2/cursos',
        label: { es: 'Ver listado', en: 'View list' },
      },
    ],
  },
]
