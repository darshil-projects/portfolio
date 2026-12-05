<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project: Darshil Patel's portfolio

A personal site covering me, projects, research, writing, social links, contact (Cal.com booking), resources and favorites. The baseline is pure minimalism, with UI and copy held above Linear.

## Ground rules

- **Tokens only.** Every color, font, size, radius and shadow comes from the tokens in `src/app/globals.css`. Pages never use raw values. The shadcn names (`--primary`, `--card`, …) are a bridge onto our tokens; build new UI on our token names.
- **shadcn is `base-luma`** (Base UI primitives, not Radix). Check `components.json` before adding components.
- **Copy has three sources:** the old portfolio (`../../Development LAB/portfolio-0.1.0`), the writing skills, and Darshil's own tone. Treat the old site as raw material, not something to copy over. Improve the design and the wording every time you take something from it. Lists of three or more take the serial comma ("design, AI, and building software").
- **Never invent facts.** No made-up metrics, testimonials, dates or project details. Ask when something is missing.

## Folder structure (strict)

One rule decides where a file goes: **`data/` holds facts, `lib/` holds logic, `components/` holds UI, `app/` holds routes.** Put every new file where this section says; ask before inventing a new top-level folder.

```
content/writing/                  MDX posts, one per slug (lowercase-words-with-dashes)
public/
  icons/                          project marks and logos, black on transparent (served as /icons/<name>)
  images/<kind>/                  profile, wallpapers, screenshots, illustrations, placeholders
src/
  app/                            routes and Next file conventions only, plus globals.css
    <route>/page.tsx              thin: metadata, JSON-LD, one main component
    <route>/opengraph-image.tsx   3 lines: re-export size/contentType, alt, pageOgImage(PAGES.x)
  components/
    Home.tsx  Projects.tsx  …     main page components, PascalCase, directly here
    layout/                       shells and dividers every page uses (container, page-transition, page-header, section-divider, note-divider)
    blocks/<feature>/             pieces of one feature: home, navbar, notch, projects, writing, contact, footer, not-found
    blocks/writing/               list pieces (post-row, post-filter, …) at its root, then:
      article/                    a post page's frame: header, contents, body compiler, h2
      mdx/                        tags every post can use: code blocks, Note, diagram primitives
      posts/<slug>/               one folder per post: a file per component + index.ts, registered in posts/index.ts
    blocks/                       only pieces used by two or more features (inline-link, more-link, sketch-tile, sketch-row)
    ui/                           shadcn registry output only, no app logic
  data/
    site.ts                       facts about me: name, links, socials, booking, avatar path
    pages.ts                      PAGES registry (path, title, tagline, description), NAV, postPath
    projects.ts                   PROJECTS, one list (group built | run)
  lib/
    posts.ts                      reads and validates content/writing; Post types live here
    format.ts                     formatDate, displayUrl, slugify, splitStep, escapeHtml
    rehype-headings.ts            h2 ids and the post's contents list, in one pass
    theme.ts  analytics.ts  track.ts  github.ts  send-message.ts
    active-section.ts             the notch's current section ([data-section] markers)
    use-element-size.ts           measured size, for the notch's width and height motion
    seo/                          metadata, structured-data, json-ld, og-image (entry), feed, llms
      og/                         share card: tokens, assets, parts, card layout, per-page copy
    utils.ts                      shadcn's cn, for components/ui only
  fonts/                          InterVariable (next/font needs them in src) + Inter-Medium.ttf for OG cards
  env.d.ts                        React canary types and every env var the site reads
  instrumentation-client.ts       PostHog init (Next convention, must sit in src/)
```

