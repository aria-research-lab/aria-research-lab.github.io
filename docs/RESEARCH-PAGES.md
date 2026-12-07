# Research Pages

How [Research](https://aria-research-lab.github.io/research/) works, and how to change it. `/research/` is a short overview. Each research direction has its own page with the details, and each interactive demo has its own page that direction pages load on request.

| File                                                                  | Role                                                                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `_data/research.yml`                                                  | Vision, directions, themes, relations, trajectories, current research, goals, paper notes, and demos |
| `_pages/research.md`                                                  | Overview page; its content comes from the data file                                                  |
| `_pages/research/<direction>.md`                                      | Narrative of one direction, in Markdown                                                              |
| `_pages/research/demos/<id>.md`                                       | Page of one interactive demo (front matter only)                                                     |
| `_layouts/research_direction.liquid`, `_layouts/research_demo.liquid` | Page frames: breadcrumb, table of contents, trajectory, outlook, resources, pager                    |
| `_includes/research/`                                                 | `overview`, `lead`, `papers`, `trajectory`, `demo`, `figure`, and `venue` components                 |
| `_includes/research-interactive-demos/`                               | The demos themselves                                                                                 |
| `assets/css/research.css`, `assets/js/research.js`                    | Styles; old links, on-demand demos, navigation, failed figures                                       |
| `bin/validate_research.rb` (`npm run lint:research`)                  | Checks keys, pages, headings, anchors, direction figures, and demos                                  |

Titles, venues, years, paper and code links, and awards are read from the synced `_bibliography/papers.bib`. Never repeat them in the data file, except for the optional `website`, `certificate`, and `details` of a paper and the source named in `evidence`. Direction names are the research pillars in the synced `_data/publication_tags.yml`.

## What may be published

- Published or already announced work only. Do not describe unpublished methods, results, collaborations, or funding.
- No hallucinations. Every statement about a paper, in prose, captions, and demo labels, needs a passage in that paper; with only an abstract at hand, claim no more than the abstract. Every statement about current work or goals needs a public lab page or the lab director's confirmation.
- No open questions, future work, or project ideas, even when a paper states them. `npm run lint:research` rejects an `open` field. Keep limits that a claim needs to be accurate (for example "for repeated queries on a fixed join graph") in `note` or `details`.
- `builds` is only for a relation the paper states. Neighbors in a track are ordered by time and need not build on each other.
- In `relations`, use `kind: documented` only with `papers` that show the relation. Everything else is `conceptual`. Pages show "Representative contributions" for the first and "Shared methodological principle" for the second.
- State what a guarantee covers: deterministic or calibrated, each search node or the whole search. Avoid "all", "always", and "every" unless the papers cover every case.
- Write "neuro-symbolic" with a hyphen in visible text, as in the research pillar. Web addresses and `keywords` may keep "neurosymbolic". Spell out an abbreviation at its first use.
- Current research (the overview's "Current research focus" and a direction's `current` field) covers only work that the lab director has confirmed or that the lab already calls current in public. A past paper or a recruitment page alone does not make a topic current. Set `current: false` on a subdirection to list it as "Also studied".
- New directions and new `current` or `goal` text need the lab director's approval. Leave a field out until then; the page leaves out empty parts.

## Structure of a direction page

The Markdown page holds the introduction, `{% include research/lead.liquid %}`, and the lines of work. The layout adds everything else from the data file.

1. **Top:** direction name, question, introduction, then the lines of work with selected papers and the main figure (`figure`, or `figure.video`). Do not repeat the main figure further down.
2. **Lines of work:** each has a question in italics and the paragraphs **Challenge.**, **Approach.**, and **Established.** (use **Reported so far.** when there is only a preprint), then papers and demos. Use `### ` headings and a `threads` list when a subdirection has several lines of work. Do not retell papers here; their notes do that.
3. **Research trajectory:** only if `tracks` exists. Leave `tracks` out when no track has two papers.
4. **Current research and long-term goal:** `current` and `goal`, each optional.
5. **Resources and opportunities:** topics, artifacts (`research_areas` in `_projects/`), demos, student links (`opportunities`), and collaboration. Student links belong only here. Explain an artifact that belongs to another direction with `artifact_notes`.

## Add a publication

1. Add it through `arya-academic-data` and run the hub sync, so that it is in `_bibliography/papers.bib`.
2. Add an entry under `papers` in `_data/research.yml` with `name`, `step` (one line), and `note` (two or three sentences). Optional: `details`, `builds`, `website`, `certificate`, `descriptive: true` (the name is not a method or dataset name), and `earlier` (keys of earlier versions, shown inside the entry of the full paper).
3. Add its key to a `papers.liquid` include on the direction page: full papers first, newest first, then workshop papers and preprints, which are shown less prominently.
4. Add its key to a track (a milestone) if the direction has tracks, to `papers` of its subdirection or thread if the top of the page should link to it, and to `featured` if it should be one of the one to four papers on the overview.
5. Reread the direction's question, agenda, and page introduction, and revise them if the paper adds a problem, method, or task they do not cover.

The overview's "Recent research contributions" line updates itself. It and every other list take the status from the bibliography: preprints and workshop papers are labeled, and `status = {accepted}` adds "accepted". No other status is shown.

## Change a question, theme, or direction

- Question, short agenda (50 to 80 words), `tab` (one word for the bar that follows scrolling), figure, and subdirections: the entry under `directions`.
- A direction's question, agenda, and page introduction summarize every paper in `_bibliography/papers.bib` whose `tags` map to its pillar (`research_pillar` in the synced `_data/publication_tags.yml`), not only the featured papers or one project.
- Each subdirection name must be a `## ` heading on the direction page. Old links such as `/research/#computational-biology` depend on these names.
- Current research and long-term goal: `current` and `goal` under `directions`.
- New direction, after approval: add the tag and pillar in `arya-academic-data` (`tags.yaml`), sync, add an entry under `directions`, and create `_pages/research/<slug>.md`. The agenda map has four columns (`.rs-map-grid`).

## Add an interactive demo

1. Create `_includes/research-interactive-demos/<file>.html` with one `<details class="interactive-demo-wrapper" id="<anchor>" markdown="0">` and one inline classic script (no `src`, no `type`). The script must also run when the page has already loaded (check `document.readyState`).
2. Add an entry under `demos` in `_data/research.yml`. `evidence` must tell visitors whether they see published results, dataset recordings, or a conceptual or synthetic example. List the keys of the papers it shows under `papers`: the next hub `sync --write` adds a Interactive button for each of them on the publications pages of this site and the personal site.
3. Create `_pages/research/demos/<id>.md` like the others.
4. Put `{% include research/demo.liquid id="<id>" %}` on the direction page, below the papers it belongs to.

Visitors see these as "interactives", never "demos": many show published results or toy examples rather than a working system. Use "Interactive" (plural "Interactives") in titles, badges, buttons, and descriptions. The `demos` key, `/research/demos/<id>/` URLs, file names, and CSS classes keep their names so links do not break.

Link to a demo as `/research/#<anchor>` or `/research/<direction>/#<anchor>`. Both open it. Without JavaScript, "Open interactive" is a normal link to `/research/demos/<id>/`. Demos are never loaded before a visitor asks for them.

## Checks

```bash
npm run lint:research
npx prettier --check _pages/research _includes/research _data/research.yml docs/RESEARCH-PAGES.md
```

Then build the site and look at the changed pages in light and dark mode, on a wide and a narrow screen. Check that the table of contents marks the right section at the start, at the end, and after a click.
