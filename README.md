# Lead Site Template

This is **infrastructure only** — not a design starting point.

What's already set up so you don't burn tokens re-doing it every time:
- Vite + React 18, Tailwind CSS wired up and confirmed working
- React Router installed and mounted (`BrowserRouter` with the correct
  `basename` for GitHub Pages subpaths — don't touch this)
- GitHub Actions workflow that builds and deploys to GitHub Pages
  automatically on every push to `main` (no manual gh-pages branch, no
  manual Pages toggling beyond the one-time repo setting)
- Correct base-path handling for GitHub Pages project sites, driven by
  `VITE_BASE_PATH`, set automatically by the workflow from the repo name

What is deliberately **not** here, and must be done fresh for every lead:
- Layout, palette, typography, copy, imagery treatment — all of it.
  Follow the frontend-design skill: read the brief, ground the design in
  the actual business, pick a real point of view, don't reach for the
  same layout as the last lead site.
- `src/App.jsx` and `index.html`'s `<head>` are placeholders. Replace
  them; don't leave the placeholder text or default title in production.

## One-time setup (per new lead)

```bash
gh repo create <slug> --template <your-username>/lead-site-template --public --clone
cd <slug>
```

Then design and build the actual site in `src/`, drop real images in
`public/images/`, commit, and push. The Actions workflow handles the rest.

## Enabling Pages (once per new repo)

```bash
gh api -X POST repos/<your-username>/<slug>/pages -f build_type=workflow
```
(A 409 response means it's already enabled — ignore it.)

Live URL after the first successful deploy:
`https://<your-username>.github.io/<slug>/`
