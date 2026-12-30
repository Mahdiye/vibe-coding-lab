# Vibe Coding Lab

I’m Mahdieh Hosseini Zadeh, a product designer. I use AI-assisted coding to try out interaction ideas and check details that are hard to judge in a static design.

[![Five working prototypes, from mobile sorting to cinema seating](public/lab.png)](https://mahdiye.github.io/vibe-coding-lab/)

The first demo recreates a single interaction from my product work. The other four are original portfolio concepts. All five use fictional data, run in the browser and reset on reload.

| Try the prototype | A decision you can test | Source |
| --- | --- | --- |
| [Mobile sorting](https://mahdiye.github.io/vibe-coding-lab/#sorting) | Sort by ID. Does #9 come before #103, and can you still see the order after the menu closes? | [Reading list](src/mobile-sort-demo.tsx) |
| [AI review](https://mahdiye.github.io/vibe-coding-lab/#ai-review) | Compare the closing time with the gallery brief. Can you approve the draft before fixing it? | [Review flow](src/ai-review.tsx) |
| [Team access](https://mahdiye.github.io/vibe-coding-lab/#team-access) | Select three people, change two roles and undo the update. Who keeps their original access? | [Bulk actions](src/team-access.tsx) |
| [Color contrast](https://mahdiye.github.io/vibe-coding-lab/#contrast) | Keep the button fill, improve the label contrast and copy the CSS. | [Token editor](src/contrast.tsx) |
| [Cinema seats](https://mahdiye.github.io/vibe-coding-lab/#cinema) | Ask for four seats together. What happens when every seating block stops at three? | [Seat picker](src/cinema.tsx) |

## What I wanted to test

**Mobile sorting.** Column headers disappear when a table becomes a list. I kept the field and direction on the button, with different labels for dates, titles and IDs. [Watch the 18-second walkthrough](https://mahdiye.github.io/vibe-coding-lab/mobile-sorting.mp4).

**AI review.** A plausible draft can still get a detail wrong. The reviewer sees each claim alongside the source, can undo a correction and makes the final approval decision. This uses a fixed draft and an exact comparison against a fictional brief. It does not call an AI service.

**Team access.** The selection count and change count answer different questions. I used a single change plan for both the preview and the update, excluding the owner and anyone who already has the chosen role. Undo restores the previous team.

**Color contrast.** A fill and a text color are separate tokens. The tool compares the unrounded ratio with the [WCAG AA threshold for normal text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and offers the stronger of black and white. This check only covers the two opaque sRGB colors in the preview.

**Cinema seats.** An aisle can separate seats with consecutive numbers. Suggestions stay within one row and seating block. If the group won’t fit, people can choose separate seats and review the price before leaving the demo. No reservation is made.

## How I used AI

I used Codex to build these React and TypeScript prototypes, turn the interaction rules into tests and check the flows at desktop and phone widths. The [sorting rules](src/sort.ts) and [concept logic](src/experiments.ts) are separate from the UI so you can check the decisions directly.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for the [six sort orders](tests/sort.test.mjs) and [ten concept checks](tests/concepts.test.mjs). Run `npm run build` to type-check and build the site. [GitHub Actions](https://github.com/Mahdiye/vibe-coding-lab/actions) runs both checks before publishing.

[View my design portfolio](https://mahdiye.github.io/Mahdiye/)
