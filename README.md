# Johnpaul Nwokocha, portfolio

Next.js site with content managed in Sanity (studio at `/studio`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Settings

`.env.local` (not committed) needs `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
Set `NEXT_PUBLIC_SITE_URL` to the live address so social previews and the sitemap use it.

## Where things live

- Project text, bio, photo and resume PDF: Sanity.
- Which projects are featured, and how each result is known: `src/lib/featured.js`.
- Experience, education and skills: `src/lib/profile.js` (keep in step with the resume PDF).
- Colours and motion styles: `src/app/globals.css`.
