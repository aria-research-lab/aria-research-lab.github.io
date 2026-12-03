# Project Catalog

How the [Software & Research Artifacts page](https://aria-research-lab.github.io/projects/) works, and how to change it. Adding a project is a metadata edit: one file in `_projects/`, no HTML.

| File                                                             | Role                                                                                                |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `_projects/<name>.md`                                            | One project: front matter for the card and facts, Markdown body for the detail page                 |
| `_data/project_taxonomy.yml`                                     | Types, resources, tasks, relation kinds, link kinds, example searches                               |
| `_data/publication_tags.yml` (synced, do not edit)               | Research areas (`research_pillar`)                                                                  |
| `_bibliography/papers.bib` (synced, do not edit)                 | Titles, venues, years, honors, PDFs, and BibTeX, looked up by key                                   |
| `_layouts/project.liquid`                                        | Detail page: header, links, facts, publications, citation, related projects                         |
| `_includes/projects/`                                            | Catalog, card, figure, and link components; `pub_index` and `pub_lookup` read the bib               |
| `assets/js/project-catalog.js`, `assets/css/project-catalog.css` | Search, filters, sorting, views, copy buttons, and styles                                           |
| `_layouts/research_direction.liquid`, `_data/research.yml`       | Research pages that link to the catalog and host the demos; see [Research pages](RESEARCH-PAGES.md) |
| `bin/validate_projects.rb`                                       | Metadata, link, and built-site checks                                                               |
| `test/projects/`                                                 | Browser tests of search, filters, sharing, and layout                                               |

## What belongs in the catalog

Two separate questions describe an entry:

- **What it is** (`artifact_types`): a library, research algorithm, dataset, benchmark, utility, or interactive demo. Choose by scientific contribution, not by which links exist. An algorithm with a demo is an algorithm.
- **What is available** (`links`): the "Available" filter and the buttons come from the link kinds. Never set this by hand.

A library needs a code link, a dataset needs a dataset link, and a demo needs a demo link. List only links you have opened, and never private or unreleased work.

### Inclusion policy

The catalog is for things visitors can use or study, not a second publication list. Consider projects in this order:

1. Public software, method implementations, datasets, and benchmarks.
2. Interactive demos, dedicated technical pages, and material for reproducing results.
3. Paper-only research algorithms, selectively. Add one only if it is a named method by the lab, its paper is public, and it belongs to an existing research area. Other papers stay on the Publications page.

A research algorithm without a code link shows "No public code". That states the present only: do not write "coming soon", or otherwise suggest that code will be released. When code becomes public, add the link and the label disappears.

## Add a project

1. Create `_projects/<name>.md`. The file name sets the URL, `/projects/<name>/`.
2. Fill in the front matter, then write the body (motivation, method, quick start). Do not repeat links, publications, or the citation in the body; the layout adds them.
3. Run the [checks](#checks).

```yaml
---
layout: project
project_id: my-project # stable; also the /projects/#my-project link
title: MyProject
subtitle: What the name stands for, or the paper title
seo: { title: "MyProject: A Longer Title for Search Engines" } # optional
description: One or two sentences for the card and search engines.
img: assets/img/publication_preview/my_project.png # optional; without it the card shows an icon
img_alt: What the figure shows
importance: 13 # recommended order, lowest first
featured: 4 # optional; order in the Featured row
research_areas: [Neural Combinatorial Optimization] # exact research_pillar names
artifact_types: [algorithm] # slugs from project_taxonomy.yml
tasks: [mpe] # slugs from project_taxonomy.yml
publications: [bibkey2026] # papers.bib keys; the first supplies Paper and Cite
frameworks: [PyTorch] # optional
search_terms: [other names, keywords] # optional; searched, never shown
license: MIT # optional; same as the software repository's license
requirements: Python 3.10 # optional
links: # optional for a research algorithm
  - { kind: code, url: "https://github.com/org/repo" }
  - { kind: demo, url: "/research/#my-demo", label: Walkthrough }
relations: # optional; kinds are in project_taxonomy.yml
  - { kind: implemented_in, id: neupi, note: MyClass }
  - { kind: extends, id: l2c, note: what changed }
---
```

Link to the most specific page that exists: the API entry or walkthrough of this method, not a documentation home page.

State a relation only when a paper, the code, or the documentation supports it, never because two projects share keywords. The other project's page shows the inverse ("Implements", "Extended by") automatically.

Say exactly how much of a paper a library covers:

- `implemented_in`: the library has the whole method (ITSELF in NeuPI).
- `partly_in`: it has some of the paper's methods. The `note` says which, and what is missing (SINE's discretization, not its embedding).
- `components_in`: it has the surrounding parts, but not the paper's contribution. The `note` is required here too (SS-CMPE without the constrained losses).

Less common fields:

- `{ kind: library, url: "https://neupi.readthedocs.io/en/latest/" }` adds the "NeuPI library" button. Use it for papers whose `papers.bib` entry has that `library` field. It opens the library; `code` and `docs` open this method's own code and documentation. With `partly_in` or `components_in`, add a `label` such as `NeuPI library (discretization)`, which the detail page shows.
- `detail_only: true` on a link shows it only on the detail page. Cards also show just the first link of each kind.
- `citation_bibtex` replaces the primary paper's BibTeX, for software with its own citation. `citation_note` adds a sentence above it.
- `show_figure: false` hides the header figure on the detail page when the body already shows it.

## Entries without a detail page

Add `redirect: /projects/#<project_id>` and `sitemap: false`, and leave the body empty. The card then says "Publication details" instead of "Project details", and its title opens the paper's entry on the Publications page. `/projects/<name>/` forwards to the card. Use this until there is enough verified content for a page.

## Pages with their own design

`neural-dual-bounds.md` uses `layout: page` and its own markup. It still needs the catalog front matter so that its card, filters, and search work.

## Feature, reorder, categorize, or remove

- **Feature**: set `featured: <order>`. Three fit in one row on a desktop screen. Remove the line to stop featuring a project.
- **Reorder**: change `importance`.
- **Categorize**: edit `research_areas`, `artifact_types`, or `tasks`. A project can have several of each and still appears once. Research areas should match the `tags` of its publications.
- **Add a type, task, or link kind**: add it to `_data/project_taxonomy.yml`. Types with no projects stay hidden.
- **Buttons**: each type has `primary` link kinds in the taxonomy. A project shows those first and emphasized when it has them; the rest follow in the order listed. "Paper" becomes "Papers" when a project has several, and opens the list on its page.
- **Figures**: cards show a thumbnail, and large figures for featured projects on screens of 1200px and wider. Featured cards use a wide frame, so choose a wide figure for them. Clicking one enlarges it. The same image is used for social sharing unless `og_image` is set.
- **Remove**: delete the file, then remove its id from `relations` elsewhere (the validator lists them) and its URL from the Research and About pages, both websites, and `publications.bib`.

## Checks

```bash
npm run lint:projects                        # metadata, files, publications, relations (offline)
ruby bin/validate_projects.rb --links        # also every external link in the front matter, with its #section
npx prettier --check _projects

JEKYLL_ENV=production bundle exec jekyll build
ruby bin/validate_projects.rb --site _site   # built pages: internal links, canonical and social metadata, counts, no localhost URLs
npm run test:projects                        # browser tests of the same build
```

- `--links` reports 401, 403, and 429 as "check by hand", because those sites refuse automated requests. Any other failure is an error. Links written in a page's body are not requested; open them yourself.
- `test:projects` needs `npx playwright install chromium` once, or `CHROMIUM_PATH=<browser>`. `SITE_DIR=<folder>` tests another build.
- The tests read counts and expected filter results from the page, so a new project normally needs no test change. If a new project should change the results of a listed search, edit `queries` in `test/projects/catalog.spec.js`.
- `.github/workflows/project-catalog.yml` runs all of these except `--links` and Prettier, after the same CSS purge as the deployment. It does not block deployment.

## Shareable URLs

`/projects/?type=algorithm&has=code,demo&area=<area-slug>&task=<slug>&q=<text>&sort=recent|name&view=list` combines freely, and `/projects/#<project_id>` opens one card. Values in `has` must all be present. Unknown values are ignored. Back and forward work.

The number on a type or resource is how many projects choosing it would show, with the search and the other filters as they are. Task tags and example searches replace the current filters; links after "Research:" leave the page.

## Search

Every word must match somewhere in the name, paper titles, tasks and their `aliases`, `search_terms`, description, areas, available resources, frameworks, or venues. An exact project name comes first; then matches in the subtitle, paper titles, and tasks.

- Words of up to five letters match whole words when possible, so `map` does not match `mapping`.
- Hyphens and spaces do not matter (`warmstart`, `captain cook`).
- A year after a venue must match that venue's paper, as in `NeurIPS 2026`.
- A word of five letters or more that matches nothing is replaced by the closest known word, and the result count shows it.

Add a synonym to a task's `aliases` only if it is correct for every project with that task. Otherwise use the project's `search_terms`.

## Without JavaScript

The page lists every project with all links. Search, filters, and the copy buttons need JavaScript; Cite falls back to the entry on the Publications page.
