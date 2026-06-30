# Kana Kim / 김가나

Bilingual technical portfolio website for Kana Kim / 김가나, built with Astro, TypeScript, and Tailwind CSS.

The site is configured for GitHub Pages at `https://kka-na.github.io`.

## Routes

- `/` links to `/en`
- `/en` English portfolio
- `/ko` Korean portfolio
- `/en/work` and `/ko/work`
- `/en/publications` and `/ko/publications`

## Commands

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Content

Portfolio content is kept in `src/data`:

- `projects.en.ts`
- `projects.ko.ts`
- `profile.ts`
- `publications.ts`
- `awards.ts`

Selected work links currently use `"#"` placeholders and can be replaced as final materials are available.

## Deployment

GitHub Actions deployment is defined in `.github/workflows/deploy.yml` using Astro's official GitHub Pages action workflow.
