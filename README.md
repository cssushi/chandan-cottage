# Chandan Cottage & Alpine Fork

A build-free, responsive hospitality website for Chandan Cottage and its restaurant, Alpine Fork.

## Project structure

```text
.
├── assets/       Images used by the site and its social previews
├── app.js        Navigation, booking enquiry, and menu interactions
├── config.js     WhatsApp booking number
├── content.js    Restaurant menu and booking messages
├── index.html    Cottage rooms, reviews, and booking
├── alpine.html   Alpine Fork menu
├── gallery.html  Cottage photo gallery
├── styles.css    Shared responsive styles
├── favicon.png   Square site icon
├── robots.txt    Crawler access rules
├── sitemap.xml   Public page index
└── DESIGN_SYSTEM.md
```

## Run locally

Open `index.html` directly or serve the project with Python:

```bash
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Deploy

This is a static site and requires no build command. For Cloudflare Pages, use:

- Framework preset: `None`
- Build command: leave empty
- Build output directory: `.`
- Root directory: `/`

The canonical domain is `https://chandancottage.in`; keep it consistent in `robots.txt`, `sitemap.xml`, canonical links, and structured data if the domain changes.
