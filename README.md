# Vinyasvastha Trust – Site 2 (preview)

Bilingual (English / Hindi) website for Vinyasvastha Trust, a registered public charitable trust in New Delhi.

Live preview: https://drajaytripathi.github.io/Vinyasvastha_Site-2/

## Pages
Home, About, Programmes, Gallery, Our Apps, News, Trustees & Governance, Support Us, Contact – each in `en/` and `hi/`.

## How it is built
- Page text: `src/pages/en/*.html` and `src/pages/hi/*.html`
- Shared header and footer: `src/layout.html`; menu and footer words: `src/strings.json`
- Run `python build.py` to regenerate `en/` and `hi/` (plain static HTML, relative links, runs on any web host)
- Styles and script: `assets/style.css`, `assets/site.js`; photos: `assets/photos/`
