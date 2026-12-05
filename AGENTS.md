# rakeshl4.github.io

Personal tech blog. Next.js 15 (App Router) + Contentlayer2 + Tailwind v4, based on tailwind-nextjs-starter-blog. Static export deployed to GitHub Pages.

## Commands

- Package manager: **yarn only** (yarn 3 via corepack). Never run `npm install`: it creates `package-lock.json`, and CI builds from `yarn.lock`.
- Dev server: `yarn dev`, then open http://localhost:3000
- Static build (same as CI):
  - bash: `EXPORT=1 UNOPTIMIZED=1 yarn build`
  - PowerShell: `$env:EXPORT=1; $env:UNOPTIMIZED=1; yarn build`
- Formatting is handled at commit time by husky + lint-staged (eslint --fix, prettier). No test suite exists.

## Where things live

| What                                               | Path                                                                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Published posts                                    | `data/posts/YYYY/MM/<slug>.mdx` (older posts use `YYYY/MM/DD/`). Contentlayer picks up `posts/**/*.mdx`.             |
| Drafts (working copies, not built)                 | `docs/draft/*.md`                                                                                                    |
| Post images                                        | `public/static/images/<YYYY-MM-DD>/`, referenced as `/static/images/<YYYY-MM-DD>/<file>.png`                         |
| Events page data                                   | `data/eventsData.ts` (date helpers in `lib/eventDates.ts`)                                                           |
| Event images                                       | `public/static/images/events/<event-slug>/thumbnail.jpg`, 480×270 (16:9) JPEG, ~30 KB. Every image needs `alt` text. |
| Site settings (title, author, analytics, comments) | `data/siteMetadata.js`                                                                                               |
| Header nav                                         | `data/headerNavLinks.ts`                                                                                             |
| About page / author                                | `data/authors/default.mdx`                                                                                           |
| Projects page data (currently hidden in nav)       | `data/projectsData.ts`                                                                                               |
| Content schema                                     | `contentlayer.config.ts`                                                                                             |
| Pages / routes                                     | `app/`                                                                                                               |
| Post layouts                                       | `layouts/` (`PostLayout` is the default; also `PostSimple`, `PostBanner`, `ListLayout*`)                             |
| Shared components                                  | `components/`; MDX component map in `components/MDXComponents.tsx`                                                   |
| CI / deploy                                        | `.github/workflows/pages.yml`: builds and deploys on push to `main`                                                  |

Generated, do not hand-edit: `app/tag-data.json`, `.contentlayer/`, `.next/`, `out/`, `public/search.json`, `public/feed.xml`.

## Post frontmatter

Required: `title`, `date`. Optional: `tags`, `draft`, `summary`, `images`, `lastmod`, `layout`, `authors`, `bibliography`, `canonicalUrl`, `sourceRepo`.

- `sourceRepo`: GitHub URL of the post's working code. `PostLayout` shows it as a "Source code" callout under the header, so don't also add a "💡 Source Code" line in the body.

```mdx
---
title: Post title
date: 'YYYY-MM-DD'
tags: ['AI Agent', 'Microsoft Agent Framework']
draft: false
images: ['/static/images/YYYY-MM-DD/cover.png']
summary: One or two sentences shown on the post list and in SEO metadata.
---
```

- Reuse existing tag spellings (see `app/tag-data.json`) instead of inventing near-duplicates.
- The date folder for images matches the post's `date`.
- `draft: true` hides a post from the built site.

## Conventions

- Keep edits minimal and scoped. Don't refactor starter-template code unless asked.
- Work on a branch. Pushing to `main` deploys the live site.
- Repeatable workflows (new post, publish draft) are written up in `.claude/skills/*/SKILL.md`. Any agent can follow them as plain instructions.
