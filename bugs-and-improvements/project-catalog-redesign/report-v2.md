# Projects page, Version 2

2026-12-02. Local only: nothing was pushed or deployed for Version 2. Version 1 is in [report.md](report.md). Maintenance guide: [`docs/PROJECT-CATALOG.md`](../../docs/PROJECT-CATALOG.md).

## Result

| Side by side                                                                                         | Other views                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Desktop](v2-compare-desktop.jpg), [mobile](v2-compare-mobile.jpg), [full page](v2-compare-full.jpg) | [360](v2-360px.jpg), [768](v2-768px.jpg), [1024](v2-1024px.jpg), [1920 px](v2-1920px.jpg), [dark](v2-dark.jpg), [detail page](v2-detail-itself.jpg) |

Same script and viewports for both versions (production builds, headless Chromium). Version 1 has 12 projects and Version 2 has 15. "Links visible" counts resource buttons fully inside the first screen, not covered by the navigation bar or footer.

| Viewport  | First card starts at | Projects with a main button visible | Links visible | Average card height | Page height    |
| --------- | -------------------- | ----------------------------------- | ------------- | ------------------- | -------------- |
| 360×740   | 638 → 383 px         | 0 → 1                               | 0 → 6         | 535 → 456 px        | 7383 → 7584 px |
| 390×844   | 638 → 383 px         | 0 → 1                               | 0 → 6         | 530 → 431 px        | 7327 → 7210 px |
| 768×1024  | 576 → 401 px         | 0 → 2                               | 0 → 13        | 524 → 460 px        | 4454 → 4353 px |
| 1024×768  | 528 → 469 px         | 0 → 2                               | 0 → 13        | 581 → 359 px        | 3046 → 3586 px |
| 1440×900  | 490 → 383 px         | 0 → 3                               | 0 → 16        | 581 → 422 px        | 3008 → 2695 px |
| 1920×1080 | 490 → 383 px         | 3 → 3                               | 17 → 16       | 581 → 422 px        | 3008 → 2695 px |

Not better: the page is longer at 360 px (three more projects) and 1024 px (two columns instead of three). At 1920 px the first screen shows one link fewer. The three page-specific files grew from 106 to 144 KB uncompressed, and the whole page from 1004 to 1082 KB at 1440 px. Local load times overlap (V1 347 to 395 ms, V2 347 to 411 ms, five runs each), so no speed claim is made. Layout shift in V2 is 0.003.

## Variants

All three used the real 15 projects and the same templates; only styles differed. Screenshots: [desktop](v2-variants-desktop.jpg), [mobile](v2-variants-mobile.jpg).

- **A, refined existing**: 1110 px content, figure on top of every card, actions after the description.
- **B, wide resource-first**: 1290 px content, thumbnail beside every name, actions under the name.
- **C, hybrid (selected)**: B, plus large figures for the three featured projects on screens of 1200 px and wider.

| Measured                                    | A          | B          | C          |
| ------------------------------------------- | ---------- | ---------- | ---------- |
| Links visible at 390, 1024, 1440 px         | 0, 0, 0    | 6, 13, 17  | 6, 13, 17  |
| Projects at least partly visible at 1440 px | 3          | 6          | 3          |
| Page height at 390, 1440 px                 | 9886, 3763 | 7155, 2511 | 7155, 2676 |

These numbers come from the comparison run. The final page differs slightly because touch targets were enlarged afterwards.

| Criterion (weight)                 | A        | B        | C        | Reason                                                                      |
| ---------------------------------- | -------- | -------- | -------- | --------------------------------------------------------------------------- |
| Speed of accessing resources (25%) | 5        | 9        | 8        | A shows no button on the first screen; B also starts the second row         |
| Research discoverability (20%)     | 7        | 7        | 8        | Same search and filters; C shows readable method figures for three projects |
| Visual quality (15%)               | 7        | 6        | 9        | B's figures are too small to read without enlarging                         |
| Density and readability (15%)      | 6        | 9        | 8        | Page height                                                                 |
| Mobile (10%)                       | 5        | 8        | 8        | B and C are identical below 1200 px                                         |
| Maintainability (10%)              | 9        | 9        | 8        | C has one extra block of CSS                                                |
| Performance (5%)                   | 8        | 8        | 8        | Same files                                                                  |
| **Weighted total**                 | **6.40** | **8.00** | **8.15** |                                                                             |

