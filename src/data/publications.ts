// Books and a curated selection of journal papers.
// Full list: DBLP / Google Scholar (links in site.ts).
// Metadata taken from Crossref; add new entries at the top.

export type Book = { title: string; subtitle: string; editors: string; year: number; doi: string; cover: string };
export type Paper = { title: string; authors: string; venue: string; year: number; doi: string; tags: string[] };

export const books: Book[] = [
  { title: 'Engineering Educational Games for a Sustainable Society', subtitle: 'Play, Learn and Transform', editors: 'A. Bucchiarone, V. Rossi, V. Wanick', year: 2025, doi: '10.1007/978-3-032-02591-3', cover: '/img/books/EGS-Book.jpg' },
  { title: 'General Aspects of Applying Generative AI in Higher Education', subtitle: 'Opportunities and Challenges', editors: 'M. Lahby, Y. Maleh, A. Bucchiarone, S. E. Schaeffer', year: 2024, doi: '10.1007/978-3-031-65691-0', cover: '/img/books/genAI-Book.jpg' },
  { title: 'Software Engineering for Games in Serious Contexts', subtitle: 'Theories, Methods, Tools, and Experiences', editors: 'K. M. L. Cooper, A. Bucchiarone', year: 2023, doi: '10.1007/978-3-031-33338-5', cover: '/img/books/Games-Book.webp' },
  { title: 'Domain-Specific Languages in Practice', subtitle: 'with JetBrains MPS', editors: 'A. Bucchiarone, A. Cicchetti, F. Ciccozzi, A. Pierantonio', year: 2021, doi: '10.1007/978-3-030-73758-0', cover: '/img/books/DSL-MPS.jpg' },
  { title: 'Microservices', subtitle: 'Science and Engineering', editors: 'A. Bucchiarone, N. Dragoni, S. Dustdar, P. Lago, M. Mazzara, V. Rivera, A. Sadovykh', year: 2020, doi: '10.1007/978-3-030-31646-4', cover: '/img/books/springer-microservices.jpg' },
];

