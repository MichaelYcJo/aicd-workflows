# Implementation Plan: the landing says one thing in its own words

## Technical context

The tree as read at `b3088b9`.

The site is the Astro project under `site/`, described in `site/README.md`. The work builds on these files:

- `site/src/lib/spec.ts`, which imports both specification files and reads them at build time, and `site/src/content/page.ts`, which names what each part reads. What they render and what produces the issue's symptom are `frame/design.md` *Grounding*, the paragraph on what produces the symptom.
- `site/src/i18n/ui.ts`, the site's own copy, one object per language, typed by one `Strings` interface, so both languages change in the same commit.
- `site/src/components/`, the page's sections, with `Home.astro` setting their order and the navigation's links.
- `site/test/` (the unit suite) and `site/e2e/site.spec.ts` (the end-to-end suite on the built site).
- The guard that stays, and what the issue's draft does against it: `frame/design.md` *Grounding*, the draft copy and the guard.
- The headings the landing can link and why the Korean names row is found by its first cell: `frame/design.md` *Grounding*, the headings and their anchors.
- The checks a phase's commit meets, and why the built-page case cannot be a unit case: `frame/design.md` *Grounding*, the checks that read the whole site.

## Alternatives considered

| Approach | Failure scenario | Verdict |
|---|---|---|
| The landing writes its own copy from the specification and renders none of its sentences | A change of meaning in the specification, such as who merges, fails no build, and the page says the old thing until a person rereads the copy. | chosen: the owner's decision of 2026-12-17 (issue #20 *Decided in the batch of 2026-12-17*). `site/copy.md` says who rereads the copy and how (*Scope* item 1). |
| Keep rendering the parts the issue does not name | The owner replaced that answer on learning what it kept: the specification stays stiff for a person, whoever writes it. | rejected, on the owner's decision. |
| Keep the reader, narrowed to the title and the headings the landing links (*Scope* items 4 to 6) | A specification edit that renames a linked heading fails the build until `page.ts` follows; Pages keeps serving the last deployment meanwhile. | chosen. The premise that keeps the structure was checked: the issue's third *Done when* item asks the tests to guard the method's name and the anchors, and an anchor GitHub draws is computed from the heading's text, which only a reader of the file has (`site/test/spec.test.ts` *the anchors are the specification's own*). |
| Replace the reader with literal links in `page.ts` and no import of `spec/` | A renamed heading leaves a dead anchor with every check green: `linkinator` requests no external URL (`frame/design.md` *Grounding*, the checks). The name and the anchors are then tied to nothing. | rejected. |
| Literal links in `page.ts`, with a unit case that reads the specification and checks each anchor | Pages runs the build alone, not the tests, so a push that skips the pull request check deploys the dead anchor. The build-time reader refuses it at Pages too. | rejected. |
| The method's name filled from the specification's title wherever the landing names it, with no literal in `ui.ts` (H3) | A Korean particle after the name is written for the name of the day. `IADD` and `AICD` both end in the sound that takes 는, 가 and 를, so the draft's particles hold for either; a later name that ends otherwise needs a person to reread those lines, which `site/copy.md` says. | chosen: the names agree in either merge order with #19, and #19's site work shrinks to the headings and the file paths (*Overlap with the release*). |
| The name written in `ui.ts`, with a unit case that it equals the title's acronym | The item that merges second rewrites every line naming the method in both languages, and the case fails until it does. | rejected. |
| The draft's AICD written in `ui.ts` as it stands | If this work merges before #19, the page says AICD over a specification titled IADD, and the names disagree on `main`. | rejected. |
| The copy document at `site/copy.md`, linked from `site/README.md` | A person who opens `site/README.md` for the build first may not follow the link; the README's sentence says to read it before changing the copy. | chosen: one file whose only subject is how the copy is written, beside the README that a person opens first. |
| The copy document as a section of `site/README.md` | The README covers the commands, the deploy and where to change what; the rules of writing double its length and are read by another reader. | rejected. |
| The copy document under `site/src/` | Astro builds `src/`, and a Markdown file under `src/pages/` becomes a page. | rejected. |
| The products in a module of their own, `site/src/content/products.ts` (H5) | A product added to the specification's §8 does not appear on the landing until a person adds it, as `site/copy.md` says of every change of meaning. | chosen: one source of each product's name and link for both languages. |
| The products in `page.ts` | `page.ts` answers for the ties to the specification, and the products' links are no longer one. | rejected. |
| The products read from §8's table, as today | It keeps a tie the issue does not list, and the harness cell is product-speak the issue's item 3 quotes. | rejected. |
| The products' links in `ui.ts`, per language | Each link is stated twice, once per language, and the two can drift. | rejected. |
| The guard as it stands, and the copy rewording the two phrases it refuses (`frame/design.md` *Grounding*, the draft) | The hero's line under the buttons departs from the draft's words in both languages, and the Korean products line too. | chosen: the issue keeps the guard. The owner's look decides the words (`frame/questions.md` Q1). |
| The guard narrowed to leave §8's harness cells out, as it leaves the names out | A harness cell is a phrase of the specification, and the issue says the guard stays. | rejected, and offered to the owner as an option of Q1. |
| The built-page case in the end-to-end suite, which runs on the built `dist/` | It costs one page load per language on each run. | chosen: `verify` runs the unit suite before the build. |
| The built-page case in the unit suite, reading `dist/` | It reads the last build, or none on a clean checkout, since the unit suite runs before the build (`frame/design.md` *Grounding*, the checks). | rejected. |
| The link to the states' definitions found by the names row's first cell, as `rowOf` finds it today | A change of the row's first cell fails the build until `rows.states` follows (H4). | chosen: the Korean heading over the names table matches two headings by title (`frame/design.md` *Grounding*, the anchors). |
| The link to the states' definitions found by the heading *The names* and `이름` | The Korean lookup matches two headings, and the build fails at once. | rejected. |
| The problem section as a new module, `site/src/components/Problem.astro`, taking the side-by-side from `Why.astro`, which goes | None in function. | chosen: the section is a subject of its own (`frame/design.md` *Scope* item 2). |
| `Why.astro` kept under its name, rewritten as the problem | `Home.astro` and the section's id name a section the page no longer has, and a reader looks for the problem under another name. | rejected. |
| The certified section's states written in `ui.ts`, names and lines | A change of the names row's states does not reach the timeline until a person rereads it. | chosen: the definitions are linked and not shown, and the draft names the commit's state in its own words. |
| The states' names read from the names row, with own lines | The names are the specification's vocabulary beside copy that uses its own, and the page mixes the two. | rejected. |
| `site/src/styles/tokens.css` kept whole | Tokens that no rule of the page uses stay in the file. | chosen: the file is meant to be imported whole by a sibling site (`site/README.md` *Where to change what*), and which tokens that site uses is not known here. |
| Tokens that only the removed parts used, removed | A sibling site that imports the file loses a token it uses. | rejected. |
| `remark-rehype` and `rehype-stringify` removed with `render` | None: only `render` imported them (`frame/design.md` *Grounding*). | chosen. |
| The phases as the copy document, then the top of the page, then the rest with the narrowed reader | The page between phases 2 and 3 holds new sections above old ones, which no reader sees outside the branch. | chosen: each phase leaves a page that builds and a suite that passes, and the copy document is written before the copy it governs. |
| One phase for the whole page | More than one crafter's spawn holds: every component, both languages, both suites and the reader at once. | rejected, on the orchestrator's judgment in `routing.md` *Why this way*. |
| A phase per language | The Korean page builds from the same `Strings` type, so a phase that writes English alone writes Korean lines that a later phase throws away. | rejected. |
| The names, exports and spellings that phase 2's build writes and phase 3's code uses: how a line of `ui.ts` takes the method's name, and what `products.ts` exports | | left to the build. Phase 3's builder stands on them, and reads them in `trail/phases/phase-2.md` under `## What this phase found`. |
| Each further place, outside those `frame/design.md` *Scope* item 11 and `## Removes` name, that states the rendering: a comment, a docstring, a test's title or a style rule's comment | | left to the build. The proofer stands on it, and reads each place the phase changed in that phase's `trail/phases/phase-N.md` under `## What this phase found`. No policy root exists, so none of these is a rule. |
| Each section's layout and sizes, the order of the parts inside it, the navigation's links, each section's id, whether a heading keeps two tones, and whether the timeline keeps its three state buttons | | left to the build. No program reads them, the cases that pin them are written in the phase that builds the section, and no later phase builds on a section's inside. |
| Every line of copy the draft does not give, the page's title and description among them, written by `site/copy.md` | | left to the build. No program reads their words, since the cases compare against `ui.ts`, and the owner reads them at the pull request with the rest of the copy (`frame/questions.md` Q1). |
| Each style rule of `site/src/styles/site.css` that matches no element of the new page, beyond those `## Removes` names | | left to the build. No program reads a rule that matches nothing, and nothing the page draws changes on either way. |
| The floor of the count in the case *the Korean copy*, and whether the cases of `count` and `listSeparator` stay with their helpers | | left to the build. The case still holds the absence of 당신 at any floor above zero, and a helper's case goes only with its last caller. |

