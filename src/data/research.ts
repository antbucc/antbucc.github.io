import type { L } from '../i18n';

export type Topic = {
  id: string;
  title: L;
  summary: L;
  keywords: string[];
  projects?: string[]; // ids from projects.ts
};

export const current: Topic[] = [
  {
    id: 'genai-education',
    title: { en: 'AI literacy and generative AI in education', it: 'Alfabetizzazione all’AI e AI generativa nella formazione' },
    summary: {
      en: 'As scientific coordinator of AIM-PRO and STEMMING, I work on AI literacy and deep-tech skills across higher education, vocational training and industry. In the earlier Erasmus+ project ENCORE we built the Enabler for Educators (E4E), a low-code platform that helps teachers design lesson plans by combining Open Educational Resources with generative AI. Teachers can explore OER on green, digital and entrepreneurial skills, define learning objectives with the revised Bloom’s taxonomy, and review and edit AI-generated activities. We study how this affects lesson planning time, content reuse and adaptation to learners’ needs.',
      it: 'Come coordinatore scientifico di AIM-PRO e STEMMING lavoro sull’alfabetizzazione all’AI e sulle competenze deep tech tra università, formazione professionale e imprese. Nel precedente progetto Erasmus+ ENCORE abbiamo sviluppato l’Enabler for Educators (E4E), una piattaforma low-code che aiuta i docenti a progettare lezioni combinando Open Educational Resources e AI generativa. I docenti esplorano OER su competenze green, digitali e imprenditoriali, definiscono obiettivi di apprendimento con la tassonomia di Bloom rivista e rivedono le attività generate dall’AI. Studiamo l’effetto su tempi di progettazione, riuso dei contenuti e adattamento ai bisogni degli studenti.',
    },
    keywords: ['OER', 'LLM', 'Learning design', 'Low-code'],
    projects: ['aimpro', 'stemming', 'encore', 'promptdeck'],
  },
  {
    id: 'adaptive-learning',
    title: { en: 'Adaptive and gamified learning paths', it: 'Percorsi di apprendimento adattivi e gamificati' },
    summary: {
      en: 'PolyGloT is a framework for personalized, gamified learning paths. Educators design paths as graphs of activities; the system adapts difficulty and next steps to each learner and integrates modeling environments such as PapyrusWeb and WorkAdventure. The same engine powers clinical paths in the PISCO serious game. We evaluate the effect of points, leaderboards and achievements on motivation and learning in software modeling courses.',
      it: 'PolyGloT è un framework per percorsi di apprendimento personalizzati e gamificati. I docenti progettano i percorsi come grafi di attività; il sistema adatta difficoltà e passi successivi a ciascuno studente e integra ambienti di modellazione come PapyrusWeb e WorkAdventure. Lo stesso motore gestisce i percorsi clinici del serious game PISCO. Valutiamo l’effetto di punti, classifiche e badge su motivazione e apprendimento nei corsi di modellazione del software.',
    },
    keywords: ['Personalization', 'Gamification', 'Modeling education'],
    projects: ['polyglot', 'papygame'],
  },
  {
    id: 'serious-games',
    title: { en: 'Serious games and gameful systems', it: 'Serious game e sistemi gamificati' },
    summary: {
      en: 'We engineer games and gamified systems with a purpose: for learning, health and behaviour change. At CreateLab, students and researchers from computer science, psychology, engineering and the arts build serious games such as PISCO, which assesses and trains social cognition skills. On the engineering side, the Gamification Design Framework and GamificationHub apply model-driven techniques to design, deploy and run gamification campaigns.',
      it: 'Progettiamo giochi e sistemi gamificati con uno scopo: apprendimento, salute e cambiamento dei comportamenti. In CreateLab studenti e ricercatori di informatica, psicologia, ingegneria e arti sviluppano serious game come PISCO, che valuta e allena le abilità di cognizione sociale. Sul piano ingegneristico, il Gamification Design Framework e GamificationHub applicano tecniche model-driven per progettare, distribuire ed eseguire campagne di gamification.',
    },
    keywords: ['Serious games', 'DSL', 'Game design'],
    projects: ['createlab', 'pisco', 'gamificationhub', 'gdf'],
  },
  {
    id: 'mde',
    title: { en: 'Model-driven engineering and modeling tools', it: 'Model-driven engineering e strumenti di modellazione' },
    summary: {
      en: 'We study how to make modeling both powerful and usable. With the SWEN group we develop Jjodel, a cloud-based metamodeling workbench for research and teaching, and we contribute to community work on what modeling tools for teaching should offer. Earlier work includes domain-specific languages built with JetBrains MPS and model-driven migration of monoliths to microservices.',
      it: 'Studiamo come rendere la modellazione potente e allo stesso tempo usabile. Con il gruppo SWEN sviluppiamo Jjodel, un ambiente di metamodellazione cloud per ricerca e didattica, e contribuiamo al lavoro della comunità sui requisiti degli strumenti di modellazione per l’insegnamento. Tra i lavori precedenti: linguaggi domain-specific con JetBrains MPS e migrazione model-driven da monoliti a microservizi.',
    },
    keywords: ['Metamodeling', 'DSL', 'Language workbenches'],
    projects: ['jjodel', 'migration'],
  },
  {
    id: 'digital-twins',
    title: { en: 'Digital twins of socio-technical ecosystems', it: 'Digital twin di ecosistemi socio-tecnici' },
    summary: {
      en: 'We use model-driven engineering to build digital twins that represent not only technical components but also people and social dynamics. Two ingredients are central: motivational strategies such as gamification to sustain participation, and adaptive monitoring and prediction to steer the ecosystem. Case studies include mobility access in rural communities, food waste reduction in cities, and educational digital twins for AI literacy.',
      it: 'Usiamo il model-driven engineering per costruire digital twin che rappresentano non solo componenti tecnologiche ma anche persone e dinamiche sociali. Due elementi sono centrali: strategie motivazionali come la gamification per sostenere la partecipazione, e monitoraggio e predizione adattivi per guidare l’ecosistema. I casi di studio includono l’accesso alla mobilità nelle aree rurali, la riduzione dello spreco alimentare in città e digital twin educativi per l’alfabetizzazione all’AI.',
    },
    keywords: ['Digital twins', 'Co-design', 'Sustainability'],
    projects: ['aimpro'],
  },
  {
    id: 'mobility',
    title: { en: 'Gamified campaigns for sustainable mobility', it: 'Campagne gamificate per la mobilità sostenibile' },
    summary: {
      en: 'In projects such as AIR-BREAK and Play&Go we run gamified campaigns that reward walking, cycling and public transport. We study which game elements (points, badges, leaderboards, community challenges) and which intrinsic and extrinsic motivations lead to lasting changes in travel habits, and we use recommender systems and LLMs to personalize sustainability goals.',
      it: 'In progetti come AIR-BREAK e Play&Go realizziamo campagne gamificate che premiano spostamenti a piedi, in bici e con i mezzi pubblici. Studiamo quali elementi di gioco (punti, badge, classifiche, sfide di comunità) e quali motivazioni intrinseche ed estrinseche producono cambiamenti duraturi nelle abitudini di viaggio, e usiamo sistemi di raccomandazione e LLM per personalizzare gli obiettivi di sostenibilità.',
    },
    keywords: ['Behaviour change', 'Recommender systems', 'Smart cities'],
  },
];