- **Main page components** (`Home.tsx`, `Projects.tsx`, `Writing.tsx`, `Contact.tsx`, `NotFound.tsx`, `Navbar.tsx`, `Notch.tsx`, `Footer.tsx`) only arrange blocks. Logic and detail live in their blocks.
- **One source per fact.** Page paths, titles and taglines come from `PAGES`; project names, links and taglines from `PROJECTS`; handles and URLs from `site.ts`. Never retype a path, a page line or a URL in a component.
- **Types live with their data or logic** (`Project` in `data/projects.ts`, `Post` in `lib/posts.ts`). No `types/` folder; ambient declarations go in `src/env.d.ts`.
- **Naming.** Main page components are PascalCase. Every other file is kebab-case. Use named exports everywhere except Next's own files (`page`, `layout`, `not-found`, `opengraph-image`, `icon`).
- **Moving a block.** When a second feature needs a block from `blocks/<feature>/`, move it to the `blocks/` root.
- **No `cn` helper.** Compose classes with plain strings or template literals. A shadcn component that imports `@/lib/utils` brings it back; that is the only allowed use.
- **Icons are Tabler** (`@tabler/icons-react`); `components.json` says so too.
- **Images.** Marks and logos go in `public/icons/`; every other image goes in a kind folder under `public/images/` (`profile`, `wallpapers`, `screenshots`, `illustrations`, `placeholders`; add a kind only when none fits). Reference them by path (`/images/screenshots/oravity.png`) with `next/image` and an explicit width and height.
- **A post's own components** (diagrams, demos) go in their own folder, `blocks/writing/posts/<slug>/` (one file per component, exported from its `index.ts`), plus one line in `posts/index.ts`. Only tags every post can use go in `mdx/`.
- **One stylesheet.** `src/app/globals.css` holds tokens, Tailwind registration, base styles and component styles.
- **A new page:** add it to `PAGES` (and `NAV` if it belongs in the menus), `export const metadata = pageMetadata(PAGES.x)`, render `<JsonLd data={pageGraph(...)} />`, use `PageHeader`, add the 3-line `opengraph-image.tsx`.

## Git

Follow `.agents/skills/git-workflow/SKILL.md`: one branch per concern (`refactor/`, `fix/`, `feature/`, `chore/`, `docs/`), Conventional Commits, `pnpm check` green, then report and wait for Darshil's yes before squash-merging into `main` and pushing.

## Checks before a unit is done

Run `pnpm check` (typecheck, lint, format check, build) and fix what fails. `pnpm format` fixes formatting. ESLint stays on v9 until `eslint-plugin-react` supports v10. Then look at the change in the browser, light and dark.

## Skills

Skills live in `.agents/skills/<name>/SKILL.md`. Load them per task, not all at once. Read a skill's `SKILL.md` first, and open its reference files only when the work needs them. Pick the smallest set from the table below.

| Task | Load |
|---|---|
| Write or edit any copy (pages, project write-ups, blog posts) | `better-writing`, then `humanizer` as the final pass |
| Build a new page or section | `better-layout`, `better-typography`, `better-ui` (+ `hallmark` Floor, see below) |
| Change or add tokens, palette, contrast | `better-colors` |
| Add animation or transitions | `better-motion` |
| Forms, keyboard, focus, ARIA (contact, booking, search) | `better-accessibility` |
| Diagrams in research and blog posts | `diagram-design` |
| Build from a Figma file or screenshot | `build-design` |
| Work out how a reference site or effect was built | `explain-interface` |
| Compare design options for a component | `variant` |
| Work through every state of a component (empty, loading, error) | `state-machine` |
| Stress-test a component (long text, missing data, edge cases) | `break` |
| Review a screen or the whole site | `better-interface` |
| Review a change before it lands | `interface-review` |

### Notes on specific skills

- **`hallmark`:** use the Floor and gates as a checklist when building new pages. Skip its full flow (dealt themes, its own `tokens.css`, the CSS stamp); our token system and minimal direction win. Run its full `redesign` or `audit` only when Darshil names it.
- **`diagram-design`:** diagrams must use our tokens and work in light and dark, not the skill's default brand palette.
- **`humanizer`:** always the last pass on prose, after `better-writing`. It must not change facts or meaning.
