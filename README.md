# Vignesh Kannaa · Portfolio

Personal portfolio: **https://vignesh-kannaa.github.io/**

Built with React 18, TypeScript and Vite. No UI framework, one CSS file, light/dark theme.

## Visitor stats

Analytics run on [GoatCounter](https://www.goatcounter.com/) (cookie-less, so no consent banner needed).

**View the stats: https://vigneshkannaa.goatcounter.com/**

Besides page views, these events are tracked:

| Event | When |
|---|---|
| `cv-download` | Someone opens the résumé |
| `email-copied` | Someone copies the email address |

## Editing content

All text, jobs, projects and skills live in [`src/data/profile.ts`](src/data/profile.ts).
Images are in `src/assets/media/` (WebP; keep new images under ~1 MB).

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run deploy    # build and publish dist/ to the gh-pages branch
```

The site is built for the root URL (`/`). This needs the GitHub repo to be named
`vignesh-kannaa.github.io`. If it is still named `portfolio`, deploy with
`BASE_PATH=/portfolio/ npm run deploy`.
