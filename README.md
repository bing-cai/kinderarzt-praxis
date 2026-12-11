# Kinderarztpraxis – Website-Vorlage

Website template for a paediatric practice in Berlin. It's plain HTML, CSS and JS with no build step, hosted on GitHub Pages.

## Filling in the real practice

1. Edit **`config.js`**. Every practice detail (name, address, phone, hours, insurance, languages, bio, booking link) lives there. Placeholders are in `[square brackets]`.
2. Edit **`impressum.html`** and **`datenschutz.html`**. These are templates. The practice owner must complete and check them; the Impressum is legally required in Germany.
3. When everything is real:
   - set `draft: false` in `config.js`
   - remove the `<meta name="robots" content="noindex, nofollow">` line from all three HTML files
   - remove the yellow `draft-banner` div from `impressum.html` and `datenschutz.html`

## Notes

- No cookies, no tracking, no Google Fonts or Google Maps embeds, which avoids common GDPR problems in Germany.
- The language menu (DE/EN/TR) remembers the choice in the browser only.
- "Open now / closed" in the header card is calculated from `hours` in Berlin time.
- Preview locally by opening `index.html` in a browser.

## Designs

`designs/` holds three alternative looks (A, B, C). They read the same `config.js`.
