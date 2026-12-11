---
name: Coding insights
description: >-
  Use this when doing or briefing agentic coding work (cloud agents, Coder bot,
  Cursor), especially React/frontend cleanup or designing pages, reports, decks
  and graphics, to apply Harris's saved coding tips, prompts and design guides.
---
# Coding insights library

A growing collection of agentic-coding tips, prompts and reference guides Harris has saved. When briefing or running a coding agent, pull in whichever entries fit the task.

## React cleanup: React Doctor goal prompt
Source: Aiden Bai (@aidenybai), 1 Dec 2026, https://x.com/aidenybai/status/2127808499535196560

A one-line prompt for deleting "React slop" from a codebase:

```
/goal fix all React Doctor bugs
```

What it targets: useEffect bugs (unnecessary or wrong effects), slow code (performance issues), and dead modules (unused code). React Doctor is Aiden Bai's React codebase health scanner; run it (e.g. `npx -y react-doctor@latest .`) so the agent has a concrete list of issues, then let the agent loop on the goal until the report is clean. (Running the scanner first is our addition, not from the post.)

When to use: after a feature lands or before review on any React/Next.js repo, as a cleanup pass.

## Design guide for agents: Vercel design.md
Source: https://vercel.com/design.md (Vercel brand guidelines, v2.3.0, saved 3 Dec 2026). A copy is kept at /home/box/agent-data/coding-insights-refs/vercel-design.md.

What it is: a ~65 KB agent skill file telling a model how to "design like Vercel" for reports, proposals, calculators, marketing/launch pages, slide decks and social cards (not product UI or email). It uses Geist type, a neutral palette, one shared grid, published `--vbg-*` CSS tokens, and the real Vercel logos.

How to use it:
- For a Vercel-branded artifact, point the agent at the URL directly (or paste the file) as its design brief.
- For any other frontend or design work, borrow its general rules (below) in the agent brief; skip the Vercel-specific branding, tokens and logos.

Portable rules worth reusing:
- Start from the audience's job: who sees it, where (desk, room, feed), the strongest supported answer, the evidence, and the caveat that could change it.
- The canvas sets scale and density: a deck is not a report cut into slides, a launch page is not a memo.
- Priority when things compete: preserve facts and constraints, then the host project's framework and conventions, then a clear answer, then branding, then canvas fit, then composition, then polish.
- Integrate with the existing project: keep its framework, routes and conventions; don't force a new framework or single-file output.
- Work in four passes: frame the audience's job, choose the composition (compare two genuinely different layouts privately), apply the visual system and canvas, then render and revise.
- Choose geometry before components: magnitude goes to position or length on a common scale, time to horizontal order, composition to proportion. Use tables for lookup, prose for one conclusion, charts only when they make a relationship faster to see.
- Squint test and text-mask test: the dominant claim must be obvious at a glance; if every block has equal weight, redesign.
- Render the real output at desktop and mobile widths in light and dark, fix the biggest systemic defect, and repeat. Don't hand back a self-critique.
- Avoid generated-design reflexes: all-caps eyebrows, em dashes, decorative gradients and glows, a centred hero over a card grid, rows of metric boxes, pills for ordinary metadata, cards nested in cards, icon tiles, legends instead of direct labels, rounded chart bars, invented metrics or screenshots, hype words, and narrating how the page was made. Fix them by rewriting the element, not restyling it.
- Accessibility: landmarks, one `h1`, ordered headings, native controls, semantic tables, visible focus, WCAG AA, `min-width: 0` on grid and flex children, and tables or code that scroll inside their own box on narrow screens.
