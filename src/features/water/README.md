# water

The home page: counts the glasses of water drunk today. « Ajouter un verre » adds one,
« Annuler le dernier » takes one off, never below zero.

- `domain.ts`: the rules (add, undo, today's count from what was kept, the local day).
- `keeper.ts`: keeps the count in `localStorage` when it works, and always in memory, so it
  still counts until the page is closed when the browser refuses (DECISIONS D-004).
- `WaterCount.tsx`: the screen. The count is kept in the browser (`localStorage`, key
  `water-glasses`, with its day): it survives a reload and starts again from zero the next local
  day. Nothing is sent to the server (see DECISIONS D-001).
- `texts.ts`: French and English.
