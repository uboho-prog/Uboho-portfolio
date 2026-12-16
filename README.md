# Uboho Portfolio

A dark, single-view React portfolio for AI-native software engineering, cybersecurity and product management work. The home view is a cinematic hero; every other page is reached through the bottom-centre navigation dock, with GSAP handling the menu and page transitions. Styling is Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Commands

```bash
npm run dev      # start the Vite dev server
npm run build    # type-check and create a production build
npm run lint     # run ESLint
npm run preview  # preview the production build
```

## Structure

- `src/components/`: hero (orbital background, portrait frame, particles), About, Projects, Open Source, Skills, My Services, Contact, navigation dock/modal, page background, page shell, project cards and icon helpers.
- `src/data/`: typed project, contribution, skill, navigation and profile content.
- `src/index.css` + `tailwind.config.js`: design tokens, base styles and utilities.
- `stitch-reference/`: original Stitch export kept as the visual reference.

## Interactions

- Hash routing (`#home`, `#about`, `#projects`, `#open-source`, `#skills`, `#services`, `#contact`) with short GSAP page transitions.
- The bottom navigation pill expands into a compact navigation modal; Escape, the overlay and the close control dismiss it, with focus trapping, focus return and body scroll lock.
- React-state project filters; macOS-window project cards with real screenshots; icon-based skill grid with a staggered entrance.
- All motion respects `prefers-reduced-motion`.

## Notes

- The hero portrait lives at `public/images/hero.png` and is served from `/images/hero.png`. It keeps explicit dimensions and eager loading for a stable first paint.
- Project screenshots live in `public/images/` and are wired through the optional `image`, `imageAlt`, `imageWidth` and `imageHeight` fields on each project.
- Project cards accept optional `date` and `repoUrl` fields; missing fields and links are hidden.
- Only verified project and contribution information is presented. LeafGuard remains an in-development project with no invented live URL or metrics.
