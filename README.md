# Riya Jaiswal's portfolio

The source of [riyajaiswal.com](https://riyajaiswal.com). A lens over the headline shows the markup behind it,
and on the WasteRoute page a lens over the dashboard shows the code that runs behind each part.

Built with React 19 and Vite, with plain CSS.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, and `npm run lint` checks the code.

## Where things are

| Path | What it holds |
|---|---|
| `src/content.js` | Links, jobs, awards, skills and certificates |
| `src/projects.js` | The text, links and facts for each project |
| `src/sections/Projects.jsx`, `ProjectPage.jsx` | The project cards, and the page each one opens |
| `src/components/Demos.jsx` | The interactive demos on the project pages |
| `src/components/CommandMenu.jsx` | The Ctrl/⌘ K menu |
| `src/theme.js`, `src/index.css` | Dark and light mode, and all styles |
| `src/components/Lens.jsx`, `BehindWasteRoute.jsx` | The lens on the WasteRoute page, and the code it shows |
| `public/resume/Riya_Resume.pdf` | The resume the site links to |
