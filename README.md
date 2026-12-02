# Khushi Madan — Portfolio

React + Vite. No CSS framework — everything is in `src/styles.css`.

## Run it
```
npm install
npm run dev        # http://localhost:5173
```

## Where to edit
| What | File |
|---|---|
| Case study text, images, links, order | `src/data/projects.js` |
| Designs gallery | `gallery` array at the bottom of `src/data/projects.js` |
| Resume content | `src/data/resume.js` (+ replace `public/resume.pdf`) |
| Home page copy / sections | `src/pages/Home.jsx` |
| About page | `src/pages/About.jsx` |
| Colors, fonts, spacing | tokens at the top of `src/styles.css` |
| Images | `public/img/` |

Lines marked ✏️ in `projects.js` are worth re-reading in your own voice.

## Deploy to GitHub Pages
```
npm run deploy     # builds and pushes dist/ to the gh-pages branch
```
Then in the repo: Settings → Pages → Source: `gh-pages` branch.
Routing uses HashRouter (`/#/work/privy`), so deep links work on Pages.

## Interactions
- Hero "smear": cursor trail + SVG displacement (`src/components/effects.jsx → useSmear`)
- Stack type: letter columns drain/fill near the cursor (`StackType`)
- Draggable, throwable toolbox (`Playground`)
- ⌘K command palette, custom cursor, magnetic buttons, 3D tilt cards, page curtain
- Case studies: scroll-spy contents, progress bar, expandable research methods, click-to-copy swatches, zoomable lightbox (← → keys)
- Dark mode (remembers your choice)
