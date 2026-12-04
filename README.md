# pateldarshil.me

Darshil Patel's personal site: about, projects, writing and contact. Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and MDX.

## Run it

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` to turn on the contact form (Gmail SMTP) and the footer stats (PostHog). The site runs without them.

## Scripts

| Script                      | What it does                                                                |
| --------------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`                  | Dev server                                                                  |
| `pnpm check`                | Typecheck, lint, format check and production build. Run before every merge. |
| `pnpm format`               | Formats every file with Prettier                                            |
| `pnpm build` / `pnpm start` | Production build and server                                                 |

## Where things live

| Folder             | Holds                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `content/writing/` | Posts, one MDX file per slug                                                                  |
| `public/icons/`    | Project marks and logos                                                                       |
| `public/images/`   | Every other image, one folder per kind (profile, wallpapers, screenshots, …)                  |
| `src/app/`         | Routes, Next file conventions and `globals.css` (all tokens and styles)                       |
| `src/components/`  | Page components (PascalCase), `layout/` shells, `blocks/<feature>/` pieces, `ui/` from shadcn |
| `src/data/`        | Facts: site and social links, the page registry, projects                                     |
| `src/lib/`         | Logic: posts, formatting, theme, GitHub and PostHog reads, the contact action, `seo/`         |

`AGENTS.md` has the full rules for structure, tokens, copy and git.

## Writing a post

Add `content/writing/<slug>.mdx`:

```mdx
---
title: 'Post title'
publishedAt: '2026-02-11'
summary: 'One or two sentences for the list, search results and share cards.'
tags: ['git']
draft: true
---
```

Drafts show in `pnpm dev` and stay out of production. Components only this post uses (diagrams, demos) go in their own folder, `src/components/blocks/writing/posts/<slug>/`, registered in `posts/index.ts`. A `## 1. Step name` heading becomes a numbered step, and three or more `##` headings add an "In this post" list.
