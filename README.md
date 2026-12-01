# peakeverydayfitness-site

Website for Peak Everyday Fitness, built with [Astro](https://astro.build) and deployed to GitHub Pages.

```sh
npm install
npm run dev      # local preview
npm run check    # type check
npm run build    # output in dist/
```

Pushes to `main` build and deploy through GitHub Actions (`.github/workflows/deploy.yml`).
The custom domain is set in the repository's Pages settings; `public/CNAME` mirrors it.
