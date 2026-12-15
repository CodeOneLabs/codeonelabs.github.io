# MeMe Games — memegames.dev

Korean studio portfolio with Trolley Together, Five Dice, Beat Bound and 크아 키우기, and open-source projects. Official game artwork and screenshots come from Steam apps 5318240, 4199940, 5628150 and Google Play (com.memegames.bnbidler).

Static GitHub Pages site served from `main` at the root. Game source and credentials are not included.

Website: https://memegames.dev/
Privacy: https://memegames.dev/privacy.html (English, default)
Translations: privacy-ko.html, privacy-ja.html, privacy-zh.html, privacy-fr.html
BeatBound privacy: https://memegames.dev/beatbound/privacy.html (English, default), beatbound/privacy-ko.html
크아 키우기: 붐힐마을 privacy: https://memegames.dev/bnbidler/privacy.html (Korean, App Store link), bnbidler/privacy-en.html
Old address: https://codeonelabs.github.io/ redirects here, so links already handed out (App Store, Google Play, Steam) keep working. Keep this repository's name as it is, or the redirect stops.
Contact: contact@memegames.dev (Namecheap email forwarding)
Icon: assets/trolley-icon-128.png (128 x 128 PNG)

## Editing

- Privacy policy: edit the text in tools/build_privacy.py, then run `python3 tools/build_privacy.py` to regenerate all languages. Do not hand-edit privacy*.html.
- BeatBound privacy policy: edit tools/build_beatbound_privacy.py, then run `python3 tools/build_beatbound_privacy.py`. Do not hand-edit beatbound/privacy*.html.
- 크아 키우기: 붐힐마을 privacy policy: edit tools/build_bnbidler_privacy.py, then run `python3 tools/build_bnbidler_privacy.py`. Preserve the Korean URL and #support for App Store Connect.
- Home, studio and game pages: index.html, about.html and trolley.html share studio.css and studio.js. Keep .feature, .tabs buttons and .shots galleries in the same game order. No build step required.
- About page: `about.html` contains the studio introduction, project platforms and public contact information. OneText links to `/OneText`, served by the existing OneText project Pages site.
- Shared privacy styles remain in style.css.
- `404.html`, `robots.txt` and `sitemap.xml` are hand-written; add a line to sitemap.xml for each new page.
- After changing style.css, bump CSS_VERSION in tools/build_privacy.py and the `?v=` in 404.html, then regenerate.

## Domain

- memegames.dev is registered at Namecheap. DNS (Advanced DNS):
  - A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  - AAAA `@` → 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
  - CNAME `www` → codeonelabs.github.io.
- The CNAME file in this repository sets the custom domain for GitHub Pages. .dev only works over HTTPS, so keep "Enforce HTTPS" on.
