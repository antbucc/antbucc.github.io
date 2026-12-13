import type { L } from '../i18n';

export const editorial: { journal: string; role: L }[] = [
  { journal: 'IEEE Software', role: { en: 'Associate Editor', it: 'Associate Editor' } },
  { journal: 'IEEE Transactions on Education', role: { en: 'Associate Editor', it: 'Associate Editor' } },
  { journal: 'IEEE Transactions on Games', role: { en: 'Associate Editor', it: 'Associate Editor' } },
  { journal: 'IEEE Transactions on Intelligent Transportation Systems', role: { en: 'Associate Editor', it: 'Associate Editor' } },
  { journal: 'IEEE Technology and Society Magazine', role: { en: 'Associate Editor', it: 'Associate Editor' } },
  { journal: 'Journal of Object Technology (JOT)', role: { en: 'Associate Editor', it: 'Associate Editor' } },
];

export const organizing: { year: number; role: L; event: string; place: L; url: string }[] = [
  {
    year: 2026,
    role: { en: 'General Chair', it: 'General Chair' },
    event: 'GALA 2026 – 15th Games and Learning Alliance Conference',
    place: { en: "L'Aquila, Italy · 17–20 November 2026", it: "L'Aquila · 17–20 novembre 2026" },
    url: 'https://conf.seriousgamessociety.org/',
  },
  {
    year: 2025,
    role: { en: 'Program Chair', it: 'Program Chair' },
    event: 'GALA 2025 – Games and Learning Alliance Conference',
    place: { en: 'Serious Games Society', it: 'Serious Games Society' },
    url: 'https://conf.seriousgamessociety.org/organization',
  },
];

export const memberships: L[] = [
  { en: 'IEEE Senior Member', it: 'IEEE Senior Member' },
  { en: 'Member of the Italian Chapter of the IEEE Intelligent Transportation Systems Society', it: 'Membro del Capitolo Italiano della IEEE Intelligent Transportation Systems Society' },
  { en: 'Co-organizer of the International Workshop on Games and Software Engineering (GAS) at ICSE', it: 'Co-organizzatore dell’International Workshop on Games and Software Engineering (GAS) a ICSE' },
];

export const awards: { year: number; title: string; work: string; image?: string }[] = [
  { year: 2023, title: 'SoSyM First Paper Award', work: 'Gamifying model-based engineering: the PapyGame experience', image: '/img/awards/sosym2023.jpg' },
  { year: 2020, title: 'Best Demo Award, MODELS 2020', work: "Papyrus for gamers, let's play modeling", image: '/img/awards/models2020.jpg' },
  { year: 2016, title: 'Best Demo Award, ICSOC 2016', work: 'DeMOCAS: Domain Objects for Service-based Collective Adaptive Systems' },
  { year: 2012, title: 'Winner, ServicesCup – IEEE World Congress on Services', work: 'ASTRO-CAptEvo: Dynamic Context-aware Adaptation for Service-based Systems' },
  { year: 2012, title: 'Best Paper Award, IEEE ICWS 2012', work: 'Dynamic Adaptation of Fragment-based and Context-aware Business Processes' },
  { year: 2007, title: 'Best Paper Award, ICIW 2007', work: 'Web Service Composition Approaches: From Industrial Standards to Formal Methods' },
];

export const reviewerAwards: L = {
  en: 'Reviewer recognition certificates from Elsevier (IST, JSS, FGCS, SCP, Cities) and Springer (SoSyM).',
  it: 'Certificati di riconoscimento come revisore da Elsevier (IST, JSS, FGCS, SCP, Cities) e Springer (SoSyM).',
};
