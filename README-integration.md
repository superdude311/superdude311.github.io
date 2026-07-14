# Integration notes — dense layout version

This version intentionally makes the homepage wider and denser. It is meant to feel like a personal index / brain map, not a minimalist portfolio.

Recommended workflow:

```bash
git checkout -b site-overhaul
# copy these files into your repo
python3 -m http.server 8000
# click through locally
```

A single large replacement commit is fine for this kind of redesign:

```bash
git add .
git commit -m "Overhaul personal website"
```

Before deploying, check:

- `index.html` loads on desktop and mobile.
- The light/dark toggle works and persists.
- The mobile notice appears on narrow screens.
- The resume PDF path still works.
- All intended images exist, or placeholders are still acceptable.
- `sitemap.html` includes any new pages you created.

## Adding more pages

1. Copy an existing simple page or template.
2. Set `<body data-section="...">` so the nav highlights properly.
3. Add it to `sitemap.html`.
4. Add it to `everything.html` if it belongs in the brain index.
5. Add it to the nav only if it is a major top-level room.
