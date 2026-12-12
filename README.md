# antoniobucchiarone-site

Sito personale bilingue (EN / IT) costruito con [Astro](https://astro.build) e pubblicato su GitHub Pages.

## Aggiornare i contenuti

Tutti i testi sono in `src/data/`. Ogni testo bilingue ha la forma `{ en: '...', it: '...' }`.

| File | Contenuto |
|---|---|
| `site.ts` | profilo, bio, link, interessi, **news** in home |
| `research.ts` | temi di ricerca attuali e passati |
| `projects.ts` | progetti e tool (`featured: true` = in evidenza in home) |
| `publications.ts` | libri e articoli selezionati |
| `teaching.ts` | corsi attuali e passati |
| `theses.ts` | argomenti di tesi e tesi seguite |
| `service.ts` | comitati editoriali, premi |

Le immagini sono in `public/img/`.

## Comandi

```sh
npm install
npm run dev       # anteprima locale su http://localhost:4321
npm run build     # genera dist/
```

## Pubblicazione

1. Crea su GitHub il repository `antbucc.github.io` e fai push sul branch `main`.
2. In *Settings → Pages* scegli **Source: GitHub Actions**.
3. Ogni push su `main` ripubblica il sito (`.github/workflows/deploy.yml`).

Dominio personalizzato: aggiungi `public/CNAME` con il dominio e aggiorna `site` in `astro.config.mjs`.
