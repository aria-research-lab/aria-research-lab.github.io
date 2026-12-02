# Project Catalog

How the [Software & Research Artifacts page](https://aria-research-lab.github.io/projects/) works, and how to change it. Adding a project is a metadata edit: one file in `_projects/`, no HTML.

| File                                                                    | Role                                                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `_projects/<name>.md`                                                   | One project: front matter for the card and facts, Markdown body for the detail page   |
| `_data/project_taxonomy.yml`                                            | Artifact types, tasks, and link kinds (labels, icons, search aliases)                 |
| `_data/publication_tags.yml` (synced, do not edit)                      | Research areas (`research_pillar`)                                                    |
| `_bibliography/papers.bib` (synced, do not edit)                        | Titles, venues, years, honors, PDFs, and BibTeX, looked up by key                     |
| `_layouts/project.liquid`                                               | Detail page: header, links, facts, publications, citation, related projects           |
| `_includes/projects/`                                                   | Catalog, card, figure, and link components; `pub_index` and `pub_lookup` read the bib |
| `assets/js/project-catalog.js`, `assets/css/project-catalog.css`        | Search, filters, sorting, views, copy buttons, and styles                             |
| `_includes/research_pillar_bar.liquid`, `assets/js/open-linked-demo.js` | Research page link to the filtered catalog; opens a linked demo                       |
| `bin/validate_projects.rb`                                              | Metadata and link checks                                                              |

## What belongs in the catalog

An entry needs at least one public resource beyond a paper: code, data, documentation, or an interactive demo. Papers alone stay on the Publications page. List only links you have opened, and never private or unreleased work.

## Add a project

1. Create `_projects/<name>.md`. The file name sets the URL, `/projects/<name>/`.
2. Fill in the front matter, then write the body (motivation, method, quick start). Do not repeat links, publications, or the citation in the body; the layout adds them.
3. Run `npm run lint:projects`, then `ruby bin/validate_projects.rb --links`.
4. Run `npx prettier --check _projects` and build the site.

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
links: # the first one is the main button
  - { kind: code, url: "https://github.com/org/repo" }
  - { kind: demo, url: "/research/#my-demo", label: Walkthrough }
implemented_in: { id: neupi, note: MyClass } # optional
related: [{ id: l2c, note: why it is related }] # optional
---
```

Less common fields:

- `{ kind: library, url: "https://neupi.readthedocs.io/en/latest/" }` adds the "NeuPI library" button. Use it for papers whose `papers.bib` entry has that `library` field.
- `detail_only: true` on a link shows it only on the detail page. Cards also show just the first link of each kind.
- `citation_bibtex` replaces the primary paper's BibTeX, for software with its own citation. `citation_note` adds a sentence above it.
- `show_figure: false` hides the header figure on the detail page when the body already shows it.

## Entries without a detail page

Add `redirect: /projects/#<project_id>` and `sitemap: false`, and leave the body empty. The card title then opens the first link, and `/projects/<name>/` forwards to the card. Use this until there is enough verified content for a page.

## Pages with their own design

`neural-dual-bounds.md` uses `layout: page` and its own markup. It still needs the catalog front matter so that its card, filters, and search work.

## Feature, reorder, categorize, or remove

- **Feature**: set `featured: <order>`. Three fit in one row on a desktop screen. Remove the line to stop featuring a project.
- **Reorder**: change `importance`.
- **Categorize**: edit `research_areas`, `artifact_types`, or `tasks`. A project can have several of each and still appears once. Research areas should match the `tags` of its publications.
- **Add a type, task, or link kind**: add it to `_data/project_taxonomy.yml`. Types with no projects stay hidden.
- **Derived types**: "Interactive demos" and "Experiment guides" are not listed in `artifact_types`. A `demo` or `reproduce` link puts a project there.
- **Remove**: delete the file, then remove its id from `related` and `implemented_in` elsewhere (the validator lists them) and its URL from the Research and About pages, both websites, and `publications.bib`.

## Shareable URLs

`/projects/?type=dataset&area=<area-slug>&task=<slug>&q=<text>&sort=recent|name&view=list` combines freely, and `/projects/#<project_id>` opens one card. Unknown values are ignored. Back and forward work.

## Search

Every word must match somewhere in the name, description, paper titles, venues, areas, tasks, frameworks, or `search_terms`. Words of up to three letters match whole words when possible, so `map` does not match `mapping`. A year after a venue must match that venue's paper, as in `NeurIPS 2026`. Misspellings do not match.

## Without JavaScript

The page lists every project with all links. Search, filters, and the copy buttons need JavaScript; Cite falls back to the entry on the Publications page.
