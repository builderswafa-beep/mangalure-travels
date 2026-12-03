# MangaloreTravells — Complete Production Deployment Checklist & Hosting Guide

**Document ID:** `MT-QA-014`  
**Generated On:** 2026-11-27  
**Target Environment:** Production CDN / Static Web Host  
**Supported Platforms:** Vercel, Netlify, Cloudflare Pages, AWS S3 + CloudFront, Nginx / Docker  
**Status:** READY FOR PRODUCTION RELEASE

---

## 1. Pre-Flight Verification Checklist

Before pushing code to production repository:
- [x] Production build passes cleanly via `npm run build` with zero errors.
- [x] Catch-all wildcard route (`*`) in `App.jsx` handles 404s without blank screens.
- [x] All relative assets use root-relative paths (`/assets/...`) or resolved Vite imports.
- [x] Canonical URL configured to `https://mangaloretravells.com`.
- [x] `public/robots.txt` disallows `/admin/` and specifies sitemap URL.
- [x] `public/sitemap.xml` includes all canonical application routes.
- [x] Favicon and brand touch icons linked in `index.html`.
- [x] Open Graph social preview images exist and resolve to valid absolute URLs.
- [x] WhatsApp numbers and direct telephone links use international dialing codes (`+918242497890`).

---

## 2. Platform-Specific Deployment Instructions

### 2.1 Option A: Vercel (Recommended for Best Global Latency)
1. **Push Repository:** Push workspace to GitHub / GitLab / Bitbucket.
2. **Import Project:** Select repository in Vercel Dashboard.
3. **Build Settings:**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **SPA Rewrite Configuration (`vercel.json`):**
   Add `vercel.json` in root:
   ```json
   {
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```
   *Why this is critical:* In a single-page application (SPA), direct requests to sub-routes (such as `/destinations/udupi` or `/explore-mangalore`) must be served by `index.html` so React Router can process the URL path.

---

### 2.2 Option B: Netlify
1. **Connect Repository** via Netlify UI.
2. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **SPA Redirect Rules (`public/_redirects`):**
   Create file `public/_redirects`:
   ```
   /*    /index.html   200
   ```
   This is automatically copied into `dist/_redirects` during `npm run build`.

---

### 2.3 Option C: Cloudflare Pages
1. Select Cloudflare Pages in the Cloudflare Dashboard.
2. Link git repository.
3. Framework preset: `Vite`. Build command: `npm run build`. Build output: `dist`.
4. Cloudflare Pages automatically handles SPA routing fallback when `dist/index.html` is present.

---

### 2.4 Option D: Traditional Nginx Server / Docker Container
When serving via Nginx on a Linux VPS (Ubuntu / Debian):
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name mangaloretravells.com www.mangaloretravells.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name mangaloretravells.com www.mangaloretravells.com;

    ssl_certificate /etc/letsencrypt/live/mangaloretravells.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/mangaloretravells.com/privkey.pem;

    root /var/www/mangaloretravells/dist;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    # Aggressive Cache for Fingerprinted Assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, no-transform, immutable";
    }

    # SPA Fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 3. Custom Domain & DNS Setup

| Record Type | Host / Name | Target Value | TTL |
| :--- | :--- | :--- | :---: |
| **A Record** | `@` (Root) | Hosting platform apex IP (e.g. `76.76.21.21` for Vercel) | 3600 |
| **CNAME** | `www` | `cname.vercel-dns.com` (or equivalent) | 3600 |
| **TXT** | `@` | Google Search Console verification token | 3600 |

---

## 4. Post-Deployment Sanity Testing

Immediately after live deployment:
1. Load `https://mangaloretravells.com/` and confirm SSL padlock displays valid TLS certificate.
2. Direct-load `/destinations/udupi` directly into browser address bar (confirms SPA redirect rule works; does not return 404).
3. Direct-load `/explore-mangalore/food/mangalore-buns` directly into browser address bar.
4. Submit a test inquiry on `/contact` and verify reference code is returned.
5. Log into `/admin` and confirm the lead appears in "Enquiries & Leads" tab.
6. Verify `/robots.txt` and `/sitemap.xml` return valid MIME types (`text/plain` and `application/xml`).
