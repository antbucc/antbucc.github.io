import type { L } from '../i18n';

export const profile = {
  name: 'Antonio Bucchiarone',
  role: { en: 'Associate Professor of Computer Science', it: 'Professore Associato di Informatica' } as L,
  affiliations: [
    {
      name: { en: "University of L'Aquila", it: "Università degli Studi dell'Aquila" } as L,
      unit: { en: 'DISIM · SWEN Software Engineering group', it: 'DISIM · Gruppo di Ingegneria del Software SWEN' } as L,
      url: 'https://www.disim.univaq.it/',
    },
    {
      name: { en: 'Fondazione Bruno Kessler (FBK), Trento', it: 'Fondazione Bruno Kessler (FBK), Trento' } as L,
      unit: { en: 'Visiting Fellow', it: 'Visiting Fellow' } as L,
      url: 'https://www.fbk.eu/',
    },
  ],
  email: 'antonio.bucchiarone@univaq.it',
  address: "DISIM, Via Vetoio, 67100 L'Aquila (AQ), Italy",
  photo: '/img/portrait.jpg',
  links: [
    { label: 'Google Scholar', url: 'https://scholar.google.it/citations?user=4pWyfIQAAAAJ' },
    { label: 'DBLP', url: 'https://dblp.org/pid/78/616.html' },
    { label: 'Scopus', url: 'https://www.scopus.com/authid/detail.uri?authorId=13105059800' },
    { label: 'GitHub', url: 'https://github.com/antbucc' },
    { label: 'X / Twitter', url: 'https://twitter.com/antbucc' },
  ],
};

export const tagline: L = {
  en: 'Model-driven engineering, gameful systems and AI for education and sustainable societies.',
  it: 'Ingegneria guidata dai modelli, sistemi gamificati e AI per l’educazione e società sostenibili.',
};

export const bio: L[] = [
  {
    en: "I am an Associate Professor at the University of L'Aquila, where I am part of the SWEN Software Engineering group, and a Visiting Fellow at Fondazione Bruno Kessler (FBK) in Trento. At CreateLab, the university's interdisciplinary game development laboratory, I lead the technical team.",
    it: "Sono Professore Associato all'Università degli Studi dell'Aquila, dove faccio parte del gruppo di Ingegneria del Software SWEN, e Visiting Fellow presso la Fondazione Bruno Kessler (FBK) di Trento. In CreateLab, il laboratorio interdisciplinare di game development dell'Ateneo, guido il team tecnico.",
  },
  {
    en: 'My research develops models, languages and tools for adaptive (collective) systems, motivational digital systems based on gamification, and educational technologies, all grounded in Model-Driven Engineering. Recent work focuses on generative AI for teachers and learners, digital twins of socio-technical ecosystems, and serious games.',
    it: 'La mia ricerca sviluppa modelli, linguaggi e strumenti per sistemi adattivi (collettivi), sistemi digitali motivazionali basati sulla gamification e tecnologie per l’educazione, con un approccio di Model-Driven Engineering. I lavori più recenti riguardano l’AI generativa per docenti e studenti, i digital twin di ecosistemi socio-tecnici e i serious game.',
  },
  {
    en: 'I am the scientific coordinator of two European projects: AIM-PRO (Erasmus+ Alliance for Innovation on AI literacy) and STEMMING (EIT Higher Education Initiative on deep-tech mini-credentials). Earlier I contributed to many national and European R&D projects, including the Erasmus+ project ENCORE. I am a Senior Member of IEEE and serve as Associate Editor for IEEE Software, IEEE Transactions on Education, IEEE Transactions on Games, IEEE Transactions on Intelligent Transportation Systems, IEEE Technology and Society Magazine and the Journal of Object Technology.',
    it: 'Sono coordinatore scientifico di due progetti europei: AIM-PRO (Erasmus+ Alliance for Innovation sull’alfabetizzazione all’AI) e STEMMING (EIT Higher Education Initiative sulle mini-credential deep tech). In precedenza ho partecipato a numerosi progetti di ricerca nazionali ed europei, tra cui il progetto Erasmus+ ENCORE. Sono Senior Member IEEE e Associate Editor di IEEE Software, IEEE Transactions on Education, IEEE Transactions on Games, IEEE Transactions on Intelligent Transportation Systems, IEEE Technology and Society Magazine e Journal of Object Technology.',
  },
];

export const interests: L[] = [
  { en: 'Model-Driven Engineering', it: 'Model-Driven Engineering' },
  { en: 'Gamification & serious games', it: 'Gamification e serious game' },
  { en: 'Generative AI in education', it: 'AI generativa per l’educazione' },
  { en: 'Digital twins', it: 'Digital twin' },
  { en: 'Adaptive & collective systems', it: 'Sistemi adattivi e collettivi' },
  { en: 'Sustainable mobility', it: 'Mobilità sostenibile' },
];

