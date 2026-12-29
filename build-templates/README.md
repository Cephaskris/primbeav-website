# Build Templates (`build-templates/`)

Every client sample website lives in its own standalone folder inside `build-templates/` with clean, portable **HTML, CSS, and JavaScript** files:

```
build-templates/
├── _starter/               # Clean starter blueprint
├── <client-slug>/          # e.g. apex-peak-roofing/
│   ├── index.html
│   ├── styles.css
│   └── script.js
└── _exports/               # Ready-to-host .zip packages for clients who purchase
```

Because each folder uses standard relative paths (`./styles.css`, `./script.js`) and has zero build-step dependencies, you can extract any client folder out of this repo and deploy it directly to Cloudflare Pages, Netlify, Vercel, or any client web host.

## Quick Commands

```bash
# 1. Create a new client site folder from _starter
npm run template:new -- joes-roofing

# 2. Bundle index.html + styles.css + script.js into one preview file (_preview.html)
#    Upload _preview.html (or paste it) in /admin/leads/:id -> Paste HTML to host at /p/[slug]
npm run template:bundle -- joes-roofing

# 3. Export a clean standalone .zip when the client buys the site
npm run template:export -- joes-roofing

# List all client template folders
npm run template:list
```
