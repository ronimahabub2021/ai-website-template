# Client Website Template — Selling Package

A fast, mobile-friendly business website template with a WhatsApp/email lead
form and a simple admin panel. Built to sell to clients: copy this folder per
client, edit **one config file**, deploy anywhere static hosting works
(GitHub Pages, Netlify, Cloudflare Pages, or the client's own hosting).

> **Demo data warning:** the sample business ("BrightPath Studio"), feedback
> quotes, prices ("Contact for pricing") and contact details are placeholders.
> Replace every one of them with the client's real details before launch.
> Never publish invented reviews, results, or guarantees.

## What's inside

```
ai-website-template/
├── index.html          # the website (hero, services, packages, feedback,
│                       #  process, FAQ, lead form)
├── config.js           # ★ EDIT THIS — all business text/contact/services
├── main.js             # renders config + lead form (WhatsApp/Gmail/mail)
├── style.css           # responsive, mobile-first, fast
├── admin.html          # admin panel (demo login, localStorage editor)
├── assets/             # icon.svg, hero.svg — replace with client logo/photos
├── 404.html  manifest.json  robots.txt  sitemap.xml  _headers
├── LICENSE             # template licence terms (edit before selling)
├── .gitignore  .env.example
└── docs/
    ├── CLIENT-GUIDE.md       # Bangla + English guide for the client
    ├── DEPLOYMENT.md         # GitHub Pages / Netlify / domain / SSL
    ├── HANDOVER-CHECKLIST.md # delivery checklist + password handover
    ├── PRICING-PACKAGES.md   # Basic / Standard / Premium selling packages
    └── SUPPORT-TERMS.md      # support period, revisions, maintenance
```

## Quick start (per client)

1. Copy this folder → rename to the client's project (e.g. `client-name-site/`).
2. Edit `config.js`: business name, WhatsApp number (digits with country
   code), email, services, packages, feedback (real only), FAQ.
3. Replace `assets/icon.svg` / `assets/hero.svg` with the client's logo/photo.
   Compress photos (WebP, max ~1600px wide) to keep loading fast.
4. Update `<title>`/meta in `index.html`, domain in `sitemap.xml`/`robots.txt`.
5. Change the admin demo password in `admin.html` (`DEMO_PASSWORD`).
6. Test: open `index.html`, check mobile width, submit the lead form to
   WhatsApp/Gmail, log in to `admin.html`, edit, preview, export `config.js`, and open a missing URL to confirm `404.html` loads.
7. Deploy — see `docs/DEPLOYMENT.md`. Domain + hosting in the **client's name**.
8. Hand over with `docs/HANDOVER-CHECKLIST.md` and `docs/CLIENT-GUIDE.md`.

## Admin panel — how it really works

- `admin.html` login is a **demo gate** (default password `admin123`), not
  server security. Anyone can read the file. Change the password, but do not
  store secrets in it.
- Edits save to the browser's `localStorage` and override `config.js` **on
  that device only**. To publish for every visitor: Admin → *Download
  config.js* → replace the file in the repo/hosting → redeploy.
- Backup/restore JSON and a local leads list are included. Real leads arrive
  on the client's WhatsApp/email; the admin list is only a same-device record.
- If a client needs true multi-device editing, orders, or payments, that is a
  backend project (database + real auth) — sell it as Premium/custom, do not
  promise it from this static template.

## Lead form

Name, contact, need, timeline, details → opens WhatsApp, Gmail, or the mail
app prefilled. Nothing sends automatically; the visitor presses send. No
server, no form-service account needed.

## Performance / mobile

- No framework, no build step; two small JS files, one CSS file, SVG art.
- Responsive grid, 44px+ touch targets, sticky mobile CTA, no horizontal
  scroll, `prefers-reduced-motion` respected.
- Videos: if you add any, use `preload="none"` + a poster image.

## Security rules

- **Never** commit API keys, passwords, `.env`, or client data. `.gitignore`
  already blocks the common cases — keep it.
- Each client gets their **own private repo** (or a zip). Never mix clients.
- Analytics IDs (GA/Plausible) go in `config.js` `analytics` — empty by
  default, nothing loads until the client provides an ID.

## Selling

Packages, advance/revision rules, and support terms are ready to copy into a
quote: `docs/PRICING-PACKAGES.md` and `docs/SUPPORT-TERMS.md`. Fill in your
own prices there before sending — the template ships with no prices.

---
Created by Md. Roni Mahabub — remove this line for white-label delivery.
