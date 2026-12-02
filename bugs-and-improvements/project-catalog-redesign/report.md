# Software & Research Artifacts: redesign report

2 December 2026. Not pushed or deployed. How to maintain the page: [docs/PROJECT-CATALOG.md](../../docs/PROJECT-CATALOG.md).

## Result

`/projects/` is now a searchable, filterable catalog of 12 projects built from metadata. Code, data, documentation, demos, papers, and BibTeX are one click from the card. Before, every card led only to a project page.

| Measure                         | Before                         | After                               |
| ------------------------------- | ------------------------------ | ----------------------------------- |
| Projects                        | 8                              | 12                                  |
| External resource links on page | 0                              | 44                                  |
| Clicks from page to code        | 2                              | 1                                   |
| Clicks to paper                 | 2                              | 1                                   |
| Clicks to copy BibTeX           | 2 or more, then select by hand | 1                                   |
| Search, filters, shareable URL  | none                           | yes                                 |
| Images with generic or no alt   | 8                              | 0                                   |
| Same-origin download, desktop   | 81.2 MB                        | 1.0 MB                              |
| Same-origin download, mobile    | 81.3 MB                        | 0.9 MB                              |
| Page height, desktop / mobile   | 2355 / 4191 px                 | 3008 / 7327 px (list view: 2381 px) |
| Horizontal overflow             | 0                              | 0                                   |

Most of the old weight was one 80 MB GIF used as a thumbnail. The page is taller because it lists four more projects and shows more on each card. The before numbers come from the development server and the after numbers from a production build; the GIF dominates either way.

Screenshots: [before, desktop](before-desktop.jpg), [before, mobile](before-mobile.jpg), [after, desktop](after-desktop.jpg), [after, mobile](after-mobile.jpg), [mobile first screen](after-mobile-first-screen.jpg), [dark](after-dark.jpg), [list view](after-list-view.jpg), [filtered](after-filtered.jpg), [NeuPI page](detail-neupi.jpg), [NeuPI page, mobile dark](detail-neupi-mobile-dark.jpg). These are the built pages, not mockups. The footer bar across full-page captures is the site's fixed footer.

## Inventory of verified resources

Every external link in the catalog returned HTTP 200 on 2 December 2026 (26 of 26, `bin/validate_projects.rb --links`).

| Project                          | Status                   | Resources beyond the paper                                               | License                                                                                         |
| -------------------------------- | ------------------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| NeuPI                            | Improved                 | Docs, code, quick start, PyPI, Zenodo                                    | MIT                                                                                             |
| CaptainCook4D                    | Improved                 | Downloader, website, annotations, three kinds of code repositories, demo | Apache-2.0, as in the software repositories; the annotations repository has an MIT LICENSE file |
| Neural Dual Bounds               | Retained, metadata added | Interactive page. No public code found                                   | Not stated                                                                                      |
| CoLa-VAE                         | Improved                 | Code, quick start                                                        | MIT on the page; LICENSE file not yet on GitHub                                                 |
| L2C                              | Improved                 | Code, demo, experiment commands                                          | MIT                                                                                             |
| SINE                             | Improved                 | Code, NeuPI library, experiment commands                                 | MIT on the page; LICENSE file not yet on GitHub                                                 |
| SS-CMPE                          | Improved                 | Code, NeuPI library, two experiment guides                               | MIT on the page; LICENSE file not yet on GitHub                                                 |
| DDN                              | Improved                 | Code, demo, two experiment guides                                        | MIT                                                                                             |
| ITSELF and GUIDE                 | New, detail page         | Implementation in NeuPI, NeuPI library, quick start, demo                | MIT (NeuPI)                                                                                     |
| SSMP                             | New, detail page         | Implementation in NeuPI, NeuPI library, demo                             | MIT (NeuPI)                                                                                     |
| RELINK                           | New, card only           | Demo                                                                     | Not applicable                                                                                  |
| Human-in-the-Loop Feedback, VLMs | New, card only           | Results explorer                                                         | Not applicable                                                                                  |

No existing project was removed.

### Excluded candidates

| Candidate                                                                             | Reason                                                                                                                                |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| LEAP, BEACON, Learning to Bound (L2B)                                                 | No public code or demo found. Guessed repository names for LEAP and BEACON returned 404. A repository under another name is possible. |
| TiiS 2023 explainable activity recognition, IEEE VR 2024, IJCNN 2020                  | Publication only                                                                                                                      |
| Coursework repositories and `ptg-particle-filtering` in the `Shivvrat` GitHub account | No established link to a lab publication                                                                                              |
| CaptainCook4D `multi_step_localization` as a card link                                | Its README only says the code is under development. It stays linked on the detail page, as before.                                    |

