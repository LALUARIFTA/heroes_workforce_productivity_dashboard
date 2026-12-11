# Deployment

The template is fully static — no build step is required to run it. The
compiled CSS (`assets/css/styles.css`) is committed, so you can serve the
folder with any static file server.

## Local development

```bash
# 1. Install dependencies (Tailwind CLI only — needed for CSS edits)
npm install

# 2. Serve the site
npm start          # -> http://localhost:3000

# 3. Edit CSS classes, then rebuild (optional, dev)
npm run watch:css
```

You can also just open `index.html` directly in a browser.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages** and set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`.
3. The site is published at
   `https://<your-username>.github.io/heroes_workforce_productivity_dashboard/`.

> The included GitHub Actions workflow (`.github/workflows/ci.yml`) validates
> that the Tailwind CSS compiles on every push and pull request.

## Deploy to any static host

Because the build output is plain HTML/CSS/JS, you can deploy to Netlify,
Vercel, Cloudflare Pages, or any S3/object storage:

- **Build command:** `npm run build:css` (optional)
- **Publish directory:** root
