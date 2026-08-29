# Nanna Serena

Nanna Serena is an Italian-language wake-window guide for families with children from birth to 36 months. It calculates an indicative sleep window from the child's completed age, latest wake time, and moment of the day, while keeping tiredness cues and safe-sleep guidance central.

## Features

- Month-by-month wake-window profiles from 0 to 36 months
- Morning, midday, and evening adjustments
- Calculated start and end times with five-minute rounding
- Indicative nap counts and total sleep needs
- Tiredness-signal guide and infant safe-sleep reminder
- Responsive, accessible single-page experience

Wake windows are presented as practical estimates rather than clinical thresholds. Total sleep guidance is kept separate and is based on age-group recommendations from the National Sleep Foundation and American Academy of Sleep Medicine. Safe-sleep language follows American Academy of Pediatrics guidance.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Tailwind CSS 4 tooling with a custom CSS design system
- Lucide React icons
- Netlify deployment adapter

## Run Locally

```bash
pnpm install
pnpm dev
```

The local Vite server starts on port 3000. Netlify CLI settings are available in `netlify.toml` for platform-aware local development.

## Project Structure

- `src/components/Calculator.tsx` — age data, time calculations, and page UI
- `src/routes/index.tsx` — home route
- `src/routes/__root.tsx` — metadata and HTML document shell
- `src/styles.css` — design tokens, layouts, responsive behavior, and animation
