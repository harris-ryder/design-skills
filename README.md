# design-skills

A personal library of agent skills, design guides, saved articles, and an archived gallery of design posts from X.

Each skill lives at `skills/<slug>/SKILL.md`. Each design guide lives in `guides/<slug>/`. Each saved article lives in `articles/<slug>/`, with figures in an `images/` folder beside the markdown when the article has them.

The React gallery at the repo root presents 65 archived X bookmarks. Post text, extracted tips, author avatars, images, and videos live in `public/archive/`, so the collection stays readable if the original posts disappear.

## Gallery app

Vite + React + TypeScript. The default view is a masonry gallery. Switch to the tips reader for a scannable list of extracted tips. Filter by tip or showcase, by category, or search titles, tips, original post text, authors, and tags. Open any card for the full media, tips, quoted post, linked resources, and a link back to X.

```bash
npm install
npm run dev
```

Build a static site with `npm run build`. Preview that build with `npm run preview`. Asset URLs are base-aware, so `public/archive/` resolves in local development, `vite preview`, and static hosts such as Vercel.

Check that every archived `src`, `poster`, and `avatar` path exists:

```bash
npm run verify:archive
```

| Path | Contents |
| --- | --- |
| `public/archive/posts.json` | All 65 posts: title, kind, category, tips, original text, quoted posts, links, tags, and local media paths |
| `public/archive/media/<post_id>/` | Local avatar, images, videos, GIFs, and poster frames for each post |

## Artifacts

The Artifacts section (`#/artifacts`) lists interactive pages made with Claude. Each one is a self-contained static page in `public/artifacts/<slug>/`, with its own `index.html`, styles, script, and assets, and runs without claude.ai.

To add one, put its files in `public/artifacts/<slug>/` with a light and a dark cover image, then add an entry to `public/artifacts/artifacts.json`.

| Artifact | Contents |
| --- | --- |
| [Button contact sheet](public/artifacts/button-contact-sheet/index.html) | A merge map of every button in a desktop app, with before and after screenshots in `shots/` |

## Skills, guides, and articles

| Item | Description | Source |
| --- | --- | --- |
| [Coding insights](skills/coding-insights/SKILL.md) | Collected coding and agentic-coding tips, prompts, and design notes. | Personal notes |
| [Vercel design](guides/vercel-design/design.md) | Official Vercel design guidelines for agents (reports, pages, decks, and graphics). | [vercel.com/design.md](https://vercel.com/design.md), fetched 3 Dec 2026 |
| [Color for Designers](articles/color-for-designers/article.md) | Saved article on choosing and using color, by Isaac (@isaacdsign). Offline HTML copy: [article.html](articles/color-for-designers/article.html). | [x.com/isaacdsign/status/2130374365435060500](https://x.com/isaacdsign/status/2130374365435060500), published 8 Dec 2026, archived 11 Dec 2026 |
