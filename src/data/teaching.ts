import type { L } from '../i18n';

// Sources: UnivAQ and UniTN course catalogues (Cineca), CV, previous website.
// Add a new academic year by editing `years`.

export type Course = {
  title: L;
  programme: L;
  years: string;
  details: L; // CFU, language, semester, hours
  role: 'holder' | 'co';
  url?: string;
};

export const roles: Record<Course['role'], L> = {
  holder: { en: 'Course holder', it: 'Titolare' },
  co: { en: 'Co-lecturer', it: 'Docente (co-docenza)' },
};

export const univaq: Course[] = [
  {
    title: { en: 'Engineering Gamified Systems', it: 'Engineering Gamified Systems' },
    programme: {
      en: 'MSc in Computer Science (ASE, AICoNDA and I2CoST curricula)',
      it: 'Laurea Magistrale in Informatica (curricula ASE, AICoNDA e I2CoST)',
    },
    years: '2025/26 – 2026/27',
    details: { en: '6 CFU · English · 1st semester', it: '6 CFU · inglese · I semestre' },
    role: 'holder',
  },
  {
    title: { en: 'Mobile Applications Development', it: 'Applicazioni per Dispositivi Mobili' },
    programme: {
      en: 'BSc in Computer Science; MSc in Computer Science (GSEEM curriculum)',
      it: 'Laurea in Informatica; Laurea Magistrale in Informatica (curriculum GSEEM)',
    },
    years: '2024/25 – 2026/27',
    details: { en: '6 CFU · Italian · 2nd semester', it: '6 CFU · italiano · II semestre' },
    role: 'holder',
  },
  {
    title: { en: 'Fundamentals of Computer Programming', it: 'Introduzione ai Fondamenti della Programmazione' },
    programme: { en: 'BSc in Mathematics', it: 'Laurea in Matematica' },
    years: '2024/25 – 2026/27',
    details: { en: '6 CFU · Italian', it: '6 CFU · italiano' },
    role: 'holder',
  },
];

export const unitn: Course[] = [
  {
    title: { en: 'Software Engineering', it: 'Ingegneria del Software' },
    programme: { en: 'BSc in Computer Science', it: 'Laurea in Informatica' },
    years: '2021/22 – 2023/24',
    details: { en: '12 CFU · lectures and lab', it: '12 CFU · lezioni ed esercitazioni' },
    role: 'co',
  },
  {
    title: { en: 'Software Engineering', it: 'Ingegneria del Software' },
    programme: {
      en: 'BSc in Computer, Communications and Electronic Engineering',
      it: 'Laurea in Ingegneria Informatica, delle Comunicazioni ed Elettronica',
    },
    years: '2021/22 – 2023/24',
    details: { en: '12 CFU · lectures and lab', it: '12 CFU · lezioni ed esercitazioni' },
    role: 'co',
  },
  {
    title: { en: 'Engineering Gamified Systems', it: 'Engineering Gamified Systems' },
    programme: {
      en: 'PhD Programme in Information Engineering and Computer Science',
      it: 'Dottorato in Information Engineering and Computer Science',
    },
    years: '2023',
    details: { en: 'Doctoral course', it: 'Corso di dottorato' },
    role: 'holder',
  },
  {
    title: { en: 'Prompt Engineering for Generative AI', it: 'Prompt Engineering for Generative AI' },
    programme: {
      en: 'Credit seminars, Department of Psychology and Cognitive Science',
      it: 'Seminari di credito, Dipartimento di Psicologia e Scienze Cognitive',
    },
    years: '2023/24',
    details: { en: 'Seminar series', it: 'Ciclo di seminari' },
    role: 'holder',
  },
  {
    title: { en: 'Distributed Systems 2', it: 'Distributed Systems 2' },
    programme: { en: 'MSc in Computer Science', it: 'Laurea Magistrale in Informatica' },
    years: '2018/19 – 2020/21',
    details: { en: '44 hours per year', it: '44 ore per anno' },
    role: 'co',
  },
  {
    title: { en: 'Algorithms and Data Structures', it: 'Algoritmi e Strutture Dati' },
    programme: { en: 'BSc in Mathematics', it: 'Laurea in Matematica' },
    years: '2019/20 – 2020/21',
    details: { en: '69–84 hours per year', it: '69–84 ore per anno' },
    role: 'co',
  },
];
