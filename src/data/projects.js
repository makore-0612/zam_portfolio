import {
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiMetabase,
  SiScikitlearn,
  SiStreamlit,
  SiPlotly,
  SiPytest,
  SiKaggle,
  SiPandas,
  SiApachespark,
  SiJupyter,
  SiReact,
  SiVite,
} from 'react-icons/si'

const BASE = import.meta.env.BASE_URL

export const projects = [
  {
    id: 1,
    title: {
      en: 'Analysis of Locational Marginal Prices in the National Electric System (SEN) and recommendations using graphs',
      es: 'Análisis de Precios Marginales Locales del SEN y recomendación con grafos',
    },
    href: 'https://makore-0612.github.io/energia_datosmasivos/',
    description: {
      en: 'Analysis of over 5.4 million locational marginal prices from Mexico\'s wholesale electricity market, across 2,459 nodes from August to October 2026, to find out whether prices have a network structure. I implemented LSH, PageRank, A-Priori, PCY and SON from scratch to find 13 price communities that follow transmission regions, identify which zones congest together, and recommend where to place battery, solar, wind or industrial load projects. Everything is presented on an interactive website. The biggest challenge was reducing the data volume without losing information: grouping near-identical nodes into 414 classes and turning each hour into a signed congestion basket, which taught me when an approximate algorithm is worth it over an exact one.',
      es: 'Análisis de más de 5.4 millones de precios marginales locales del Mercado Eléctrico Mayorista, de 2,459 nodos entre agosto y octubre de 2026, para descubrir si los precios tienen estructura de red. Implementé a mano LSH, PageRank, A-Priori, PCY y SON para encontrar 13 comunidades de precio que siguen a las regiones de transmisión, identificar qué zonas se congestionan juntas y recomendar dónde ubicar proyectos de baterías, solares, eólicos o cargas industriales. Todo se presenta en una página interactiva. El mayor reto fue reducir el volumen sin perder información: agrupar nodos casi idénticos en 414 clases y convertir cada hora en una canasta de congestión con signo, lo que me enseñó cuándo vale la pena un algoritmo aproximado frente al exacto.',
    },
    collaborators: [
      { name: 'Nadia Ramos', github: 'https://github.com/Nad2710' },
      { name: 'Karen A. Castrillo', github: 'https://github.com/agn3si' }
    ],
    image: `${BASE}images/sen.png`,
    tools: [
      { Icon: SiPython,      color: '#3776AB', label: 'Python'       },
      { Icon: SiApachespark, color: '#E25A1C', label: 'Apache Spark' },
      { Icon: SiScikitlearn, color: '#ff6d00', label: 'ScikitLearn'  },
      { Icon: SiReact,       color: '#61DAFB', label: 'React'        },
      { Icon: SiVite,        color: '#646CFF', label: 'Vite'         },
    ],
    tags: {
      en: ['Graphs', 'Frequent itemsets', 'Recommender', 'Energy'],
      es: ['Grafos', 'Itemsets frecuentes', 'Recomendación', 'Energía'],
    },
  },
  {
    id: 2,
    title: {
      en: 'Data migration and BI dashboard for an ice cream shop',
      es: 'Migración de datos y tablero BI para una nevería',
    },
    href: 'https://github.com/M1l3na24/Datengeist_BDNE',
    description: {
      en: 'Creation of an ETL pipeline from PostgreSQL to MongoDB according to the medallion architecture to expedite the reading of information and calculation of relevant business metrics that allow for faster decision-making. I did it as part of an undergraduate project; it allowed me to identify the appropriate infrastructure according to the needs of a business and to optimize the processing and storage of information reducing the use of space and time.',
      es: 'Creación de un pipeline ETL desde PostgreSQL a MongoDB de acuerdo con la arquitectura medallion para agilizar la lectura de información y el cálculo de métricas de negocio relevantes que permitan una toma de decisiones más rápida. Lo realicé como parte de una práctica en la licenciatura, me permitió identificar la infraestructura adecuada acorde a las necesidades de un negocio y a optimizar el procesamiento y guardado de información para reducir el uso de espacio y tiempo.',
    },
    collaborators: [
      { name: 'Milena F. Rivera', github: 'https://www.linkedin.com/in/milena-rivera-80801838a/' },
      { name: 'Valentina A. Cruz', github: 'https://www.linkedin.com/in/valentinaacruzm/' },
      { name: 'Ángel N. Pérez', github: 'https://github.com/Noelllp' },
      { name: 'Isaac Monroy', github: 'https://github.com/IsaacMoV' }
    ],

    image: `${BASE}images/datengeist.png`,
    tools: [
      { Icon: SiPython,     color: '#3776AB', label: 'Python'     },
      { Icon: SiPostgresql, color: '#4169E1', label: 'PostgreSQL' },
      { Icon: SiDocker,     color: '#2496ED', label: 'Docker'     },
      { Icon: SiMongodb,    color: '#47A248', label: 'MongoDB'    },
      { Icon: SiMetabase,   color: '#509EE3', label: 'Metabase'   },
      { Icon: SiScikitlearn,   color: '#ff6d00', label: 'ScikitLearn'   },
    ],
    tags: {
      en: ['BI', 'ETL', 'Dashboard', 'Containers'],
      es: ['BI', 'ETL', 'Tablero', 'Contenedores'],
    },
  },
  {
    id: 3,
    title: {
      en: 'Optimal portfolio calculation dashboard',
      es: 'Dashboard para cálculo de portafolios óptimos',
    },
    href: 'https://optimizacion-de-portafolios-bmv.onrender.com/',
    description: {
      en: 'Experiment, filter, and calculate the Markowitz efficient frontier for over 100 Mexican stock exchange assets using your desired parameters; obtain estimate evaluation through the spectral cutoff method. I created it based on the knowledge I gained while working on the end-of-semester project with classmates in the Introduction to Finance and Business course at university. It allowed me to put my fundamentals and skills into practice.',
      es: 'Experimenta, filtra y calcula con los parámetros que desees la frontera eficiente de Markowitz para más de 100 activos de la bolsa mexicana de valores; obtén evaluación de estimaciones a través del método de corte espectral. Lo creé a partir de los conocimientos adquiridos mientras trabajaba en el proyecto de final de semestre junto a compañeros de clase en el curso Introducción a las finanzas y a la empresa en la universidad. Permitió poner en práctica mis fundamentos y capacidades.',
    },
    collaborators: [
      { name: 'Milena F. Rivera', github: 'https://www.linkedin.com/in/milena-rivera-80801838a/' },
      { name: 'Ignacio Chuquiure', github: 'https://pinion.education/es/blog/author/ignacio/' }
    ],
    image: `${BASE}images/bmv.png`,
    tools: [
      { Icon: SiPython, color: '#3776AB', label: 'Python' },
      { Icon: SiPlotly, color: '#7A76FF', label: 'Plotly' },
      { Icon: SiPytest, color: '#0A9EDC', label: 'Pytest' },
    ],
    tags: {
      en: ['Academics', 'Optimization', 'Investigation'],
      es: ['Académico', 'Optimización', 'Investigación'],
    },
  },
  {
    id: 4,
    title: {
      en: 'Content-based music recommender',
      es: 'Recomendador musical basado en contenido',
    },
    href: 'https://vibe-rhythming.streamlit.app/',
    description: {
      en: 'A music recommendation system where you pick songs you like and dislike, and four models (nearest neighbors, naive Bayes, association rules and logistic regression) generate recommendations you can compare side by side. It combines the dataset’s own attributes, such as BPM, genre and artist, with features I extracted from the lyrics using NLP. You can choose what the recommendations are based on (lyrics, tags, audio or everything), tune each model’s parameters, and discover what defines your taste through measures like Gini, entropy and chi-square. Building it showed me in practice how different classification approaches interpret the same taste profile.',
      es: 'Sistema de recomendación musical en el que eliges canciones que te gustan y que no, y cuatro modelos (vecinos más cercanos, naive Bayes, reglas de asociación y regresión logística) generan recomendaciones que puedes comparar lado a lado. Combina atributos propios del dataset, como BPM, género y artista, con características que extraje de las letras mediante PLN. Puedes elegir en qué basar las recomendaciones (letra, etiquetas, audio o todo), ajustar los parámetros de cada modelo y descubrir qué define tus gustos con medidas como Gini, entropía y chi cuadrada. Construirlo me permitió ver en la práctica cómo distintos enfoques de clasificación interpretan un mismo perfil de gustos.',
    },
    collaborators: [
      { name: 'Nadia Ramos', github: 'https://github.com/Nad2710' },
      { name: 'Karen A. Castrillo', github: 'https://github.com/agn3si' }
    ],

    image: `${BASE}images/viber.png`,
    tools: [
      { Icon: SiPython, color: '#3776AB', label: 'Python' },
      { Icon: SiScikitlearn,   color: '#ff6d00', label: 'ScikitLearn'   },
      { Icon: SiStreamlit,   color: '#E64748', label: 'Streamlit'   },
      { Icon: SiKaggle,      color: '#20BEFF', label: 'Kaggle'      },
    ],
    tags: {
      en: ['Recommender', 'NLP', 'Classification', 'Streamlit'],
      es: ['Recomendación', 'PLN', 'Clasificación', 'Streamlit'],
    },
  },
]