## Phases

| Phase | Stands on | Delivers | Verified by | Status |
|---|---|---|---|---|
| 1 | nothing | A document in `site/`, `site/copy.md`, that states how the landing is written and where it links the specification, linked from the site's README as the first thing to read before changing the copy. `frame/design.md` *Scope* item 1; H1, H2. The README gains the link alone; its account of the build changes in phases 2 and 3. | `pnpm --dir site run test`, the unit suite, whose copied-sentence guard reads `site/copy.md`. The promise of the issue's first *Done when* item: a unit case that reads `site/README.md` in the tree and finds its link to `site/copy.md`, and the file there; the proofer reads `site/copy.md` against the issue's list. | 7ab87a1 |
| 2 | H1, H2 | The top of the page in its new form, in English and Korean by the copy document: the hero with the pull request mock and the method's name from the title, the problem with the side-by-side, and how it works in three steps. The hero's pill, the stat row, the strip, the seven-station diagram with its record viewer, the block on principle 1 and *Why* go, with their copy, styles, readers and cases. The logo takes the name from the title. `frame/design.md` *Scope* items 2, 3, 4, 7 and 10 for these sections, and item 11 for the README's lines on the stations, the diagram and *Why*'s tones; H5. The sections below the top keep their old form until phase 3. | `pnpm --dir site run check`; `pnpm --dir site run test`; `pnpm --dir site run build`; `pnpm --dir site run linkcheck`; `pnpm --dir site run test:e2e`, after the build, in Google Chrome. The real path for the issue's second and fifth *Done when* items, as far as this phase delivers them: an end-to-end case on the built `/` and `/ko/` that the hero, the problem and how it works stand first in that order, that the pull request mock and the side-by-side stand, that no stat row and no station stands, and that the hero's text holds the title's acronym. The owner's decision on the primary button (`frame/design.md` *User scenarios & acceptance*, the row on the primary button): an end-to-end case on the built `/` and `/ko/` that the hero's primary button reads "Read the specification" and "명세 읽기" and leads to the specification file of the page's language. | 761bcff |
| 3 | H1, H2, H3, H5 | The rest of the page and the narrowed reader: the certified section with the commit timeline, your part, the products, the FAQ and the footer, in English and Korean by the copy document; the comparison, the invariant and principle grids and the final call go; the page's title, description and footer line become own copy; the reader keeps only the method's name and the links; a check on the built pages that no sentence of the specification shows; the README and the workflow's comment say what the build reads now. `frame/design.md` *Scope* items 2 to 6 and 8 to 11 for these parts; H3, H4. | The suites of phase 2. The real path for each *Done when* item: the sections' order, an end-to-end case on the built `/` and `/ko/`; no sentence of the specification on the page, the built-page case of *Scope* item 9 and the copied-sentence guard on the tree; the ties, the cases of `site/test/spec.test.ts` reading both specification files in the tree; the copy document, phase 1's case; the visuals, an end-to-end case on the built pages; the copy, the owner's look at the pull request (`frame/questions.md` Q1); the broad gate, the orchestrator's run of the `Broad gate` key, which contract rule 2 gives it. | |

