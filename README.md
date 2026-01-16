# Game Collection & Play Tracker

A single-page React + TypeScript UI to manage a personal game library: add titles, edit progress, delete entries safely, browse with filters/search, and view a neon-styled dashboard of play insights.

## Real-World Use Case
Keep a living record of your games across platforms, track what you are playing now, what you already finished, and what is sitting in your backlog. Ratings, progress, and notes feed quick summaries and visual charts so you can prioritize the next session.

## Features
- **Add a Game**: Form captures title, platform, genres, status (Played / Want to Play / Currently Playing), rating, progress, play hours, and notes.
- **Edit Game Details**: Selecting a row populates the form; save updates without losing add-only fields.
- **Delete a Game**: Delete buttons prompt for confirmation to prevent accidental removals.
- **View Game List**: Responsive table with search, status filter, and sort (recent, rating, progress, title). Shows genres, notes, progress bar, rating, and hours.
- **Play Summary Dashboard**: KPI cards plus bar charts for playtime trends (top-hour games) and genre distribution (tag counts scaled to the largest genre).

## Tech Stack
- React 18 + TypeScript
- Vite for fast dev server and build
- Modern dark theme with neon accents; font: Space Grotesk

## Run Locally (Windows, one click)
1. Ensure Node.js 18+ and npm are installed.
2. Double-click `start.bat` or run from PowerShell:
   ```powershell
   ./start.bat
   ```
   - Installs dependencies on first run if `node_modules` is missing.
   - Opens the browser to `http://localhost:5173` and starts the dev server.

## Project Structure
- `src/App.tsx` — main page wiring: state, filters, stats, and layout.
- `src/components/` — reusable UI blocks (`GameForm`, `GameList`, `Dashboard`, `FiltersBar`).
- `src/index.css` — design tokens (colors, fonts, spacing) and global styling.

## Notes on UI Aesthetics
- Palette: charcoal base (`#090c12`) with neon green/cyan/purple accents; subtle glow on key elements.
- Typography: Space Grotesk with bold weights for headings; consistent letter spacing for tags/pills.
- Spacing: 10/16/24px scale, large radii on cards (16–24px) for a modern feel.
- Responsiveness: Grid/table stacks gracefully; certain table columns hide on narrow screens for legibility.

## Optional npm Scripts
- `npm run dev` — start Vite dev server.
- `npm run build` — type-check then build for production.
- `npm run preview` — preview the production build.
- `npm run typecheck` — run TypeScript without emitting files.