/** Short news items shown on the home page — newest first. Edit freely. */
export const news: { date: string; text: L; url?: string }[] = [
  {
    date: '2026',
    text: {
      en: 'GALA 2026, the 15th Games and Learning Alliance Conference, took place in L’Aquila (17–20 November). I served as General Chair.',
      it: 'Si è svolta all’Aquila (17–20 novembre) GALA 2026, la 15ª Games and Learning Alliance Conference, di cui sono stato General Chair.',
    },
    url: 'https://conf.seriousgamessociety.org/',
  },
  {
    date: '2026',
    text: {
      en: 'STEMMING, an EIT Higher Education Initiative project on STEM mini-credentials, starts (Sep 2026 – Oct 2028).',
      it: 'Parte STEMMING, progetto EIT Higher Education Initiative sulle mini-credential STEM (set. 2026 – ott. 2028).',
    },
    url: 'https://stemming.eu/',
  },
  {
    date: '2026',
    text: {
      en: 'Kick-off in L’Aquila of AIM-PRO, the Erasmus+ Alliance for Innovation on AI literacy that I coordinate.',
      it: 'Kick-off all’Aquila di AIM-PRO, l’Erasmus+ Alliance for Innovation sull’alfabetizzazione all’AI che coordino.',
    },
    url: 'https://aim-pro.eu/',
  },
  {
    date: '2026',
    text: {
      en: '“Synergic modeling of coherent systems” published in Software and Systems Modeling (SoSyM).',
      it: '“Synergic modeling of coherent systems” pubblicato su Software and Systems Modeling (SoSyM).',
    },
    url: 'https://doi.org/10.1007/s10270-026-01404-7',
  },
  {
    date: '2025',
    text: {
      en: 'New book: Engineering Educational Games for a Sustainable Society (Springer).',
      it: 'Nuovo libro: Engineering Educational Games for a Sustainable Society (Springer).',
    },
    url: 'https://doi.org/10.1007/978-3-032-02591-3',
  },
  {
    date: '2025',
    text: {
      en: 'Jjodel becomes the MDE course tool at the University of L’Aquila and Mälardalen University.',
      it: 'Jjodel diventa lo strumento del corso di MDE all’Università dell’Aquila e alla Mälardalen University.',
    },
    url: 'https://jjodel.io/',
  },
  {
    date: '2025',
    text: {
      en: 'CreateLab releases PISCO, a serious game for social cognition training.',
      it: 'CreateLab pubblica PISCO, un serious game per l’allenamento della cognizione sociale.',
    },
    url: 'https://createlab-univaq.it/giochi/pisco',
  },
];

/** Home page headline: plain text with {{highlighted}} parts. */
export const manifesto: L = {
  en: 'I engineer {{gameful}}, {{AI-powered}} and {{model-driven}} software systems that help people learn, collaborate and live more sustainably.',
  it: 'Progetto sistemi software {{gamificati}}, {{basati sull’AI}} e {{model-driven}} che aiutano le persone ad apprendere, collaborare e vivere in modo più sostenibile.',
};

export const highlight: { label: L; title: L; text: L; url: string } = {
  label: { en: 'Recently', it: 'Di recente' },
  title: { en: 'GALA 2026 · General Chair', it: 'GALA 2026 · General Chair' },
  text: {
    en: 'Games and Learning Alliance Conference, L’Aquila, 17–20 Nov',
    it: 'Games and Learning Alliance Conference, L’Aquila, 17–20 nov.',
  },
  url: 'https://conf.seriousgamessociety.org/',
};

export const pillars: { id: string; icon: string; color: string; title: L; text: L; projects: string[] }[] = [
  {
    id: 'serious-games',
    icon: 'game',
    color: '#c2410c',
    title: { en: 'Serious games & gamification', it: 'Serious game e gamification' },
    text: {
      en: 'Games and gameful systems for learning, health and behaviour change.',
      it: 'Giochi e sistemi gamificati per apprendimento, salute e cambiamento dei comportamenti.',
    },
    projects: ['createlab', 'pisco', 'gamificationhub'],
  },
  {
    id: 'genai-education',
    icon: 'spark',
    color: '#6d28d9',
    title: { en: 'AI for education', it: 'AI per l’educazione' },
    text: {
      en: 'AI literacy, generative AI and personalized learning paths for teachers and learners.',
      it: 'Alfabetizzazione all’AI, AI generativa e percorsi personalizzati per docenti e studenti.',
    },
    projects: ['aimpro', 'stemming', 'polyglot'],
  },
  {
    id: 'mde',
    icon: 'model',
    color: '#1f4e8c',
    title: { en: 'Model-driven engineering', it: 'Model-driven engineering' },
    text: {
      en: 'Languages and tools that make modeling powerful, usable and teachable.',
      it: 'Linguaggi e strumenti che rendono la modellazione potente, usabile e insegnabile.',
    },
    projects: ['jjodel', 'gdf'],
  },
  {
    id: 'digital-twins',
    icon: 'leaf',
    color: '#047857',
    title: { en: 'Digital twins & sustainability', it: 'Digital twin e sostenibilità' },
    text: {
      en: 'Socio-technical digital twins and gamified campaigns for sustainable mobility.',
      it: 'Digital twin socio-tecnici e campagne gamificate per la mobilità sostenibile.',
    },
    projects: [],
  },
];