B and C are close. The scores are one reviewer's judgment; choose B by deleting the `@media (min-width: 1200px)` block in `project-catalog.css`. Two columns at 1440 px (3627 px tall, two projects on the first screen) were worse than three. Four columns are never used: cards are at least 21rem wide.

## Visitor tasks

| Task                        | Version 1                                                                     | Version 2                                                                        |
| --------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| NeuPI documentation         | 1 click after scrolling                                                       | 1 click, no scrolling at 1440 px                                                 |
| MPE inference               | 7 results                                                                     | 9 results, adding L2B and BEACON                                                 |
| Marginal MAP                | NeuPI, SSMP                                                                   | SSMP, NeuPI                                                                      |
| Influence maximization      | RELINK                                                                        | RELINK                                                                           |
| Algorithms with public code | Type named "Algorithm implementations"; RELINK and Neural Dual Bounds missing | Research algorithms (12), then Public code (7). The other 5 say "No public code" |
| CaptainCook4D download      | 1 click after scrolling                                                       | 1 click, first button                                                            |
| Experiment instructions     | Type "Experiment guides" (4)                                                  | Resource "Experiment guide" (4), combines with types                             |
| A publication               | DMLR 2023 badge had an empty link                                             | Every badge and Paper button has a working target                                |
| Cite, share                 | BibTeX copied; stable `/projects/#id`                                         | Same                                                                             |
| Mobile                      | 72 px fixed footer, first card at 638 px                                      | Footer scrolls with the page, first card at 383 px                               |

Searches that changed:

| Query                                           | Version 1               | Version 2                                                             |
| ----------------------------------------------- | ----------------------- | --------------------------------------------------------------------- |
| `SINE`                                          | NeuPI first             | SINE first                                                            |
| `graph optimization`                            | ITSELF, SS-CMPE, RELINK | RELINK, LEAP                                                          |
| `SSCMPE`, `warmstart`, `egocentirc`, `influnce` | nothing                 | SS-CMPE, Neural Dual Bounds, CaptainCook4D, RELINK                    |
| `code`                                          | 2 projects              | the 9 with public code                                                |
| `python`                                        | NeuPI                   | the 9 projects with Python repositories (checked with the GitHub API) |

## Reported issues, checked against the source

| Report                                     | Finding                                                                                                                | Change                                                                                                                                                                                                                             |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DMLR 2023 label points back to the page    | True: empty link, the entry has only a PDF                                                                             | Falls back to the PDF, then to the Publications page                                                                                                                                                                               |
| Titles open different kinds of pages       | True                                                                                                                   | Detail page, or the paper's entry on the Publications page. A matching "Project details" or "Publication details" link says which                                                                                                  |
| NeuPI shows one "Paper"                    | True                                                                                                                   | "Papers" opens the list on its page; badges open each paper                                                                                                                                                                        |
| General documentation for NeuPI algorithms | True                                                                                                                   | ITSELF, GUIDE, and SSMP link to their API entries, SINE to the discretization walkthrough. SS-CMPE has no specific page, because release 1.5.0 does not include its losses. The "NeuPI library" button stays, as requested earlier |
| Categorized by demos                       | True for Neural Dual Bounds and RELINK                                                                                 | Now research algorithms. The VLM feedback results explorer is the one interactive demo entry                                                                                                                                       |
| `localhost` URLs                           | Not in production: 0 generated HTML, XML, or text files contain one. They match a development server build (inference) | None needed                                                                                                                                                                                                                        |

## Preserved

Heading, URL, category navigation with counts, featured projects, search, area and task filters, sorting, grid and list views, figures, venue labels, direct links, Cite, sharing, all detail pages, NeuPI links, quick starts, experiment guides, operation without JavaScript, shareable URLs, back and forward.

