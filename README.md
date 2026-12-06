# Memories of a Nonya

Exhibition website built with React, Vite and React Router. It is a static site: no backend or database.

## Run it
1. Install Node.js (current LTS version).
2. In this folder: `npm install`
3. `npm run dev`, then open the address it prints.

## Add your artwork
Copy `p1.jpg` to `p5.jpg` and `lanterns.png` into `public/images/`.
File names are case-sensitive on most hosts. Resize large scans to about 1600 px wide so pages load quickly.

## Publish it
`npm run build` creates the `dist/` folder. Upload it to any static host (Netlify, Vercel, GitHub Pages).

## Pages
| Page | Address | File |
|---|---|---|
| Main (cover) | `#/` | `src/pages/Cover.jsx` |
| Exhibition guide | `#/guide` | `src/pages/Guide.jsx` |
| Story: five chapters (`#/story` opens Chapter I) | `#/story/<name>` | `src/pages/Chapter.jsx` |
| Visual Details | `#/details` | `src/pages/Details.jsx` |

Edit chapter text in `src/data/chapters.js`, detail text in `src/data/details.js`, and colours at the top of `src/styles.css`.

