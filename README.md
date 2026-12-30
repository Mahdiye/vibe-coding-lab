# EKB journal studies

Five interface studies by Mahdieh Hosseini Zadeh. The public build shows screenshots captured from the component preview. The local interactive build uses existing EKB components with sample data and local event handlers.

| Study | What to try |
| --- | --- |
| Mobile sorting | Open the Technical Editor sort sheet and choose Manuscript ID (Ascending). Open the first manuscript by tapping its card. The seven-field variant is from the responsive editor branch. |
| Issue tracker | Filter for delayed journals. Open Quick View and scroll to Publish Info. |
| Article search | Select Product Design under Keywords. Compare the two matching records and clear the filter. |
| Last comment | Read the saved note above a blank decision message. The legacy field does not verify who received the note. |
| Similarity check | Pick the second revision and verify the filename. Close the dialog and try the Arabic version. |

The [Nightly search](https://nightly.js.notionwave.com/new/en/articles?search=ai+in+product+design) supplied five example records. Names reflect the test environment. Summaries were written for this study. Editorial records, counters, manuscript assignments and files are simulated. No requests are sent to editorial services.

## Running the lab

Use Node 24 and npm. Run npm ci, then npm run dev. The default npm run build uses static previews. npm test runs the existing earlier prototype tests.

For authorized workstations, ekb-preview/build.cjs compiles the local components and design tokens to an ignored cache. It expects the journal-4783, journal-system and journal-4778 worktrees with dependencies installed under EKB_PROJECTS (default ~/Documents/Projects). Run node ekb-preview/build.cjs before starting the dev server. The private local build uses npm run build -- --mode local-preview --outDir node_modules/.cache/ekb/local. Keep that output local.

The interactive study uses the product sort picker and technical editor card, journal table and sidebar, article controls and cards, saved comment and confirmation dialog. Surrounding forms are reduced examples. The earlier independent experiments remain in the repository for reference.

The journal directory preview uses cover images, publisher names and ISSN pairs from the public Nightly pages listed in ekb-preview/journals.json. The build caches the covers locally. Publication timing, statuses, dates and administrative metrics are simulated. They do not describe the journals’ actual performance. The portfolio stylesheet adjusts card spacing and prioritizes Publish Info in the right panel. These overrides are scoped to the lab.
