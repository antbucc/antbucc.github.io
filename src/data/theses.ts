import type { L } from '../i18n';

export type Topic = { title: L; description: L; skills: L; image?: string };

export const openTopics: Topic[] = [
  {
    title: { en: 'Serious games at CreateLab', it: 'Serious game in CreateLab' },
    description: {
      en: 'Join the CreateLab team and contribute to serious games such as PISCO: new mini-games, adaptive difficulty, data collection for clinicians, or evaluation studies with psychologists.',
      it: 'Entra nel team di CreateLab e contribuisci a serious game come PISCO: nuovi mini-giochi, difficoltà adattiva, raccolta dati per i clinici o studi di valutazione con gli psicologi.',
    },
    skills: { en: 'Unity or web game development; interest in psychology or education.', it: 'Unity o sviluppo di giochi web; interesse per psicologia o educazione.' },
  },
  {
    title: { en: 'Untitled Bee Game: eco-sustainability education', it: 'Untitled Bee Game: educazione alla sostenibilità' },
    description: {
      en: 'Design an educational game in Unity in which players control a bee, to raise awareness about eco-sustainability. Room for generative AI and for expanding narrative and gameplay.',
      it: 'Progettare un gioco educativo in Unity in cui il giocatore controlla un’ape, per sensibilizzare sulla sostenibilità ambientale. Spazio per l’AI generativa e per ampliare narrativa e gameplay.',
    },
    skills: { en: 'Unity, game development basics; AI knowledge preferred.', it: 'Unity, basi di game development; conoscenze di AI gradite.' },
    image: '/img/projects/BeeGame.jpg',
  },
  {
    title: { en: 'Serious game: physics learning in feudal Japan', it: 'Serious game: imparare la fisica nel Giappone feudale' },
    description: {
      en: 'Develop a physics-based game in Unity, set in feudal Japan, combining physics learning paths with historical storytelling: naval battles, cultural rituals and more.',
      it: 'Sviluppare un gioco basato sulla fisica in Unity, ambientato nel Giappone feudale, che unisce percorsi di apprendimento della fisica e narrazione storica: battaglie navali, rituali culturali e altro.',
    },
    skills: { en: 'Unity, physics; interest in history.', it: 'Unity, fisica; interesse per la storia.' },
  },
  {
    title: { en: 'Adaptive learning paths for software modeling', it: 'Percorsi adattivi per la modellazione del software' },
    description: {
      en: 'Use PolyGloT to build personalized learning paths for software modeling, using AI to adapt activities to each learner’s progress and preferences.',
      it: 'Usare PolyGloT per costruire percorsi personalizzati per la modellazione del software, con l’AI che adatta le attività ai progressi e alle preferenze di ogni studente.',
    },
    skills: { en: 'AI, adaptive systems; interest in educational technology.', it: 'AI, sistemi adattivi; interesse per le tecnologie educative.' },
  },
  {
    title: { en: 'Modeling with Jjodel', it: 'Modellazione con Jjodel' },
    description: {
      en: 'Extend the Jjodel metamodeling platform: new viewpoints and notations, model transformations, AI assistance for modelers, or studies with students in MDE courses.',
      it: 'Estendere la piattaforma di metamodellazione Jjodel: nuovi viewpoint e notazioni, trasformazioni di modelli, assistenza AI per chi modella o studi con gli studenti dei corsi di MDE.',
    },
    skills: { en: 'TypeScript/React; interest in modeling languages.', it: 'TypeScript/React; interesse per i linguaggi di modellazione.' },
  },
  {
    title: { en: 'VR and gamification for software engineering education', it: 'VR e gamification per insegnare l’ingegneria del software' },
    description: {
      en: 'Investigate how virtual reality combined with gamification can improve software engineering education; implement and evaluate immersive prototypes.',
      it: 'Studiare come la realtà virtuale combinata con la gamification possa migliorare l’insegnamento dell’ingegneria del software; implementare e valutare prototipi immersivi.',
    },
    skills: { en: 'VR development, gamification principles.', it: 'Sviluppo VR, principi di gamification.' },
  },
  {
    title: { en: 'Prompt engineering cards and flows', it: 'Carte e flussi per il prompt engineering' },
    description: {
      en: 'Design interactive, card-based tools and workflows for prompt engineering, for educational and professional settings.',
      it: 'Progettare strumenti e workflow interattivi a carte per il prompt engineering, in contesti educativi e professionali.',
    },
    skills: { en: 'Generative AI, prompt engineering, UX design.', it: 'AI generativa, prompt engineering, UX design.' },
  },
];

export type Supervised = { title: string; student: string; year: string; institution: string };

export const supervised: { level: L; items: Supervised[] }[] = [
  {
    level: { en: 'PhD', it: 'Dottorato' },
    items: [
      { title: 'The Significance of Gameful Systems Design: A Journey through the Evolution of GamiDOC, from its Conceptualization to Experimental Validation', student: 'Simone Bassanelli', year: '2022/23', institution: 'University of Trento – Cognitive Science' },
      { title: 'Learning Heuristic Functions and Search Policies for Classical Planning', student: 'Paweł Krzysztof Gomoluch', year: '2019/20', institution: 'Imperial College London' },
      { title: 'Dynamic Adaptation of Service-Based Systems: a Design for Adaptation Framework', student: 'Martina De Sanctis', year: '2017/18', institution: 'University of Trento – ICT' },
    ],
  },
  {
    level: { en: "Master's", it: 'Laurea Magistrale' },
    items: [
      { title: 'Fine-Tuned Large Language Models for Gamified Urban Mobility Recommendations', student: 'Riccardo Belliato', year: '2022/23', institution: 'University of Udine' },
      { title: 'Definition of a Drools-based DSL for the design, deployment, and simulation of gameful systems', student: 'Stefano Martella', year: '2021/22', institution: "University of L'Aquila" },
    ],
  },
  {
    level: { en: "Bachelor's", it: 'Laurea Triennale' },
    items: [
      { title: 'PolyGloT: Advancing Education through Gamified Experience in Learning Paths', student: 'Tommaso Guidolin', year: '2023/24', institution: 'University of Trento' },
      { title: 'AI-Powered Education: Developing a Comprehensive Solution for Improved Teaching Experience', student: 'Filippo Adami', year: '2023/24', institution: 'University of Trento' },
      { title: 'PromptDeck: A Low-Code Platform for Modular Prompt Engineering', student: 'Marco Panciera', year: '2023/24', institution: 'University of Trento' },
      { title: 'Specification and Development of an Enabler for Educators: Defining Learning Paths with Open Educational Resources', student: 'Edoardo Fiorentino', year: '2022/23', institution: 'University of Trento' },
      { title: 'Progettazione e Sviluppo di SmartGame: una Web App Gamificata per l’Apprendimento della Matematica nei Bambini della Scuola Primaria', student: 'Stefano Sacchet', year: '2022/23', institution: 'University of Trento' },
      { title: 'Specifica e sviluppo di un Plugin Visual Studio Code e di una WebApp React per l’esecuzione dei percorsi didattici', student: 'Sara Ferrari', year: '2022/23', institution: 'University of Trento' },
      { title: 'GamiDOC: A Web-based Tool to support the Gamification Design', student: 'Carlo Bottaro', year: '2021/22', institution: 'University of Trento' },
    ],
  },
];
