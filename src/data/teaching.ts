import type { L } from '../i18n';

export type Course = { title: L; program: L; university: L; year: string; credits: string; url?: string };

const univaq: L = { en: "University of L'Aquila", it: "Università degli Studi dell'Aquila" };
const unitn: L = { en: 'University of Trento', it: 'Università di Trento' };

export const currentCourses: Course[] = [
  {
    title: { en: 'Introduction to Programming', it: 'Introduzione ai Fondamenti della Programmazione' },
    program: { en: 'BSc in Mathematics', it: 'Corso di Laurea in Matematica' },
    university: univaq,
    year: '2024/2025',
    credits: '6 CFU',
  },
  {
    title: { en: 'Mobile Application Development', it: 'Applicazioni per Dispositivi Mobili' },
    program: { en: 'BSc in Computer Science', it: 'Corso di Laurea in Informatica' },
    university: univaq,
    year: '2024/2025',
    credits: '6 CFU',
  },
];

/** Past teaching, grouped by course. */
export const pastCourses: { title: L; program: L; university: L; years: string }[] = [
  {
    title: { en: 'Software Engineering', it: 'Ingegneria del Software' },
    program: { en: 'BSc in Computer Science', it: 'Corso di Laurea in Informatica' },
    university: unitn,
    years: '2021/22 – 2022/23',
  },
  {
    title: { en: 'Software Engineering', it: 'Ingegneria del Software' },
    program: { en: 'BSc in Computer, Communications and Electronic Engineering', it: 'Corso di Laurea in Ingegneria Informatica, delle Comunicazioni ed Elettronica' },
    university: unitn,
    years: '2021/22 – 2023/24',
  },
  {
    title: { en: 'Distributed Systems 2', it: 'Distributed Systems 2' },
    program: { en: 'MSc in Computer Science', it: 'Laurea Magistrale in Informatica' },
    university: unitn,
    years: '2018/19 – 2020/21',
  },
  {
    title: { en: 'Algorithms and Data Structures', it: 'Algoritmi e Strutture Dati' },
    program: { en: 'BSc in Mathematics', it: 'Corso di Laurea in Matematica' },
    university: unitn,
    years: '2019/20 – 2020/21',
  },
];