## Corrections to existing pages

- **SS-CMPE**: the two experiment folders were described the wrong way round, copied from the upstream README. Setup steps used a `requirements.txt` that is not in the repository; removed. Literal `\le` replaced with ≤.
- **SINE**: removed a pip fallback that used a missing `requirements.txt`.
- **L2C**: MPE is now defined over the query variables. Removed "junction tree" and "cyclic" claims that the paper does not contain. Supervision now described as coming from an oracle solver, as in the paper.
- **DDN**: training loss and conditional distribution now match the paper. Removed the implication that pretrained DDN weights are provided. The description was blank. Fixed inline math that did not render.
- **CoLa-VAE**: removed framing that had no source and tightened claims to the abstract. Noted that the script is in `src/`.
- **NeuPI**: ITSELF expansion now matches the paper. Added `GUIDETrainer`, supported models and limits, `pip install`, and the README example. Replaced an older class name.
- **CaptainCook4D**: removed the "under construction" line, duplicated badges, and the hand-written BibTeX; the citation now comes from `papers.bib`. Added a quick start.

An independent read-only review then compared the project entries with the papers and READMEs and reported 10 contradictions and 7 unsupported statements, most of them in older text. I checked the main ones against the sources and corrected all 17. Examples: the SINE hybrid keeps the better of two solutions, the DDN results now state four of six datasets, and the SS-CMPE page says that its `datasets.zip` is missing upstream. The review did not read source code, or the full CoLa-VAE and TiiS papers (abstracts only).

### Second check

Two further read-only reviews covered CaptainCook4D and Neural Dual Bounds. I checked the other entries against the papers, current READMEs, and, for NeuPI and SINE, the source code. Corrected:

- **CaptainCook4D**: fine-grained annotations cover 20% of the data; the abstract is the published one; two merged release entries are separate again; the IRB approved the protocol; HoloLens streams are missing for part of the recordings; "Baselines" instead of "Baseline Results"; current repository links; spelling. The garlic-clove counts stay as they were on the page and in the README (4, 1, 1), as decided; the paper says 1, 1, 3.
- **Neural Dual Bounds**: 14 table cells and the matching chart data had lost the minus sign of near-zero effects. The signs now come from the paper's Table 31 and Table 33 by script, which also confirmed every other value in those cells. A chart dot with median zero no longer counts as a win for zero initialization. Several statements are now scoped as in the paper.
- **SINE**: `--pgm` takes `bn`, `mn_pairwise`, or `mn_higher_order`.
- **NeuPI and SS-CMPE**: NeuPI 1.5.0 has no constrained loss, although its README lists constrained MPE. Both pages say so.

RELINK demo: the win counts (464, 462, 462, and 456 of 480), the 20 datasets, the 100,000 simulations, and the 15% figure match the paper. The paper's own text says "at least 90%" where the demo says 95%; 456 of 480 is 95%.

The "292 of 30,709 submissions" figure on the Neural Dual Bounds page comes from an email to the author and stays.

### Detail pages for ITSELF and GUIDE, and SSMP

Both pages were written from the full papers (NeurIPS 2024 and AAAI 2024) and the NeuPI 1.5.0 source and README. Result counts come from Figure 3 and Table 1, read from the rendered PDF pages. The code was read, not run. Left out on purpose:

- The NeurIPS text says GUIDE + ITSELF wins "in almost two-thirds" of the circuit cases, but Figure 3a shows 94 to 115 of 120. The page gives the figure's counts.
- Appendix A.1 gives 4800 variables and 1600 factors for the 40x40 grids, which looks swapped. The page gives no size.

An independent read-only review of both pages found no wrong number, formula, or code line. It reported omissions and loose wording, which are corrected.

Open, for the authors:

- The inference benchmark demo on the Research page (9.870 µs, 784 ms, 2.703 s): the review did not find these figures in the SSMP paper or in the pages of the NeurIPS paper it read.
- Neural Dual Bounds: the paper gives two different instance counts for the 56% gate rate, and its text and tables disagree on the network input.
- CaptainCook4D review scores, checkpoints, and consent rest on the README. The paper's appendix is not in the local PDF.
- CoLa-VAE and TiiS 2026 were checked against abstracts and README only.

## Reference sites

