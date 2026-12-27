# oyedelemartins · MARS portfolio

Personal site of Martins Oyedele, backend engineer and Computer Science student at the University of Lagos.

- **Stack:** Next.js 16 (App Router), React 19, TypeScript, plain CSS, and two small hand-written WebGL2 scenes (no 3D library)
- **Hero:** `src/lib/mercury.ts` turns the logo's centrelines into a distance field and renders them as liquid metal around the portrait
- **Project ring:** `src/lib/ring.ts` bends the app screens around a cylinder you can drag, swipe or step through
- **Colour:** the site is silver and graphite; each product's colour lives in `src/data/theme.ts`
- **Pages:** `/` home · `/work` and `/work/[slug]` projects · `/writing` and `/writing/[slug]` posts · `/cv`
- **Content:** projects in `src/data/projects.ts`, posts in `src/data/posts.ts`, CV in `src/data/cv.ts`
- **Notes:** each project's algorithm, implementation and navigation notes live in `public/notes/` as PDFs, with page-one covers in `public/covers/`
- **Contact form:** `POST /api/contact` sends email through Resend; set `RESEND_API_KEY` in Vercel

```bash
npm install
npm run dev
```

## Licence

The code is [MIT](LICENSE). My name, photos, logo, CV, writing and notes are not included, so please swap in your own.