export const papers: Paper[] = [
  { title: 'Synergic modeling of coherent systems', authors: 'A. Bucchiarone, A. Pierantonio, H. Vangheluwe', venue: 'Software and Systems Modeling', year: 2026, doi: '10.1007/s10270-026-01404-7', tags: ['MDE'] },
  { title: 'A Conceptual Architecture for Educational Digital Twins Supporting AI Literacy Across Educational and Professional Settings', authors: 'A. Bucchiarone, R. Belliato, J. Michael, M. Mittermaier', venue: 'KI – Künstliche Intelligenz', year: 2026, doi: '10.1007/s13218-026-00934-y', tags: ['Education', 'Digital twins', 'AI'] },
  { title: 'A Multi-Armed Bandit Framework for Personalized Sustainability Goal Assignment', authors: 'R. Belliato, A. Bucchiarone, G. Valetto, G. Minardi, A. Marconi, K. Roitero', venue: 'ACM Transactions on Recommender Systems', year: 2026, doi: '10.1145/3788864', tags: ['Gamification', 'Mobility', 'AI'] },
  { title: 'How we study what we study: A methodological review of 50 years of educational technology research', authors: 'J. Tondeur, S. Howard, A. Bucchiarone, R. Scherer, J. van Braak', venue: 'Computers & Education', year: 2026, doi: '10.1016/j.compedu.2026.105760', tags: ['Education'] },
  { title: 'Modeling in Jjodel: towards bridging complexity and usability in model-driven engineering', authors: 'A. Bucchiarone, J. Di Rocco, D. Di Vincenzo, A. Pierantonio', venue: 'Software and Systems Modeling', year: 2025, doi: '10.1007/s10270-025-01324-y', tags: ['MDE', 'Tools'] },
  { title: 'What do we need from modeling tools for teaching? A survey of the community of higher-education modeling teachers', authors: 'S. Zschaler, T. Lethbridge, A. Bucchiarone, F. Bonetti, R. Kalantari', venue: 'Software and Systems Modeling', year: 2025, doi: '10.1007/s10270-025-01336-8', tags: ['MDE', 'Education'] },
  { title: 'GamiDOC: The Importance of Designing Gamification in a Proper Way', authors: 'S. Bassanelli, A. Bucchiarone, F. Gini', venue: 'IEEE Transactions on Games', year: 2025, doi: '10.1109/tg.2024.3364061', tags: ['Gamification'] },
  { title: 'PolyGloT: A personalized and gamified eTutoring system for learning modelling and programming skills', authors: 'A. Bucchiarone, T. Martorella, D. Frageri, D. Colombo', venue: 'Science of Computer Programming', year: 2024, doi: '10.1016/j.scico.2023.103003', tags: ['Education', 'Gamification', 'Tools'] },
  { title: 'Requirements for modelling tools for teaching', authors: 'J. Kienzle, S. Zschaler, W. Barnett, T. Sağlam, A. Bucchiarone, S. Abrahão, E. Syriani, D. Kolovos, T. Lethbridge, S. Mustafiz, S. Meacham', venue: 'Software and Systems Modeling', year: 2024, doi: '10.1007/s10270-024-01192-y', tags: ['MDE', 'Education'] },
  { title: 'GaMoVR: Gamification-based UML learning environment in virtual reality', authors: 'E. Yigitbas, M. Schmidt, A. Bucchiarone, S. Gottschalk, G. Engels', venue: 'Science of Computer Programming', year: 2024, doi: '10.1016/j.scico.2023.103029', tags: ['Education', 'Gamification'] },
  { title: 'Gamifying model-based engineering: the PapyGame experience', authors: 'A. Bucchiarone, M. Savary-Leblanc, X. Le Pallec, A. Cicchetti, S. Gérard, S. Bassanelli, F. Gini, A. Marconi', venue: 'Software and Systems Modeling', year: 2023, doi: '10.1007/s10270-023-01091-8', tags: ['MDE', 'Gamification', 'Education'] },
  { title: 'Play&Go Corporate: An End-to-End Solution for Facilitating Urban Cyclability', authors: 'A. Bucchiarone, S. Bassanelli, M. Luca, S. Centellegher, P. Cipriano, L. Giovannini, B. Lepri, A. Marconi', venue: 'IEEE Transactions on Intelligent Transportation Systems', year: 2023, doi: '10.1109/tits.2023.3256133', tags: ['Mobility', 'Gamification'] },
  { title: 'How to Foster Sustainable Behaviors through Multi-Campaigns Rewarding Mechanisms: The AIR-BREAK Experience', authors: 'A. Bucchiarone, S. Bassanelli, A. Marconi', venue: 'Sustainability', year: 2023, doi: '10.3390/su15065198', tags: ['Mobility', 'Gamification'] },
  { title: 'MaGiC: a DSL Framework for Implementing Language Agnostic Microservice-based Web Applications', authors: 'A. Bucchiarone, C. Ciumedean, K. Soysal, N. Dragoni, V. Pech', venue: 'Journal of Object Technology', year: 2023, doi: '10.5381/jot.2023.22.1.a2', tags: ['MDE'] },
  { title: 'Gamification for behavior change: A scientometric review', authors: 'S. Bassanelli, N. Vasta, A. Bucchiarone, A. Marconi', venue: 'Acta Psychologica', year: 2022, doi: '10.1016/j.actpsy.2022.103657', tags: ['Gamification'] },
  { title: 'What Is the Future of Modeling?', authors: 'A. Bucchiarone, F. Ciccozzi, L. Lambers, A. Pierantonio, M. Tichy, M. Tisi, A. Wortmann, V. Zaytsev', venue: 'IEEE Software', year: 2021, doi: '10.1109/ms.2020.3041522', tags: ['MDE'] },
  { title: 'Agent-Based Framework for Self-Organization of Collective and Autonomous Shuttle Fleets', authors: 'A. Bucchiarone, M. De Sanctis, N. Bencomo', venue: 'IEEE Transactions on Intelligent Transportation Systems', year: 2021, doi: '10.1109/tits.2020.3021592', tags: ['Mobility', 'Adaptive systems'] },
  { title: 'Microservices: Migration of a Mission Critical System', authors: 'M. Mazzara, N. Dragoni, A. Bucchiarone, A. Giaretta, S. Larsen, S. Dustdar', venue: 'IEEE Transactions on Services Computing', year: 2021, doi: '10.1109/tsc.2018.2889087', tags: ['Microservices'] },
];
