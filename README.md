# Vibe Coding Lab

I’m Mahdieh Hosseini Zadeh, a product designer. I use AI-assisted coding to try out interaction ideas and check details that are hard to judge in a static design.

## Sorting on a small screen

**[Try the demo](https://mahdiye.github.io/vibe-coding-lab/)** · [Watch the 18-second video](https://mahdiye.github.io/vibe-coding-lab/mobile-sorting.mp4) · [Read the React component](src/mobile-sort-demo.tsx)

[![An interactive reading list with a sort button showing Date (Newest first).](public/preview.png)](https://mahdiye.github.io/vibe-coding-lab/)

On desktop, a column heading and an arrow tell you how a table is sorted. When the rows become cards on a phone, that clue disappears. I wanted people to see the current order without reopening the menu.

**Try sorting by ID from low to high.** Story #9 should move above #17, #42 and #103. If you compare those IDs as text, #103 comes first. I used the number shown on each card as the sort key.

## How I used AI

- **My design decisions.** I kept the field and direction in the button. Dates use “Newest first,” titles use “A–Z” and IDs use “Low → High.” The wording follows the type of information people are scanning.
- **Where AI helped.** I used Codex to translate those decisions into a working React prototype, animate the rows and write tests for the six possible orders.
- **What I checked.** I tested the menu at phone and desktop widths, including touch and keyboard selection, Escape, focus returning to the button and reduced motion. Reset brings back the newest story.

This is a standalone recreation of one interaction from my product work. The stories, IDs and cover illustrations are fictional. The original project and its code remain private.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` to check the [sort logic](src/sort.ts) against [the expected orders](tests/sort.test.mjs). Run `npm run build` to type-check and build the site.

[View my design portfolio](https://mahdiye.github.io/Mahdiye/)
