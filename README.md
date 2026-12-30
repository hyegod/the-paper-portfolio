# The Farrelio Paper

Original vintage broadsheet editorial portfolio for **Godlift Farrelio**. Built with React 19, TypeScript, Vite 8, Tailwind CSS 4, React Router, GSAP 3, Lenis smooth scroll, and an on-demand OGL WebGL torn-paper page transition shader.

## Scripts

- `npm run dev` - Start the local Vite development server
- `npm run typecheck` - Run TypeScript checks (`tsc --noEmit`)
- `npm run build` - Build the production bundle into `dist/`
- `npm run preview` - Preview the production build locally

## Routes

- `/` - Front-page broadsheet with asymmetric hero, interactive Split-Ledger showcase, Craft & Method, Contact Sheet reel, Specimen Notes reader, and Dispatch banner
- `/work` - Dual-mode Archive Index (`GRID` and `LEDGER`) with discipline filters
- `/work/:slug` - Case study monograph spread with inline contact sheet plates and slide-over gallery drawer
- `/about` - Studio profile, core disciplines, recognition accordions, and publications list
- `/legal` - Specimen notice, privacy info, and colophon
- `*` - Custom 404 missing sheet page

## Deployment

Configured for Vercel Vite hosting with SPA route rewrites in `vercel.json`.

> Note: Case study names, client labels, testimonials, awards, email, and social URLs in `src/data/portfolio.ts` are specimen placeholders ready to be replaced with verified details before public launch.