## Overlap with the release

Issue #19, read on 2026-12-17, had no pull request and no work-item directory, so it has no frame to read. Both items change the site.

| Work item | Where both change | Merges first | Grounds |
|---|---|---|---|
| #19, the rename to AICD | `site/src/content/page.ts` (the headings that hold `IADD`: §1, §3 and *What IADD asks of the person*, in both languages); `site/src/lib/spec.ts` and the tests that import `spec/iadd.md` and `spec/iadd.ko.md`, which #19 renames; `site/src/i18n/ui.ts` and `site/src/components/Logo.astro`, where #19 replaces `IADD`; `site/README.md`; `site/e2e/site.spec.ts`, whose cases match `spec/iadd.md` in a link | #20 | This work removes most of what #19 would rename in the site: after it, `ui.ts` and the logo hold no literal of the name (H3), and §1's heading is no longer read. #19 then changes the headings in `page.ts`, the file paths and the tests, and the build names each heading it misses (H4). If #19 merges first, this work's later rounds take the new headings and paths into `page.ts` and the tests, and the names agree by H3 with no edit of the copy. |

## Operational impact

No environment variable, migration or new dependency. `remark-rehype` and `rehype-stringify` leave `site/package.json` and `site/pnpm-lock.yaml`. The Pages build keeps its command and still reads `../spec/`, so it still needs the whole repository, as `site/README.md` *Cloudflare Pages* states.

## Judgments of the run

| Date | Judgment | Grounds | Judged against |
|---|---|---|---|
| 2026-12-17 | What did the reading of the frame against issue #20 propose? 2 proposals: 1 agree, 1 agree with a change, 0 reject. | The frame as the framer wrote it on `b3088b9`, before its first commit. P1, a scenario for the primary button the issue's decisions fix, was agreed with a change; P2, a pronoun the records had no ground for in *Alternatives considered*, was agreed. | `skills/implement/orchestration.md` *The frame is read against the issue at the spawn* |
