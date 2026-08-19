# Devoo Enterprise — v2

Vanilla HTML / CSS / JavaScript. No build step, no framework. As of **Phase 1**, the
project is also **Cloudflare Workers + Static Assets** compatible, while continuing to
work exactly as before (it can still be opened directly or served by any static host).

## Project structure

```
devoo/
├── public/                 # Static Assets served by the Worker (unchanged frontend)
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
├── src/
│   └── index.js            # Cloudflare Worker (currently only /api/health)
├── docs/
│   └── google-apps-script/ # Google Apps Script backend docs (dev reference only)
├── wrangler.jsonc           # Cloudflare Workers configuration
├── package.json
└── README.md
```

The frontend itself (inside `public/`) is unchanged from the previous version — see the
folder-by-folder breakdown below.

```
public/
  index.html
  css/
    style.css        — original storefront styles
    addons.css       — invoice, uploads, whatsapp, social, mobile, print
  js/
    core/
      helpers.js     — image compression, safe JSON, global img fallback
      settings.js    — persisted store settings (logo, contact, social, tax, prefixes)
      engine.js      — original Devoo engine (CONFIG, DB, EventBus, Products, Orders, Cart, Modal, Admin, …)
    services/
      pdf.js         — html2pdf wrapper (Arabic / RTL)
      whatsapp.js    — floating button + order sharing
      social.js      — configurable social icons (footer / menu)
      google-products.js — Google Apps Script integration (products sync)
    store/
      invoices.js    — auto-invoice on order:created, view / print / PDF / share
    ui/
      mobile-ux.js   — bottom-nav account, safe-area, keyboard handling, --vh var
      order-actions.js — injects 🧾 + 💬 buttons into order modals
    admin/
      uploads.js     — drag-and-drop image upload widget for the product form
      settings-panel.js — store settings modal
      invoices-tab.js — invoices list inside admin
    main.js          — boots all add-on modules
```

## Running locally (Cloudflare Workers dev server)

```bash
npm install
npm run dev
```

This starts a local Worker + Static Assets server (via Wrangler) at:

```
http://localhost:8787
```

Verify the health check:

```
http://localhost:8787/api/health
```

Expected response:

```json
{ "ok": true, "service": "devoo-worker", "phase": 1 }
```

Every other route (`/`, `/css/...`, `/js/...`, `/assets/...`) is served as a static file
from `public/`, and the existing hash-based routing (`#/`, `#products`, `#reviews`, `#about`,
admin, etc.) continues to work client-side exactly as before — the Worker does not
intercept or rewrite any of it.

## Deploying (future step — not run as part of Phase 1)

```bash
npm run deploy
```

This requires Cloudflare account credentials/authentication, which were intentionally
**not** configured or requested as part of this phase.

## Roadmap

This repository is being migrated to Cloudflare in phases:

- **Phase 1 (this phase):** Cloudflare Worker + Static Assets foundation only.
  No database, no auth, no storage migration — `localStorage` and the existing
  Google Apps Script integration keep working unchanged.
- **Phase 2:** Cloudflare D1 (database layer).
- **Phase 3:** Authentication / security hardening (including replacing the
  hardcoded admin password in `js/core/engine.js`).
- **Phase 4:** Cloudflare R2 (image/file storage).

## Google Apps Script integration

Unchanged. See `docs/google-apps-script/README.md` for details on the optional
Google Sheets/Apps Script product-sync layer used by `js/services/google-products.js`.
