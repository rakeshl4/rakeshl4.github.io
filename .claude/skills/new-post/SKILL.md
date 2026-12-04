---
name: new-post
description: Scaffold a new blog post draft with valid frontmatter. Use when the user wants to start a new post or article.
---

# New post

Create a new draft in `docs/draft/<slug>.md`. Drafts are not built; `/publish-post` turns one into a live post.

## Inputs

Ask only for what is missing: **title** (required), **tags**, and **date** (default: today).

## Steps

1. Derive `<slug>` from the title: lowercase, underscores or hyphens, no special characters. Check `docs/draft/` and `data/posts/` so you don't collide with an existing name.
2. Pick tags. Reuse existing spellings from `app/tag-data.json` where they fit, and only add new tags when nothing matches.
3. Write `docs/draft/<slug>.md`:

```md
---
title: <Title>
date: '<YYYY-MM-DD>'
tags: [<tags>]
draft: true
images: ['/static/images/<YYYY-MM-DD>/cover.png']
summary: <TODO: one or two sentences>
---

## Introduction

<TODO>
```

4. Create `public/static/images/<YYYY-MM-DD>/` only if the user supplies images. Otherwise drop the `images` line.
5. Report the draft path and remind the user to run `/publish-post` when it's ready.
