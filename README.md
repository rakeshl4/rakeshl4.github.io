# rakeshl4.github.io

## Prerequisites

- Node.js 22+
- Yarn 3 (bundled in `.yarn/releases`). Enable it with:

```bash
corepack enable
```

> Use `yarn` only. Do not run `npm install`, because it creates a `package-lock.json` and the CI build uses `yarn.lock`.

## Install

```bash
yarn install
```

## Run locally

```bash
yarn dev
```

Open http://localhost:3000. Posts live in `data/posts/YYYY/MM/` (drafts in `docs/draft/`), site settings in `data/siteMetadata.js`.

## Build

Static export, same as CI:

```bash
EXPORT=1 UNOPTIMIZED=1 yarn build
npx serve out        # preview the built site
```

PowerShell equivalent:

```powershell
$env:EXPORT=1; $env:UNOPTIMIZED=1; yarn build
```

## Lint

```bash
yarn lint
```
