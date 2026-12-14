# landofkeys.com

The marketing site, blog and privacy policy for **Land of Keys**, a Windows app by Menelabs O.E. that teaches adults to read music and play piano on their own digital piano. The app itself lives in `melenaos/Menelabs.Applications.LandOfKeys`.

VitePress 1.6 + Tailwind CSS 4, deployed to GitHub Pages (`.github/workflows/deploy.yml`, custom domain in `site/public/CNAME`).

```sh
pnpm install
pnpm site:dev      # http://localhost:5173
pnpm site:build    # site/.vitepress/dist
```

- **Shared facts** (site URL, download link, Umami id, contact email, company): `site/.vitepress/site.ts`.
- **Pages:** `site/*.md`, each naming its layout (`home`, `page`, `blog`, `post`) in frontmatter. Layouts are in `site/.vitepress/theme/layouts/`.
- **Blog posts:** `site/blog/<slug>.md` with `layout: post`, `title`, `date`, `author`, `tags`, `excerpt`. They are listed automatically and go into `feed.json`; `draft: true` hides one. Use typographic quotes in excerpts (VitePress doesn't escape `"` in the meta description).
- **Fonts** are the app's own (Fraunces, Inter), served from `site/public/fonts`, so the site loads nothing from outside hosts. Keep it that way, or add the host to the privacy policy.
- **Privacy policy:** `site/privacy.md`. Update it whenever the app, the API or this site starts sending data somewhere new.
