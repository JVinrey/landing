# Landing · Josué Vinces Reyes

Personal landing page (university project) built with [Astro](https://astro.build).
It ships static HTML with almost no JavaScript.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
```

## Build

```bash
npm run build    # output in dist/
npm run preview  # serve the build locally
```

## Content

All texts (projects, experience, stack, links) live in `src/data/profile.ts`.
To add a project, add an object to `projects`.

## Deploy on Vercel

1. Push the repo to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Vercel detects Astro (build `npm run build`, output `dist`). Deploy.