List view is now more compact: it no longer shows the description, research area, or relation, which stay in grid view.

## New

- Type and availability are separate; `has=code,demo` combines with every other filter.
- Counts show what choosing an option would give with the current search and other filters.
- Best-match order, hyphen-insensitive matching, light misspelling correction (shown next to the count), five example searches.
- Task tags filter the catalog; "Research:" links leave it.
- Figures enlarge on click.
- Explicit relations with automatic inverses: ITSELF and GUIDE extend SSMP (NeurIPS 2024 paper), SINE is compatible with ITSELF (its Section 5), BEACON's architecture was inspired by L2C (its Section 3).
- Detail pages list authors and use the project figure for social sharing.

## Visual and technical

- Content width 1290 px, in line with the navigation bar, on this page only. Body text weight 400, larger names, lighter subtitles, stronger headings.
- Buttons, names, and text line up across a row (CSS subgrid).
- Tablet and phone: one scrolling row of types with a faded edge, and a Filters button.
- No new dependencies.

## Catalog completeness

| Output                                                                                            | Decision                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LEAP (CIKM 2026), L2B (AAAI 2027), BEACON (arXiv 2602.01475)                                      | **Added** as research algorithms with a public paper and "No public code". Text was checked against the papers. L2B's paper says code will be released upon publication |
| IEEE VR 2024 task guidance, ACM TiiS 2023 explainable activity recognition, IJCNN 2020 classifier | Not added: no public resource in our records                                                                                                                            |
| CaptainCook4D data collection, synchronization, and multi-step localization repositories          | Not listed one by one; the "All repositories" link covers them                                                                                                          |
| `aria-research-lab` on GitHub                                                                     | Only this website                                                                                                                                                       |

## Tests

- `node t2.cjs` (browser tests, scratch file outside the repository): **150 passed, 0 failed, no console errors.** Covers search, ranking, filters, counts, history, anchors, redirects, copy buttons, internal links and anchors, duplicate ids, headings, no-JavaScript mode, and overflow at 320, 360, 390, 768, 1024, 1440, and 1920 px.
- `ruby bin/validate_projects.rb --links`: 15 projects, 0 errors, 0 warnings. All 33 external links returned 200. Five NeuPI API anchors were confirmed in the page source.
- Accessibility script at 390 and 1440 px, light and dark: no text below 4.5:1, no unnamed control, and no catalog control under 24 px except links inside sentences (V1 had 19). axe is not installed and no screen reader was used.
- Mobile menu opens and closes. Other pages keep their width and footer.
- `npx prettier --check .`, `git diff --check`, `npm run lint:projects`, `sync --check`: clean.

Environment: `amirpourmand/al-folio:latest` in Docker, production build; Playwright headless Chromium on macOS. Safari and Firefox were not tested.

## Deferred and limits

1. Detail pages for LEAP, L2B, BEACON, and RELINK.
2. Three benchmark demo figures (9.870 µs, 784 ms, 2.703 s in `ssmp_benchmark.html`) still have no located source.
3. NeuPI keeps the Constrained MPE tag because its documentation lists the method, but release 1.5.0 lacks the losses. Its page says so.
4. SINE, SS-CMPE, and CoLa-VAE are shown as MIT; add the LICENSE files on GitHub before deploying.
5. Web-specific figure crops: margins were small (about 5%), so enlarging was chosen instead.
6. Recently-updated labels: not added; they would need a maintained date or a live request.
7. The footer is static on phones only on catalog and standard detail pages, not on the custom Neural Dual Bounds page or the rest of the site.

## Files

- New: `_projects/{leap,l2b,beacon}.md`, this report, and `v2-*.jpg`.
- Changed here: 12 existing `_projects/*.md`, `_data/project_taxonomy.yml`, `_includes/projects/*`, `_includes/metadata.liquid`, `_layouts/{project,project_pub}.liquid`, `assets/{css,js}/project-catalog.*`, `bin/validate_projects.rb`, `docs/PROJECT-CATALOG.md`.
- Changed in the hub: one sentence each in `AGENTS.md` and `docs/submodules/lab-site.md` (which entries are allowed).
