# Chandan Cottage & Alpine Fork

A build-free, responsive hospitality website for Chandan Cottage and its restaurant, Alpine Fork.

## Project structure

```text
.
├── assets/       Supplied logos and compressed page-image assets
├── app.js        Page interactions and menu rendering
├── config.js     Site, brand, SEO, and design-token configuration
├── content.js    Editable menu data and booking copy
├── index.html    Single-page hospitality experience
├── alpine.html   Standalone Alpine Fork restaurant page
├── gallery.html  Editorial photography gallery
├── styles.css    Responsive visual system
├── robots.txt    Crawler access rules
├── sitemap.xml   Public page index for search engines
└── README.md
```

The supplied PDF pages have been rendered into compressed JPEG assets so Cloudflare Pages can serve the original brand material without exceeding its 25 MiB asset limit. Business details that were not supplied remain editable placeholders.

## Run locally

Open `index.html` directly, or serve the folder with any static server:

```bash
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Deploy with Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages** and choose **Create application** > **Pages** > **Connect to Git**.
3. Select this repository and the production branch, usually `main`.
4. Use these build settings:
   - Framework preset: `None`
   - Build command: leave empty
   - Build output directory: `.`
   - Root directory: `/`
5. Choose **Save and Deploy**.

Because this is a build-free static site, Cloudflare serves `index.html` directly from the repository root.

## Publish to GitHub

From this folder:

```bash
git init
git add .
git commit -m "Create Chandan Cottage hospitality site"
gh repo create chandan-cottage --public --source=. --remote=origin --push
```

Use `--private` instead of `--public` if the repository should not be publicly visible. The `gh` command requires `gh auth login` first.