export const past: { title: L; summary: L; projects?: string[] }[] = [
  {
    title: { en: 'Collective adaptation in multi-agent ensembles', it: 'Adattamento collettivo in ensemble multi-agente' },
    summary: {
      en: 'Collective adaptation engines that let ensembles of people and software agents resolve issues together at run time, tested in smart mobility scenarios.',
      it: 'Motori di adattamento collettivo che permettono a ensemble di persone e agenti software di risolvere problemi insieme a run time, sperimentati in scenari di smart mobility.',
    },
    projects: ['democas', 'carpool', 'shuttles'],
  },
  {
    title: { en: 'Smart mobility and journey planning', it: 'Smart mobility e pianificazione dei viaggi' },
    summary: {
      en: 'Self-adaptive multimodal journey planners that combine user preferences, city goals and real-time resource availability.',
      it: 'Pianificatori di viaggio multimodali auto-adattivi che combinano preferenze degli utenti, obiettivi della città e disponibilità delle risorse in tempo reale.',
    },
  },
  {
    title: { en: 'Dynamic adaptation of service-based applications', it: 'Adattamento dinamico di applicazioni a servizi' },
    summary: {
      en: 'Design-for-adaptation approaches in which adaptivity is an intrinsic property of service-based applications, supported by continuous development and deployment.',
      it: 'Approcci di design-for-adaptation in cui l’adattività è una proprietà intrinseca delle applicazioni a servizi, supportata da sviluppo e rilascio continui.',
    },
  },
  {
    title: { en: 'Migration to microservices', it: 'Migrazione a microservizi' },
    summary: {
      en: 'Model-driven migration of monolithic applications to microservices, implemented with JetBrains MPS and targeting the Jolie language.',
      it: 'Migrazione model-driven di applicazioni monolitiche verso i microservizi, implementata con JetBrains MPS e con il linguaggio Jolie come target.',
    },
    projects: ['migration'],
  },
];
