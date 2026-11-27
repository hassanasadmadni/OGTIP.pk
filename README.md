# OGTIP — Oil & Gas Training Institute of Pakistan

Website for the Oil & Gas Training Institute of Pakistan: programme and course
pages, the Petroleum Retail Safety & Training Programme in English and Urdu,
consultancy, facilities, leadership, gallery, blog and an enquiry form that
saves submissions to the project database.

## Built with

- TanStack Start (React 19 + Vite 7)
- TypeScript
- Tailwind CSS v4
- Lovable Cloud (Supabase) for enquiry storage

## Getting started

Requires Node.js 20+ and [Bun](https://bun.sh) (or npm).

```sh
bun install     # or: npm install
bun run dev     # or: npm run dev  ->  http://localhost:8080
```

Other commands:

```sh
bun run build      # production build
bun run preview    # serve the production build
bun run lint       # eslint
bun run test       # vitest
bun run format     # prettier
```

## Environment

`.env` holds the backend connection values (`SUPABASE_URL`,
`SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_PROJECT_ID` and the matching
`VITE_`-prefixed variables). These are publishable values, safe in front-end
code. Database access is controlled by row-level security policies, so the
public site can only insert enquiries — it cannot read them back.

To point the project at a different backend, replace those values in `.env`.

## Where to edit content

| What | File |
| --- | --- |
| Contact details, address, phone, email, social links | `src/config/site.ts` |
| Programme and course catalogue | `src/data/programs.ts` |
| Home-page facts, facilities, leadership, stats, accreditations, testimonials, FAQ, gallery | `src/data/content.ts` |
| Blog posts | `src/data/blog.ts` |
| Colours, fonts, button and card styles | `src/styles.css` |
| Photos | `src/assets/images/` |

All pages are file-based routes under `src/routes/`. Shared navigation, the
language switch (English / Urdu) and the footer live in `src/routes/__root.tsx`.

## Before publishing

Content marked `TODO` or `PLACEHOLDER` in the data files still needs the
owner's approval:

- Sample course titles, durations and outlines in `src/data/programs.ts`
- Statistics (programmes, trained professionals, instructors, partners) in
  `src/data/content.ts`
- Testimonials, and the chairman's message
- Facilities — confirm each one exists as described
- Instagram, TikTok and LinkedIn links are empty placeholders in
  `src/config/site.ts`

## Images

Photos and the logo are real files in `src/assets/images/` and are imported
directly, so the site renders correctly outside Lovable. The
`*.asset.json` files beside them are Lovable's asset pointers and can be
ignored when working locally.
