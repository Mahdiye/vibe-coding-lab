# Journal studies

[![My EKB Featured Journals design alongside a working mobile sort prototype.](public/lab.png)](https://mahdiye.github.io/vibe-coding-lab/)

I’m Mahdieh Hosseini Zadeh. I designed journal discovery and administration tools for the [Egyptian Knowledge Bank (EKB)](https://mahdiye.github.io/Mahdiye/work/ekb/). In this lab I explore five related design decisions in React. Each study pairs a screenshot from my public portfolio with an independent prototype using fictional data.

[Open the lab](https://mahdiye.github.io/vibe-coding-lab/) · [Watch mobile sorting](https://mahdiye.github.io/vibe-coding-lab/mobile-sorting.mp4) · [View my portfolio](https://mahdiye.github.io/Mahdiye/)

| Study | Try it | React component |
| --- | --- | --- |
| [01 · Mobile sorting](https://mahdiye.github.io/vibe-coding-lab/#sorting) | Sort by journal ID. Does #9 appear above #103? Close the menu and check what tells you how the list is sorted. | [Journal list](src/mobile-sort-demo.tsx) |
| [02 · Issue tracker](https://mahdiye.github.io/vibe-coding-lab/#publication-tracker) | Select “Delayed only”. Both titles are enabled. Open a row to check the dates behind the delay. | [Issue schedule](src/publication-tracker.tsx) |
| [03 · Article search](https://mahdiye.github.io/vibe-coding-lab/#article-search) | Search for “shade” and see why a paper without that word in its title appears. Open the abstract and save it. | [Article finder](src/article-search.tsx) |
| [04 · Peer review](https://mahdiye.github.io/vibe-coding-lab/#peer-review) | Find two reviewers, check who is unavailable and change the selection after previewing the invitations. | [Reviewer selection](src/peer-review.tsx) |
| [05 · Journal fit](https://mahdiye.github.io/vibe-coding-lab/#journal-fit) | Change the word count and open access requirement. Inspect the reasons a journal falls off the shortlist. | [Journal comparison](src/journal-fit.tsx) |

## From my EKB work

[<img src="public/ekb/ekb-discovery-hero-1200.webp" alt="EKB homepage with article search" width="63%">](https://mahdiye.github.io/Mahdiye/work/ekb-discovery/) [<img src="public/ekb/quick-view.png" alt="EKB Quick View with publication details for a delayed issue" width="35%">](https://mahdiye.github.io/Mahdiye/work/ekb-super-admin/#journal-list)

The discovery page puts search first. Quick View lets an administrator check a delay in the journal list. I adapted the purple tabs, rounded controls and status labels from these designs and used Inter throughout. The [shared styles](src/ekb.css) also keep the mobile example consistent with my portfolio.

## Design decisions

**The sort order should stay visible.** On the [Featured Journals screen](public/ekb/ekb-discovery-featured-1200.webp), readers can see the active tab. On mobile, I kept the field and direction on the button when the menu closes. Sorting by ID compares numbers, so #9 comes before #103.

**A journal can be enabled and late.** In my [administration work](https://mahdiye.github.io/Mahdiye/work/ekb-super-admin/) I separated access from publication timing. In the prototype the report date stays fixed at 15 August 2026, so a delay is reproducible. A due date counts as late only after that day.

**Readers need context before they leave a list.** My [journal discovery work](https://mahdiye.github.io/Mahdiye/work/ekb-discovery/) and research search work informed the article finder. It searches titles, author names and abstracts. The saved list keeps the current query, and bookmarks last until you leave the study.

**Editors and authors need to see the rules.** My [editorial work](https://mahdiye.github.io/Mahdiye/work/ekb-editorial/) covered reviewer management. In this concept, a conflict or full workload keeps a reviewer visible but unavailable. Invitations are previews only. Journal fit uses three explicit criteria and makes no prediction about acceptance.

## How I used AI

I used Codex to translate the interaction ideas into React and TypeScript, build the fictional collection and test edge cases. The examples run in the browser without an AI service. The cover designs use [SVG](src/journal-cover.tsx) and [Inter](public/fonts/Inter-LICENSE.txt).

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for the [six sorting checks](tests/sort.test.mjs), [eight publishing checks](tests/publishing.test.mjs) and [ten earlier concept checks](tests/concepts.test.mjs). Run `npm run build` to type-check and build. [GitHub Actions](https://github.com/Mahdiye/vibe-coding-lab/actions) runs both before deployment.

## Earlier experiments

[AI review](https://mahdiye.github.io/vibe-coding-lab/#ai-review) · [Team access](https://mahdiye.github.io/vibe-coding-lab/#team-access) · [Color contrast](https://mahdiye.github.io/vibe-coding-lab/#contrast) · [Cinema seats](https://mahdiye.github.io/vibe-coding-lab/#cinema)
