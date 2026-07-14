# Quote generator idea, without writing it yet

The static-site version should be dead simple:

1. Make a JSON file, probably `data/quotes.json`:
   ```json
   [
     { "text": "quote here", "source": "person/book/game/etc", "tags": ["engineering", "music"] }
   ]
   ```

2. Add a small `<section id="quote-box">` to `index.html` or `links.html`.

3. Add `files/quotes.js` that:
   - fetches `data/quotes.json`
   - picks a random quote
   - renders text/source
   - optionally has a "new quote" button

4. Keep it progressive-enhancement friendly:
   - if JS fails, show one hardcoded fallback quote
   - don't make the homepage depend on it

5. Nice later upgrades:
   - filter by tag
   - permalink to a quote with `?quote=17`
   - keyboard shortcut: press `q` for a new quote
   - “quotes I actually believe” vs “quotes I merely find interesting”
