import type { L } from '../i18n';

export type Link = { kind: 'website' | 'code' | 'video' | 'docs'; url: string };
export type Project = {
  id: string;
  name: string;
  kind: L;
  description: L;
  image?: string;
  imageFit?: 'contain' | 'cover';
  links: Link[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'aimpro',
    name: 'AIM-PRO',
    kind: { en: 'Erasmus+ Alliance for Innovation · Scientific coordinator', it: 'Erasmus+ Alliance for Innovation · Coordinatore scientifico' },
    description: {
      en: 'AI Literacy for Multidisciplinary Professional Readiness and Outreach: a 36-month project coordinated by the University of L’Aquila with 15 partners from academia, vocational training and industry. It co-develops open AI literacy resources, combining Open Education, generative AI, model-driven engineering and digital twins, with tools for educators and learners.',
      it: 'AI Literacy for Multidisciplinary Professional Readiness and Outreach: un progetto di 36 mesi coordinato dall’Università dell’Aquila con 15 partner tra università, formazione professionale e imprese. Sviluppa risorse aperte per l’alfabetizzazione all’AI, combinando Open Education, AI generativa, model-driven engineering e digital twin, con strumenti per docenti e studenti.',
    },
    image: '/img/projects/aimpro-logo.png',
    imageFit: 'contain',
    links: [{ kind: 'website', url: 'https://aim-pro.eu/' }],
    featured: true,
  },
  {
    id: 'stemming',
    name: 'STEMMING',
    kind: { en: 'EIT Higher Education Initiative · Scientific coordinator', it: 'EIT Higher Education Initiative · Coordinatore scientifico' },
    description: {
      en: 'European universities and industry partners offering free STEM mini-credentials in deep tech: agentic AI, smart green and solar, quantum trust and security, and venture and entrepreneurship, with EIT HEI certification. September 2026 – October 2028.',
      it: 'Università europee e partner industriali offrono mini-credential STEM gratuite sulle deep tech: AI agentica, solare e tecnologie green, sicurezza quantistica e imprenditorialità, con certificazione EIT HEI. Settembre 2026 – ottobre 2028.',
    },
    image: '/img/projects/stemming-logo.svg',
    imageFit: 'contain',
    links: [{ kind: 'website', url: 'https://stemming.eu/' }],
    featured: true,
  },
  {
    id: 'createlab',
    name: 'CreateLab',
    kind: { en: 'Lab · University of L’Aquila', it: 'Laboratorio · Università dell’Aquila' },
    description: {
      en: 'The interdisciplinary game development laboratory of the University of L’Aquila: students and researchers from computer science, engineering, arts, psychology and pedagogy design serious, educational and entertainment games, and gamify tools for clinicians and researchers.',
      it: 'Il laboratorio interdisciplinare di game development dell’Università dell’Aquila: studenti e ricercatori di informatica, ingegneria, arti, psicologia e pedagogia progettano serious game, giochi educativi e di intrattenimento, e gamificano strumenti per clinici e ricercatori.',
    },
    image: '/img/projects/createlab-logo.png',
    imageFit: 'contain',
    links: [{ kind: 'website', url: 'https://createlab-univaq.it/' }],
    featured: true,
  },
  {
    id: 'jjodel',
    name: 'Jjodel',
    kind: { en: 'Open-source platform · SWEN group', it: 'Piattaforma open source · gruppo SWEN' },
    description: {
      en: 'A cloud-based metamodeling workbench for research and education: define a DSL, create, simulate and transform models, and collaborate in real time, all in the browser. Used in MDE courses at the University of L’Aquila and Mälardalen University.',
      it: 'Un ambiente di metamodellazione cloud per ricerca e didattica: si definisce un DSL, si creano, simulano e trasformano modelli e si collabora in tempo reale, tutto nel browser. Usato nei corsi di MDE dell’Università dell’Aquila e della Mälardalen University.',
    },
    image: '/img/projects/jjodel-logo.png',
    imageFit: 'contain',
    links: [
      { kind: 'website', url: 'https://jjodel.io/' },
      { kind: 'code', url: 'https://github.com/jjodel-modeling' },
      { kind: 'docs', url: 'https://docs.jjodel.io' },
    ],
    featured: true,
  },
  {
    id: 'pisco',
    name: 'PISCO',
    kind: { en: 'Serious game · CreateLab', it: 'Serious game · CreateLab' },
    description: {
      en: 'Play-based Insight and Social COgnition: a pixel-art serious game, created with psychologists, that assesses and trains social cognition skills (emotion attribution, theory of mind, faux pas). Clinicians design paths in PolyGloT and follow results on a clinical dashboard.',
      it: 'Play-based Insight and Social COgnition: un serious game in pixel art, sviluppato con psicologi, che valuta e allena le abilità di cognizione sociale (attribuzione di emozioni, teoria della mente, gaffe). I clinici progettano i percorsi in PolyGloT e seguono i risultati su una dashboard clinica.',
    },
    image: '/img/projects/pisco-logo.svg',
    imageFit: 'contain',
    links: [{ kind: 'website', url: 'https://createlab-univaq.it/giochi/pisco' }],
    featured: true,
  },
  {
    id: 'gamificationhub',
    name: 'GamificationHub',
    kind: { en: 'Web platform · CreateLab', it: 'Piattaforma web · CreateLab' },
    description: {
      en: 'A web application to design, configure and run gamification for apps and research studies, building on our model-driven Gamification Design Framework.',
      it: 'Un’applicazione web per progettare, configurare ed eseguire la gamification di app e studi di ricerca, basata sul nostro Gamification Design Framework model-driven.',
    },
    image: '/img/projects/gamhub-logo.png',
    imageFit: 'contain',
    links: [{ kind: 'website', url: 'https://gamification-webapp.createlab-univaq.it/' }],
    featured: true,
  },
  {
    id: 'polyglot',
    name: 'PolyGloT',
    kind: { en: 'Framework', it: 'Framework' },
    description: {
      en: 'A framework for educators to design personalized, gamified learning paths supported by generative AI, with adaptive feedback for each learner.',
      it: 'Un framework con cui i docenti progettano percorsi di apprendimento personalizzati e gamificati, supportati dall’AI generativa, con feedback adattivo per ogni studente.',
    },
    image: '/img/projects/polyglot.png',
    imageFit: 'contain',
    links: [
      { kind: 'code', url: 'https://github.com/polyglot-edu' },
      { kind: 'video', url: 'https://www.youtube.com/@polyglot4661' },
    ],
    featured: true,
  },
  {
    id: 'encore',
    name: 'ENCORE · E4E',
    kind: { en: 'Erasmus+ project (2022–2025) · platform', it: 'Progetto Erasmus+ (2022–2025) · piattaforma' },
    description: {
      en: 'The Enabler for Educators: a platform that helps teachers build lesson plans from Open Educational Resources with the help of generative AI.',
      it: 'L’Enabler for Educators: una piattaforma che aiuta i docenti a costruire lezioni a partire da Open Educational Resources con l’aiuto dell’AI generativa.',
    },
    image: '/img/projects/encore-standard-big.png',
    imageFit: 'contain',
    links: [{ kind: 'website', url: 'https://project-encore.eu/' }],
    featured: true,
  },
  {
    id: 'papygame',
    name: 'PapyGame',
    kind: { en: 'Tool', it: 'Tool' },
    description: {
      en: 'A gamified software modeling environment that turns UML exercises into games for specific learning goals. SoSyM first paper award and MODELS 2020 best demo.',
      it: 'Un ambiente di modellazione software gamificato che trasforma esercizi UML in giochi per obiettivi di apprendimento specifici. Premio SoSyM e best demo a MODELS 2020.',
    },
    image: '/img/projects/papygame.jpg',
    links: [
      { kind: 'website', url: 'https://www.papygame.com/' },
      { kind: 'video', url: 'https://www.youtube.com/watch?v=oVVuwOuoQYY' },
    ],
  },
  {
    id: 'promptdeck',
    name: 'PromptDeck',
    kind: { en: 'No-code platform', it: 'Piattaforma no-code' },
    description: {
      en: 'A no-code platform for modular prompt engineering: users compose cards into AI workflows without writing code, extended through plugins.',
      it: 'Una piattaforma no-code per il prompt engineering modulare: si compongono carte in workflow di AI senza scrivere codice, con estensioni tramite plugin.',
    },
    image: '/img/projects/promptdeck.jpg',
    imageFit: 'contain',
    links: [],
  },
  {
    id: 'gdf',
    name: 'Gamification Design Framework',
    kind: { en: 'Framework', it: 'Framework' },
    description: {
      en: 'A model-driven framework for designing gamified applications, from abstract game elements to running implementations. Applied in education and mobility.',
      it: 'Un framework model-driven per progettare applicazioni gamificate, dagli elementi di gioco astratti fino all’implementazione. Applicato a educazione e mobilità.',
    },
    image: '/img/projects/GDF.jpg',
    links: [
      { kind: 'code', url: 'https://github.com/antbucc/GDF' },
      { kind: 'video', url: 'https://www.youtube.com/watch?v=wxCe6CTeHXk' },
    ],
  },
  {
    id: 'migration',
    name: 'Migration Tool',
    kind: { en: 'Tool', it: 'Tool' },
    description: {
      en: 'Model-driven migration of monolithic applications to microservices, built with JetBrains MPS.',
      it: 'Migrazione model-driven di applicazioni monolitiche verso i microservizi, realizzata con JetBrains MPS.',
    },
    image: '/img/projects/Approach.jpg',
    links: [{ kind: 'code', url: 'https://github.com/antbucc/Migration' }],
  },
  {
    id: 'shuttles',
    name: 'Autonomous Shuttles',
    kind: { en: 'Simulator', it: 'Simulatore' },
    description: {
      en: 'An agent-based framework for the self-organization of collective, autonomous shuttle fleets.',
      it: 'Un framework ad agenti per l’auto-organizzazione di flotte collettive di navette autonome.',
    },
    image: '/img/projects/SimulatorOverview.jpg',
    links: [{ kind: 'code', url: 'https://github.com/Martins83/AutonomousVehicles' }],
  },
  {
    id: 'carpool',
    name: 'CARPooL',
    kind: { en: 'Tool', it: 'Tool' },
    description: {
      en: 'Collective adaptation through concurrent planning for self-adaptive collective systems, demonstrated on smart carpooling.',
      it: 'Adattamento collettivo tramite pianificazione concorrente per sistemi collettivi auto-adattivi, dimostrato sul carpooling.',
    },
    image: '/img/projects/CarPool.jpg',
    links: [
      { kind: 'code', url: 'https://github.com/aig-upf/smart-carpooling-demo' },
      { kind: 'video', url: 'https://www.youtube.com/watch?v=omWu3FpZNsI&t=114' },
    ],
  },
  {
    id: 'democas',
    name: 'DeMOCAS',
    kind: { en: 'Tool', it: 'Tool' },
    description: {
      en: 'Domain objects for service-based collective adaptive systems. Best demo award at ICSOC 2016.',
      it: 'Domain object per sistemi collettivi adattivi basati su servizi. Best demo a ICSOC 2016.',
    },
    image: '/img/projects/DeMOCAS.jpg',
    links: [
      { kind: 'code', url: 'https://github.com/das-fbk/DeMOCAS' },
      { kind: 'video', url: 'https://www.youtube.com/watch?v=H0_LjptwZDg' },
    ],
  },
];

export const byId = (id: string) => projects.find((p) => p.id === id);
