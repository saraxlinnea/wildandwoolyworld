# Wild and Wooly World

Portfolio site for Birgitta Bower — needle-felted fiber art of the California coast.

## Local preview

```bash
python3 -m http.server 8888
```

Open [http://localhost:8888](http://localhost:8888).

## Editing the catalog

Update works in `works.js` only. Fields:

| Field | Notes |
|-------|--------|
| `title`, `section` | section: coastside, landscape, forest, birds, neighborhood |
| `dimensions` | inches, e.g. `"26 × 49"` |
| `price` | number, or `null` |
| `status` | `"available"` or `"sold"` |
| `image` / `images` | filenames under `images/` |
| `description` | short story of the piece |
| `location` | optional `{ lat, lng }` for the Places map |

Blog posts live in `blog.js`.

## Site structure

- `index.html` — Home, Work, Places, About, Blog, Shows, Contact
- `journey.html` — Art Journey (north→south scroll)
- `map/Places.dc.html` — Places map (embedded from the main site)
- `geo/` — coast GeoJSON used by Art Journey background

## Deploy

Static site. Connect the GitHub repo to Vercel; no build step required.
