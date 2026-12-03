---
name: audit-lab-website
description: Perform an independent, read-only audit of the whole ARIA Research Lab website - science, publications, demos, people, funding, recruiting, links, browser behavior, accessibility, privacy, and release readiness. Use when asked to audit, review, or assess the release readiness of the lab website. For migration or override drift use al-folio-v1-migration.
---

# Audit Lab Website

Read-only unless the user authorizes fixes. Do not commit, push, or deploy. Treat uncommitted changes as user work.

## Procedure

This repository is normally a submodule of the academic hub, which owns the full procedure. Follow these files there, and do not restate them:

1. `../../.agents/skills/verify-research-pages/SKILL.md` (gates for the Research and Software pages)
2. `../../.agents/skills/verify-research-pages/references/website-audit.md` (rules, stages A to G, severity, score)
3. `../../.agents/skills/verify-research-pages/references/website-audit-templates.md` (reports)

If the hub is not available, say so, run the checks below, and mark facts that need `arya-academic-data` or the paper PDFs of the personal site as UNVERIFIED.

Reports go in `bugs-and-improvements/website-audit/` (gitignored), with IDs `AUD-`. Read the earlier findings first: keep their IDs, and do not reopen findings that the owner accepted, except for new evidence of a P0 or P1.

Finish in the conversation with the fix table: **#, Why, Current, Updated** ("Fix table" in the templates), one priority at a time, highest first. Give the exact current and replacement text, so that the owner can answer with numbers. Without evidence for a new value, ask in the Updated column. Apply only the numbers that the owner names.

## Checks for this site

- **Commands:** the "Validated local command set" in `AGENTS.md`. `npm run lint:style-contract` always reports `_includes` and `_layouts`. Include the deployment's PurgeCSS step, and confirm that no class that a page uses was removed.
- **Recruiting:** the start terms are not in the past, and the banner, home, people, and hiring pages agree. Number of funded positions, funding type, self-funded applicants, and citizenship do not contradict each other between table, FAQ, text, and front matter.
- **Sponsors:** award numbers, not solicitation numbers; every logo links to the right agency or program; no role label repeats its heading; current support and prior graduate contributions are separate.
- **People:** nobody appears without the opt-in described in the hub's data-entry rules. Student status, end year, and first position come from a record, never from inference.
- **Papers:** one venue style, `Name (Venue Year)`. The same paper uses the same publisher link or DOI on the home page, news, Research pages, and project pages. Buttons next to a paper belong to that paper.
- **Template leftovers:** link titles such as "Github username", empty configuration values that leave stray spaces, demo posts, placeholder text, and headings that a screen reader reads twice (logo alternative text plus title).
- **Contact:** address, email, and interest form work and agree on every page.
- **Themes:** light and dark.
