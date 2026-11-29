# HK Craft Labs

The website for **HK Craft Labs**, an independent Android app studio. It presents the studio's launched apps, links to its Google Play developer page, and gives users a way to get support or send feedback.

- Google Play: https://play.google.com/store/apps/dev?id=7395486395771722991
- Apps: [Study Desk](https://play.google.com/store/apps/details?id=com.hkcraftlabs.studydesk), [Posely](https://play.google.com/store/apps/details?id=com.hkcraftlabs.posely)

The look follows the HK Craft Labs logo kit: Obsidian `#0B0B0C`, Crimson `#D3202F` and white, with Libre Baskerville for display type.

## Support and privacy

- App support: hkcraftlabs.support@gmail.com
- Privacy policy: https://hk-craft-labs.vercel.app/privacy (use this URL in Play Console for every app)

## Stack

Plain HTML, CSS and a little JavaScript, with no build step and no framework. Fonts come from Google Fonts (Libre Baskerville and Instrument Sans).

```
index.html   page content
privacy.html privacy policy for HK Craft Labs apps on Google Play (served at /privacy)
styles.css   layout and theme (light and dark)
script.js    theme switch, scroll reveal and the support form
assets/      HK monogram sprite (hk-mark.svg) and app icons/screenshots
favicon.*    site icons from the logo kit
app-ads.txt  AdMob authorised sellers
og.png       social share image (1200×630)
vercel.json  clean URLs (/privacy) and a /privacy-policy redirect
```

## Run locally

```bash
python -m http.server 5173
```

Then open http://localhost:5173.

## Deploy

Deployed on Vercel as a static site. Every push to `main` redeploys automatically.
