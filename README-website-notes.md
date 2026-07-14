# Personal site update notes

This folder is a static HTML/CSS version of the personal-site overhaul.

## What changed

- `index.html` is now a broader personal homepage, not just a portfolio/resume page.
- `projects.html` holds the old project list and includes a template for future project pages.
- `photos.html` is a gallery landing page.
- `photography/<gallery>/index.html` pages are thematic galleries.
- `photography/<gallery>/photo-template.html` pages are per-photo detail pages.
- `writing.html`, `links.html`, `now.html`, `uses.html`, `places.html`, `music.html`, and `games.html` are low-pressure personal-site sections.
- `sitemap.html` lists the site and includes an HTML comment explaining how to add more subpages.
- `files/style.css` keeps the retro serif/bracket-link style but adds responsive grids, cards, photo pages, and better spacing.
- `files/nav.js` now supports nested pages by reading `<body data-section="photos">`.

## Photo organization pattern

For a gallery called `street`:

```text
images/photos/street/cover.jpg
images/photos/street/example.jpg
images/photos/street/example-thumb.jpg       optional
photography/street/index.html
photography/street/example.html
```

To add one photo:

1. Put the image in `images/photos/street/`.
2. Copy `photography/street/photo-template.html` to something like `neon-window.html`.
3. Update the `<img>` path and metadata.
4. Add a card to `photography/street/index.html` linking to `neon-window.html`.
5. If this is a new gallery, add it to `photos.html` and `sitemap.html`.

## Content philosophy

Leave stubs where they are useful. Replace placeholders gradually. A page with a clear placeholder guide is better than a fake-polished page you do not believe in.
