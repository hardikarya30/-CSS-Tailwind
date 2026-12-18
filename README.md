# HA Freelance Tailwind Design System

A small Tailwind CSS design-system showcase with reusable utilities, themed colors,
soft shadows, and example components.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run build
```

Open `src/index.html` in a browser to view the main showcase. The build writes
the generated stylesheets to `src/output.css` and `tailwind-colors.css`. The palette page works without a CDN. The sign-up form and profile are local design-system demos, not a real authentication service.

## Deploy

The GitHub Actions workflow builds the site and publishes it to GitHub Pages when
changes are pushed to `main`. It also builds pull requests to `main` without
deploying them. The deployed site includes the main showcase and
`tailwind-colors.html`.

After the first successful deployment, the site is available at:

https://hardikarya30.github.io/-CSS-Tailwind/
