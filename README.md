# ognjenzekovic.com

My personal site: plain HTML and CSS, no framework and no build step.

```
site/
├─ index.html              home page
├─ work/<project>/         one page per project
├─ 404.html                shown for any address that doesn't exist
├─ styles.css              all the styles, with comments
├─ fonts/  img/            self-hosted fonts (with licences) and images
└─ CNAME, robots.txt, sitemap.xml, favicon.svg, og.png, the CV
```

**Preview locally:** links start with `/`, so open the folder through a small server rather than double-clicking a file, for example `npx serve site` and then http://localhost:3000.

**Deploy:** every push to `main` publishes `site/` to GitHub Pages (`.github/workflows/deploy.yml`).

The header, contact block and footer are repeated in each page, so a change there goes into all eight HTML files.