Read with a web-fetch agent; the interpretation is mine.

| Website                   | Effective design pattern                                            | User benefit                                         | Applicability to ARIA Lab                         | Proposed adaptation                                     |
| ------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------- |
| Google DeepMind Projects  | Same image, name, sentence, and one action on every card            | Fast visual scan                                     | High, but it hides which resources exist          | Uniform cards, with the resource links on the card      |
| Google Research Resources | Groups by artifact type with a jump list and verb-led actions       | Visitors start from what they need                   | High                                              | Type buttons with counts at the top                     |
| Ai2 (models, data, docs)  | "Try it" beside "explore"; descriptions state scale and purpose     | Reader knows what they get before clicking           | High for the dataset and library                  | Scale in the CaptainCook4D description; demo links      |
| Hugging Face Hub          | Combinable filters, compact metadata rows, typed cross-links        | Narrowing by task and type; links in both directions | High for filters; popularity sorting does not fit | Type, area, task filters; list view; no star sorting    |
| SNAP                      | Persistent main, download, documentation links and a citing section | Direct access and correct citation                   | High                                              | Resource links and Cite on every card; experiment links |

## Layout decision

Scores from 1 to 10 are my judgment, not user research. All three were assessed as designs; only C was built.

| Criterion                       | Weight | A: Visual showcase | B: Directory | C: Hybrid |
| ------------------------------- | -----: | -----------------: | -----------: | --------: |
| Speed of access to resources    |     25 |                  6 |            9 |         9 |
| Discoverability                 |     20 |                  5 |            9 |         9 |
| Visual quality                  |     15 |                  9 |            5 |         8 |
| Technical clarity               |     15 |                  6 |            8 |         8 |
| Scalability and maintainability |     10 |                  7 |            8 |         8 |
| Mobile and accessibility        |     10 |                  8 |            8 |         8 |
| Performance                     |      5 |                  7 |           10 |         9 |
| **Weighted total**              |    100 |           **6.60** |     **8.20** |  **8.60** |

**C was chosen.** B is nearly as fast but loses the figures that help people recognize a method. C offers B as its list view.

One deviation from the suggested order: search and filters sit above the Featured row, so they are on the first screen. Each project appears once: the featured three are not repeated below, and the row merges into one list while filtering, sorting, or in list view.

## Architecture

- One file per project in `_projects/`, with type, task, and link vocabularies in `_data/project_taxonomy.yml`. Research areas come from the synced `publication_tags.yml`; titles, venues, honors, PDFs, and BibTeX come from `papers.bib` by key, so nothing about a paper is typed twice.
- "Interactive demos" and "Experiment guides" are derived from links, so they cannot go stale.
- Search and filters are plain JavaScript over markup already in the page. The catalog code calls no external service. Analytics, fonts, and citation-badge scripts on the page come from the theme.
- New `_layouts/` and `_includes/` files go against the general "never create these here" rule in the site guide. You asked for reusable components, so they are documented as site-owned. They replace no theme file.

## Features by visitor journey

| Journey                    | What serves it                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| A. Has read our paper      | Search by title, acronym, or "NeurIPS 2026"; venue badges; direct code, paper, and Cite; related projects    |
| B. Has a problem to solve  | Task filter, task synonyms in search, one-sentence descriptions                                              |
| C. Wants a library         | Type button; NeuPI page with tasks, frameworks, requirements, license, install command, example, and methods |
| D. Reproducing results     | Experiment guides type; links to the exact README section or guide                                           |
| E. Student or collaborator | Featured row, research-area links in both directions, recent-paper sorting                                   |

## Validation

Environment: production Jekyll build in a throwaway `amirpourmand/al-folio` container, and Chromium headless through Playwright on macOS. Safari and Firefox were not tested, nor was a screen reader.

| Check                                                 | Result                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Clean production build                                | Passed, no Liquid errors                                                                         |
| Browser test script (scratch, not in the repository)  | 82 passed, 0 failed, 0 skipped                                                                   |
| `npm run lint:projects`                               | 12 projects, 0 errors, 0 warnings. A copy with four planted errors failed with all four reported |
| `ruby bin/validate_projects.rb --links`               | 26 of 26 links returned 200                                                                      |
| Internal links and anchors on 14 pages                | All resolve                                                                                      |
| `npm run lint:prettier`                               | Passed                                                                                           |
| `npm run lint:style-contract`                         | Fails for `_includes` and `_layouts` only, as documented for this site                           |
| `al-folio upgrade overrides audit`                    | Four existing overrides, all acknowledged; none added                                            |
| Widths 320, 390, 768, 1024, 1440 on seven page views  | No horizontal overflow                                                                           |
| Text contrast, light and dark, catalog and NeuPI page | Nothing below 4.5:1 in my own check (code blocks and tables not measured). No axe run            |
| Layout shift                                          | 0.07 on the default page, from the web font loading; about 0 for a filtered link                 |
| Console errors                                        | None                                                                                             |
| Without JavaScript                                    | All 12 projects and links shown; toolbar hidden                                                  |

