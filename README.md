# Wushu Association of Angul — Website

A static, single-page site (plain HTML/CSS/JS, no build step, Tailwind via CDN). Built to be edited without touching layout code — see below.

## Running locally

Just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```bash
npx serve .
```

## Adding content

All editable content lives in **`js/data.js`**. Edit the arrays there and refresh — no HTML changes needed.

### Logo
Drop your logo file at `assets/logo/logo.png`. If the file isn't there yet, the header automatically falls back to a "WAA" placeholder badge.

### Gallery photos
Put image files in `assets/gallery/`, then in `js/data.js` set the `src` for each gallery entry, e.g.:

```js
{ src: "assets/gallery/training-1.jpg", alt: "Training session" },
```

Entries with `src: null` render as an "Photo coming soon" placeholder tile automatically.

### Announcements
Edit `announcements.upcoming` and `announcements.past` in `js/data.js`. Each entry needs `date` (ISO format `YYYY-MM-DD`), `title`, and `description`.

### Medals
Edit `medals.state`, `medals.national`, and `medals.international` in `js/data.js`. Each entry needs `athlete`, `event`, `year`, and `medal` (`"gold" | "silver" | "bronze"`). Medal counts per level are calculated automatically.

### People
Edit `people.leadership` (President, Secretary, Head Coach) and `people.athletes` in `js/data.js`. Add a `photo` path (e.g. `assets/people/name.jpg`) or leave `photo: null` to show initials instead.

### Contact details
Edit `contact` in `js/data.js` for address, phone, email, and social links.

## Deployment

This is a static site — `netlify.toml` is already set up for a zero-config deploy. From the project root:

```bash
netlify deploy --prod
```

(or drag-and-drop the folder into the Netlify dashboard).