export const facts: { value: string; label: L }[] = [
  { value: '2', label: { en: 'EU projects as scientific coordinator', it: 'progetti UE come coordinatore scientifico' } },
  { value: '5', label: { en: 'books with Springer', it: 'libri con Springer' } },
  { value: '6', label: { en: 'journals as Associate Editor', it: 'riviste come Associate Editor' } },
  { value: '6', label: { en: 'best paper & demo awards', it: 'premi best paper e best demo' } },
];

/** GALA 2026 feature block on the home page. */
export const gala = {
  image: '/img/gala2026.jpg',
  title: { en: 'GALA 2026 in L’Aquila', it: 'GALA 2026 all’Aquila' } as L,
  role: { en: 'General Chair', it: 'General Chair' } as L,
  text: {
    en: 'In November 2026 the University of L’Aquila hosted the 15th Games and Learning Alliance Conference, organized with the Serious Games Society: four days of research on serious games, game-based learning and gamification, with a PhD day and a game competition.',
    it: 'A novembre 2026 l’Università dell’Aquila ha ospitato la 15ª Games and Learning Alliance Conference, organizzata con la Serious Games Society: quattro giorni di ricerca su serious game, game-based learning e gamification, con un PhD day e una game competition.',
  } as L,
  links: [
    { label: { en: 'Conference website', it: 'Sito della conferenza' } as L, url: 'https://conf.seriousgamessociety.org/' },
    { label: { en: 'Proceedings, as editor (Springer LNCS)', it: 'Atti, come curatore (Springer LNCS)' } as L, url: 'https://doi.org/10.1007/978-3-032-43525-5' },
  ],
};

/** Word cloud: weight 1–5, pillar index (0 games, 1 AI, 2 MDE, 3 twins). */
export const cloud: { w: L; s: number; p: number }[] = [
  { w: { en: 'Gamification', it: 'Gamification' }, s: 5, p: 0 },
  { w: { en: 'Model-Driven Engineering', it: 'Model-Driven Engineering' }, s: 5, p: 2 },
  { w: { en: 'Generative AI', it: 'AI generativa' }, s: 5, p: 1 },
  { w: { en: 'Serious games', it: 'Serious game' }, s: 5, p: 0 },
  { w: { en: 'AI literacy', it: 'Alfabetizzazione all’AI' }, s: 4, p: 1 },
  { w: { en: 'Digital twins', it: 'Digital twin' }, s: 4, p: 3 },
  { w: { en: 'Personalized learning', it: 'Apprendimento personalizzato' }, s: 4, p: 1 },
  { w: { en: 'Educational technology', it: 'Tecnologie educative' }, s: 4, p: 1 },
  { w: { en: 'Domain-specific languages', it: 'Linguaggi domain-specific' }, s: 3, p: 2 },
  { w: { en: 'Behaviour change', it: 'Cambiamento dei comportamenti' }, s: 3, p: 0 },
  { w: { en: 'Sustainable mobility', it: 'Mobilità sostenibile' }, s: 3, p: 3 },
  { w: { en: 'Metamodeling', it: 'Metamodellazione' }, s: 3, p: 2 },
  { w: { en: 'Game design', it: 'Game design' }, s: 3, p: 0 },
  { w: { en: 'Adaptive systems', it: 'Sistemi adattivi' }, s: 3, p: 3 },
  { w: { en: 'Modeling education', it: 'Didattica della modellazione' }, s: 3, p: 2 },
  { w: { en: 'Motivation', it: 'Motivazione' }, s: 3, p: 0 },
  { w: { en: 'Socio-technical systems', it: 'Sistemi socio-tecnici' }, s: 2, p: 3 },
  { w: { en: 'Open Educational Resources', it: 'Open Educational Resources' }, s: 2, p: 1 },
  { w: { en: 'Prompt engineering', it: 'Prompt engineering' }, s: 2, p: 1 },
  { w: { en: 'Low-code', it: 'Low-code' }, s: 2, p: 2 },
  { w: { en: 'Virtual reality', it: 'Realtà virtuale' }, s: 2, p: 0 },
  { w: { en: 'Smart cities', it: 'Smart city' }, s: 2, p: 3 },
  { w: { en: 'Co-design', it: 'Co-design' }, s: 2, p: 3 },
  { w: { en: 'Microservices', it: 'Microservizi' }, s: 2, p: 2 },
  { w: { en: 'Collective adaptation', it: 'Adattamento collettivo' }, s: 2, p: 3 },
  { w: { en: 'Learning analytics', it: 'Learning analytics' }, s: 2, p: 1 },
];
