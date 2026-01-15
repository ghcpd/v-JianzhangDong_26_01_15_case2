# Local Movie Collection & Watch History Dashboard

A cinematic-themed React UI for personal movie tracking. Log what you watched or plan to watch, edit details, delete entries, and see a warm brown/beige dashboard with muted gold accents that summarizes your viewing habits.

## Features

1. **Add a Movie** — Form captures title, genre, personal rating (0-10), and watch status. Rating input is optional.
2. **Edit Movie Details** — Inline “Edit” action pre-fills the form; saving updates the record in place.
3. **Delete a Movie** — Inline “Delete” removes the record. If it was being edited, the form resets.
4. **View Movie List** — Chronological table (newest first) shows title, genre, rating, status, and added date. Responsive with horizontal scroll on small screens.
5. **Watch Summary Dashboard** — Cards show totals, watched vs want-to-watch counts, and average rating (on watched items). A progress bar visualizes completion percentage.

## Tech Stack
- React 18 + Vite for a minimal, fast dev server.
- Vanilla CSS with a cinematic palette: deep brown background, beige surfaces, muted gold/orange highlights, and Playfair Display + Work Sans typography.

## Getting Started (Windows, one-click)
1. Ensure Node.js 18+ and npm are installed.
2. Double-click `start.bat` (or run it in a terminal). It will:
   - Install dependencies if missing.
   - Launch the dev server on port 5173.
   - Open your default browser to the app.

If you prefer manual commands:
```bash
npm install
npm run dev -- --host --port 5173
```
Then open http://localhost:5173.

## Project Structure
- `index.html` — Vite entry with font imports.
- `src/main.jsx` — React entry point.
- `src/App.jsx` — UI logic for add/edit/delete/list + stats.
- `src/index.css` — Theme tokens, layout, and responsive styling.
- `start.bat` — One-click startup on Windows.

## How Features Are Implemented
- **State management**: Local React state holds movie records; seeded sample data is sorted by `addedAt` descending for the table.
- **Add/Edit**: The form shares handlers. Editing sets an `editingId` and pre-fills fields; submit updates or creates with a generated ID and today’s date.
- **Delete**: Filters the movie list by ID and cancels edit mode if the same record was open.
- **Summary**: Derived stats calculate totals, watched vs want-to-watch counts, average rating (watched only), and completion percentage for the progress bar.
- **UI/UX**: Segmented control for status, pill badges for chronology, status chips for watch states, and a progress indicator for quick visual scan.

## Notes
- Theme and spacing tokens live in `src/index.css` for quick visual tweaks.
- No backend or database is required; the UI runs fully in-browser.