The browser script covers search, combined filters, projects in several areas or types, counts, sorting, empty state and reset, URL state, back and forward, deep links, copy buttons, redirects, demo links, and keyboard use of the type filter.

### Usability tasks

I ran these as scripted or manual checks. No outside visitors were tested.

| Task                      | Before                              | After                                                        | Met                                                     |
| ------------------------- | ----------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| Find a known algorithm    | Scan the page                       | Search `L2C` returns only L2C                                | Yes                                                     |
| Find one without its name | Scan the page                       | `influence maximization` returns RELINK                      | Yes                                                     |
| Reach the code            | 2 clicks                            | 1 click for the nine projects with public code               | Yes                                                     |
| Read the paper            | 2 clicks                            | 1 click                                                      | Yes                                                     |
| Find a dataset            | Heading on page                     | Datasets button                                              | Yes                                                     |
| Library documentation     | 2 clicks                            | 1 click                                                      | Yes                                                     |
| Reproduce an experiment   | Read each page                      | Experiment guides button lists 4 projects                    | Yes                                                     |
| Cite                      | Open page, select text              | 1 click                                                      | Yes                                                     |
| Related work              | Not available                       | Detail pages list related projects where the link is sourced | Partly: CaptainCook4D, CoLa-VAE, DDN, and L2C have none |
| Share                     | Project page URL                    | Project URL, card link, or filtered URL                      | Yes                                                     |
| Mobile                    | No overflow                         | Same tasks, no overflow                                      | Yes                                                     |
| Add a project             | Metadata plus hand-written sections | One file, checked by the validator                           | Yes                                                     |

Example queries from the brief: `MPE` gives 7 projects, `MAP inference` 8, `reinforcement learning` 1 (RELINK), `procedural error recognition` 1 (CaptainCook4D), `PyTorch` 7, `NeurIPS 2026` 1 (Neural Dual Bounds), `NeuPI` 5 (NeuPI and the four solvers that link to it).

## Files

**Created:** `_data/project_taxonomy.yml`; `_layouts/project.liquid`, `_layouts/project_pub.liquid`; `_includes/projects/` (catalog, card, figure, links, types, pub_index, pub_lookup); `_projects/{itself,ssmp,relink,vlm-feedback}.md`; `assets/css/project-catalog.css`; `assets/js/{project-catalog,open-linked-demo}.js`; `assets/img/projects/captaincook4d/error-categories.jpg` (a still from the existing GIF); `bin/validate_projects.rb`; `docs/PROJECT-CATALOG.md`; this folder.

**Modified:** `_pages/projects.md`, `_pages/research.md` (one script tag, two project links), `_includes/research_pillar_bar.liquid` (link to the filtered catalog), the eight existing `_projects/*.md` (Neural Dual Bounds: also `_data/neural_dual_bounds.json` and `assets/js/neural-dual-bounds.js`), `package.json`, `docs/README.md`.

**In other repositories:** hub `AGENTS.md`, `docs/submodules/lab-site.md`, and the `manage-research-project-page` skill; `arya-academic-data/docs/manual-updates-lab-site.md`. For the two new detail pages: the `website` field of both papers in `publications.bib`, the two generated bibliographies, and links on the Research and Software pages of `shivvrat.github.io`.

## Deferred, in priority order

1. **LICENSE files for SINE, SS-CMPE, and CoLa-VAE.** The pages state MIT, as decided. The files must be added on GitHub before the site is deployed.
2. **Detail pages for the two card-only projects**: RELINK and Human-in-the-Loop Feedback for VLMs.
3. **The browser checks as a repository test.** They need a served build and fit better with the visual tests in CI.
4. **Structured data (JSON-LD), fuzzy search, more filters, release and star information.** Little value at 12 projects.

Decided against: `website` links for RELINK and TiiS, and upstream README fixes. Done: the `manage-research-project-page` skill now matches the catalog.
