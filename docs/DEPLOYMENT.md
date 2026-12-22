# Deployment Guide

Static site — no build step, no server code. Any static host works.

## Option A: GitHub Pages (free)
1. Create a **private** repo for the client (or public only with client consent).
2. Upload the template files (keep `.gitignore`; never upload `.env`/keys).
3. Repo → Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
4. Site appears at `https://<user>.github.io/<repo>/` after a minute.
5. Custom domain: Settings → Pages → Custom domain; add the DNS records
   GitHub shows at the client's domain registrar; enable **Enforce HTTPS**.

## Option B: Netlify / Cloudflare Pages (free tier)
1. Drag-and-drop the folder, or connect the client's Git repo.
2. Build command: *(none)* · Publish directory: `.` (root).
3. Add the custom domain in the dashboard; SSL is automatic/free.
4. `_headers` in this template is honoured by Netlify/Cloudflare
   (GitHub Pages ignores it and sets its own cache headers).

## Domain & hosting rules
- Register the domain in the **client's name/email**; hand over logins.
- After the domain is live: update `sitemap.xml`, `robots.txt`, and the
  `og:` meta URLs in `index.html`; submit the sitemap in Google Search Console.
- Top Google ranking can never be guaranteed — say so honestly.

## Pre-launch checklist
- [ ] `config.js` fully replaced (name, WhatsApp, email, services, packages)
- [ ] Demo notice removed; sample feedback replaced with real or deleted
- [ ] Logo/photos replaced and compressed (WebP where possible)
- [ ] Admin password changed from `admin123`
- [ ] Lead form tested to WhatsApp + Gmail on a real phone
- [ ] Mobile check: hero, packages, form, sticky buttons, no overlap
- [ ] Title/meta/schema show the client's business, not the demo
- [ ] No keys/passwords/client data anywhere in the repo
