# Design system

The site uses shared CSS in `styles.css` across its three static pages. Keep the existing warm, editorial look and reuse the tokens and components below when making changes.

## Brand tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#182421` | Primary text |
| `--forest` | `#173b35` | Cottage brand and dark sections |
| `--cream` | `#f3ede2` | Warm section backgrounds |
| `--ivory` | `#fbf9f4` | Main page background |
| `--beige` | `#eee6d8` | Alpine Fork background |
| `--gold` | `#d8b75d` | Highlights and focus outlines |
| `--rust` | `#b26445` | Hover and accent color |

Headings use Playfair Display; body text and interface elements use DM Sans. Both are loaded from Google Fonts with system fallbacks in the stylesheet.

## Layout

- The content max width is `1240px`; section spacing and page gutters use CSS custom properties.
- The shared header is fixed. Navigation collapses to a menu button at `800px`.
- The home page contains room cards, verified guest reviews, a gallery link, the restaurant link, and the WhatsApp enquiry form.
- `gallery.html` keeps the hero separate from the photo collection. Gallery tiles use CSS columns and intrinsic image height to preserve source proportions; the lightbox displays the full image.
- `alpine.html` renders the menu from `content.js`, with category filtering and search.

## Interactions and accessibility

`app.js` handles the mobile navigation, menu rendering/search, and booking form validation and WhatsApp message. Keep controls keyboard-operable, retain visible focus styles, and preserve descriptive image alt text.

The stylesheet includes a `prefers-reduced-motion` rule. Respect that preference for any new motion effects.

## Local preview

Run `python3 -m http.server 4173` from the repository root and visit <http://127.0.0.1:4173/>.
