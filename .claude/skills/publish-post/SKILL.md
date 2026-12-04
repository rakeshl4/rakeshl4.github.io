---
name: publish-post
description: Publish a draft from docs/draft into data/posts as a live MDX blog post, with valid frontmatter and image paths. Use when the user wants to publish, release or promote a draft.
---

# Publish post

Turn `docs/draft/<name>.md` into `data/posts/YYYY/MM/<slug>.mdx`.

## Steps

1. **Choose the draft.** Use the one the user names. Otherwise list `docs/draft/*.md` that have no matching file under `data/posts/` and ask which one.
2. **Frontmatter.** Make sure it is valid against `contentlayer.config.ts`:
   - `title` and `date: 'YYYY-MM-DD'` are present. The date defaults to today if the draft has none.
   - `draft: false`
   - `tags` reuse spellings from `app/tag-data.json`.
   - `summary` is present. If it is missing, write one or two sentences from the intro and show them to the user.
   - `images` lists the cover image if one exists.
3. **Images.** Every `![...](...)` and `src=` must point to `/static/images/<date>/...`, and the file must exist under `public/static/images/<date>/`. If any are missing, list them and ask the user. Don't invent images.
4. **MDX safety.** The body is compiled as MDX, so check for:
   - bare `<` or `{` in prose (outside code blocks): escape them or put them in backticks
   - HTML comments `<!-- -->`: change them to `{/* */}`
   - unclosed HTML tags
5. **Write** to `data/posts/<YYYY>/<MM>/<slug>.mdx`. Keep the draft in `docs/draft/` unless the user asks to remove it.
6. **Check.** Run `yarn dev` (or the static build from `CLAUDE.md`), confirm Contentlayer reports no errors for the post, and give the user the URL: `http://localhost:3000/posts/<YYYY>/<MM>/<slug>`.
