# Nanna Serena

## Architecture

Nanna Serena is a single-page React application built with TanStack Start and deployed on Netlify. It does not use server functions or persistent storage: all calculator state is temporary and stays in the current browser session.

## Key Directories

- `src/routes/` contains the TanStack Router file-based routes and document shell.
- `src/components/Calculator.tsx` contains the wake-window data model, calculator logic, and complete page UI.
- `src/styles.css` contains the visual system, responsive layouts, animations, and accessibility motion fallback.
- `public/` contains static browser assets.

## Coding Conventions

- Use TypeScript with strict typing and React function components.
- Keep age guidance centralized in `WAKE_WINDOWS`; index position must equal age in completed months from 0 through 36.
- Treat wake windows as indicative ranges, never medical thresholds or guaranteed schedules.
- Keep total-sleep guidance distinct from wake-window estimates.
- Use semantic HTML, visible focus states, descriptive labels, and reduced-motion support.
- Preserve the warm editorial design system through the CSS variables defined in `src/styles.css`.

## Non-obvious Decisions

- Morning and evening calculations apply a small adjustment to the monthly base range because tolerance commonly changes across the day.
- Values round to five-minute increments to avoid false precision.
- The interface explicitly prioritizes tiredness cues and pediatric advice over the calculated time.
- No personal child data is stored or transmitted.

## Local Development

Use `pnpm dev` for local development and `pnpm build` for a production build. Netlify deployment settings live in `netlify.toml`.
