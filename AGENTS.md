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
- **Copy has three sources:** the old portfolio (`../../Development LAB/portfolio-0.1.0`), the writing skills, and Darshil's own tone. Treat the old site as raw material, not something to copy over. Improve the design and the wording every time you take something from it.
- **Never invent facts.** No made-up metrics, testimonials, dates or project details. Ask when something is missing.

## Folder structure (strict)

Same layout as the old portfolio and Oravity. Put every new file where this section says; ask before inventing a new top-level folder.

```
content/blog/                     MDX posts
public/images/                    every image, served as /images/<name>
src/
  app/                            routes only: layout, page, metadata, globals.css
    providers/                    Container, and later the theme provider
    <route>/page.tsx              thin: assembles main components, sets metadata
  components/
    Home.tsx                      main page components, PascalCase, directly here
    blocks/<page>/                pieces one page uses (blocks/home/profile.tsx)
    blocks/                       pieces several pages share, at the root
    layout/                       shells used across pages (section-divider.tsx)
    ui/                           shadcn registry output only, no app logic
  lib/                            site.ts (facts and links) and plain TS helpers
  data/  types/  hooks/           created when the first file needs them
  fonts/                          InterVariable upright and italic (next/font needs them in src)
```

- **Main page components** (`Home.tsx`, later `Projects.tsx`, `Writing.tsx`, `Contact.tsx`, `Navbar.tsx`, `Footer.tsx`) only arrange blocks. Logic and detail live in their blocks.
- **Naming.** Main page components are PascalCase. Every other file is kebab-case. Use named exports everywhere except Next's own files (`page`, `layout`, `not-found`).
- **Moving a block.** When a second page needs a block from `blocks/<page>/`, move it to the `blocks/` root.
- **No `cn` helper.** Compose classes with plain strings or template literals. A shadcn component that imports `@/lib/utils` brings it back; that is the only allowed use.
- **Images.** Put every image in `public/images/` and reference it as `/images/<name>` with `next/image` and an explicit width and height. Darshil will organize that folder later.
- **One stylesheet.** `src/app/globals.css` holds tokens, Tailwind registration, base styles and component styles.

## Checks before a unit is done

Run all four and fix what fails: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm exec prettier --check .`, `pnpm build`. ESLint stays on v9 until `eslint-plugin-react` supports v10. Then look at the change in the browser, light and dark.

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
