# The Box Office — Ludovic LI

An interactive 3D portfolio built as a cinema box office. Six tickets sit on the counter — pick one up, spin it, stamp it, and its project opens as a "film" card.

The whole site is static: plain HTML, CSS and JavaScript, with Three.js loaded from a CDN. No framework, no bundler, no `npm install`.

**Live:** <https://portfolio-guichet-cinema.vercel.app/>

![The Box Office preview](guichet-cinema/assets/og-image.png)

## Contents

- [The concept](#the-concept)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Customize the content](#customize-the-content)
- [Assets and placeholders](#assets-and-placeholders)
- [Caching](#caching)
- [Accessibility and fallbacks](#accessibility-and-fallbacks)
- [SEO](#seo)
- [Deployment](#deployment)
- [Contact](#contact)

## The concept

The portfolio is staged like a small cinema: a box office, a ticket counter, a projection room and a lab. Instead of scrolling a list of case studies, you walk up to the till and handle physical tickets.

Each ticket is a project. It has a front, a back, a "showtime", a room number, a role and a set of tools — just like a real cinema ticket.

| # | Project | Domain | Year |
| --- | --- | --- | --- |
| 001 | **TeruBot** | Human-robot interaction, installation (CHI EA 2026 paper) | 2025 |
| 002 | **BreathIN** | Guided breathing, Unity, particles | 2026 |
| 003 | **Kapsul** | Product design, crowdfunding campaign | 2025 – 2026 |
| 004 | **KeyMotion** | Computer vision, gesture-driven virtual piano | 2026 |
| 005 | **Neural Vision** | CNN, MNIST, Tiny SSD, multi-digit detection | 2026 |
| 006 | **WeatherApp** | Python desktop app, OpenWeatherMap API | 2024 |

Three extra experiments live in the **Side Projects** room: *CyberTruck RC*, *Video Signal Manipulation* and *Type Your Number*.

## Features

- **Realtime 3D scene** — a WebGL counter with textured, spinnable tickets, a bell and two awards.
- **Ticket-driven navigation** — scroll or use the arrow keys to browse the rod, pick a ticket up, drag to spin it, then stamp it to open the full case study.
- **Film card overlay** — poster, media (image/video), credits, technical breakdown and step-by-step diagrams, with previous/next navigation and `Escape` to close.
- **Cinema art direction** — 16 mm grain, film bars, timecode, loader sequence and a stamped-ticket aesthetic.
- **Section panels** — About (with skill meters), Contact (ticket + mailto) and Side Projects.
- **Side-project carousels** — one independent strip per card, with drag, swipe, arrows, dots and on-demand videos.
- **Graceful degradation** — readable project list without WebGL, and a `noscript` message.
- **Responsive** — dedicated mobile menu and layout down to small screens.
- **Self-contained** — no build step, no runtime dependencies beyond the Three.js and Google Fonts CDNs.

## Tech stack

| Layer | What is used |
| --- | --- |
| Markup | Hand-written HTML5, semantic sections, ARIA labels |
| Styling | Vanilla CSS (`styles.css`, `side-projects.css`), custom properties, media queries |
| 3D | [Three.js](https://threejs.org/) 0.160.0 (UMD build, jsDelivr CDN) |
| Interaction | Vanilla JavaScript (`app.js`), pointer, wheel and keyboard events |
| Typography | Anton, Archivo, Playfair Display (Google Fonts) |
| Content | Plain JS objects (`PROJECTS` in `app.js`, `SIDE_PROJECTS` in `side-projects-data.js`) |
| Hosting | Vercel, static output |

## Project structure

```
Portfolio/
├─ README.md
├─ .gitignore
└─ guichet-cinema/            # the site itself (deployment root)
   ├─ index.html              # single page: scene, panels, film card
   ├─ styles.css              # main styles
   ├─ side-projects.css       # side-projects room styles
   ├─ app.js                  # 3D scene, interactions, project data
   ├─ side-projects.js        # renders the side-projects grid
   ├─ side-projects-data.js   # side-projects content (edit this)
   ├─ robots.txt
   ├─ sitemap.xml
   ├─ assets/                 # ticket and project media
   │  ├─ og-image.png
   │  ├─ cv/CV-Ludovic-LI.pdf
   │  └─ *.png / *.mp4
   └─ assets_sideprojects/    # photos and videos for The Lab cards
```

## Run it locally

Serve the `guichet-cinema/` folder with any static file server:

```bash
cd guichet-cinema
python -m http.server 8000
```

Then open <http://localhost:8000>.

Alternatives without Python:

```bash
# Node.js
npx serve .
# or
npx http-server -p 8000
```

In VS Code, you can also right-click `index.html` and choose **Open with Live Server**.

> Opening `index.html` directly from disk mostly works (scripts are classic `<script>` tags and Three.js is a UMD build), but a local server is recommended: some browsers restrict local media playback and font loading over `file://`.

## Customize the content

### Edit or add a main project (ticket)

All six tickets are declared in the `PROJECTS` array at the top of `guichet-cinema/app.js`. Each entry follows this shape:

```js
{
  id: "my-project",          // unique id, also used for the room mapping
  num: "007",
  title: "My Project",
  accent: "#e03131",         // ticket accent colour
  domain: "What it is",
  year: "2026",
  role: "What you did",
  seance: "SHOWTIME 9:00 PM",
  tools: ["Python", "Three.js"],
  front: { src: "assets/my-project-1.png", cap: "FRONT CAPTION" },
  back:  { src: "assets/my-project-2.mp4", cap: "BACK CAPTION" },
  tagline: "One line that sells it.",
  blurb: "Short intro shown on the film card.",
  headline: "'A quote-style headline'",
  sections: [
    { h: "SECTION TITLE", p: "A paragraph." },
    { h: "ANOTHER SECTION", list: ["Point one", "Point two"] },
  ],
  link: "https://github.com/Lvdoo",
}
```

The room mapping lives in the `ROOMS` object just below the array — add your project id there too.

### Add a side project

Edit `guichet-cinema/side-projects-data.js` and append an object to `SIDE_PROJECTS`:

```js
{
  id: "my-side-project",
  name: "My Side Project",
  description: "What it does, in one or two sentences.",
  tech: ["JavaScript", "Canvas"],
  github: "https://github.com/Lvdoo/my-side-project", // optional, null if none
  demo: null,                                        // or a URL
  media: [
    { type: "image", src: "assets_sideprojects/photo.jpg", alt: "Photo of the prototype" },
    { type: "video", src: "assets_sideprojects/demo.mp4", poster: "assets_sideprojects/photo.jpg", alt: "Demo" },
  ],
}
```

The grid is rendered automatically; no HTML changes needed. Each card gets its own carousel: drag with the mouse, swipe on touch, use the arrows, dots, counter or the left/right arrow keys while the strip is focused. Videos show their poster and a play button; the file is only loaded on click, native controls handle play/pause/volume, and starting one video pauses any other.

`image: "assets/my-side.png"` is still accepted as a shortcut for a single image. With neither `media` nor `image`, the card shows a numbered placeholder instead of a visual.

## Assets and placeholders

Media is loaded by path from the `PROJECTS` entries. If a file is missing, the site does not break: it draws a **"PLACE RESERVED"** placeholder on the ticket and in the film card, and tells you which file to drop into `assets/`.

This means you can write the content first and add the images or videos later — just keep the file names matching.

Videos are used directly as ticket textures and in the film card, so keep them short and reasonably compressed (a few MB each) to stay comfortable on mobile connections.

## Caching

`index.html` loads the CSS and JS with a version query string:

```html
<link rel="stylesheet" href="styles.css?v=123" />
<script src="app.js?v=123"></script>
```

After changing `styles.css` or `app.js`, bump the version number (the same number for both files) so returning visitors get the new version. Side-project files use their own version parameters (`?v=4` for the data, `?v=3` for the styles, `?v=4` for the script), bump them after an edit too.

A hard reload (**Ctrl + F5**, or **Cmd + Shift + R**) also works while developing.

## Accessibility and fallbacks

- Semantic landmarks (`header`, `main`, `section`, `footer`), skip-friendly headings and ARIA labelling on the canvas, dialog and controls.
- Full keyboard support: arrow keys browse tickets, arrow keys navigate the film card, `Escape` closes it.
- The bell is a real button, so the box office can be opened without a mouse.
- If WebGL is unavailable, a readable list of the six projects is displayed instead of the 3D scene.
- Reduced-motion preferences are honoured in the CSS.
- Without JavaScript, a `noscript` message is shown and the content remains readable in the markup.

## SEO

- Canonical URL, Open Graph and Twitter card metadata (preview image: `assets/og-image.png`).
- `robots.txt` allows everything and points to `sitemap.xml`.
- If you change the domain, update the URLs in `index.html`, `robots.txt` and `sitemap.xml`.

## Deployment

The site is hosted on **Vercel** at <https://portfolio-guichet-cinema.vercel.app/>.

There is nothing to build:

1. Import the repository into Vercel.
2. Set the **Root Directory** to `guichet-cinema`.
3. Leave the framework preset as **Other** and the build command empty.

Any other static host (GitHub Pages, Netlify, Cloudflare Pages, an S3 bucket…) works the same way: publish the contents of `guichet-cinema/`.

## Contact

- Portfolio: <https://portfolio-guichet-cinema.vercel.app/>
- GitHub: [@Lvdoo](https://github.com/Lvdoo)
- Email: [ludovicli27@outlook.fr](mailto:ludovicli27@outlook.fr)
- CV: [CV-Ludovic-LI.pdf](guichet-cinema/assets/cv/CV-Ludovic-LI.pdf)

Open to internships and projects — France or remote.
