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
