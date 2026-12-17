# Implementation Plan: the method is named AICD, AI-Certified Development

## Technical context

The tree as read at `cd8b8ce`.

- `spec/iadd.md` and `spec/iadd.ko.md`, the specification in two languages, which the work renames and rewrites in part. What `independent` names beyond the paragraph that goes: `frame/design.md` *Grounding*, what `independent` still names.
- `README.md` and `README.ko.md`, which name the method and link the specification.
- `site/src/lib/spec.ts` *titleOf*, the title check, and `site/src/content/page.ts`, which declares the headings the landing links. That the check refuses the new title, and that H2's rule passes it: `frame/design.md` *Grounding*, the title check.
- `site/test/spec.test.ts`, `site/test/no-copied-sentence.test.ts` and `site/e2e/site.spec.ts`, which read the specification's files by path.
- `site/README.md` and `site/copy.md`, which state the file names, the headings and the title's rule for a person.
- The checks a phase's commit meets: `frame/design.md` *Grounding*, the checks.
- The lines that keep the old name and why: `frame/design.md` *Scope*, the kept lines.

## Alternatives considered

| Approach | Failure scenario | Verdict |
|---|---|---|
| The title check reads every letter of a word written all in capitals, and the first letter of any other word (H2) | A name that holds an all-capitals word meant as one initial fails, as the former name `Independent AI-Driven Development` reads `IAIDD`; its title would then need its acronym to follow. | chosen: it reads `AI` as a reader does, keeps the check that caught a mismatched acronym and title, and the former title leaves the tree in the same phase. |
| The check accepts, for each all-capitals word, either its first letter or every letter | More spellings pass for one name, so a mistyped acronym that matches one of the readings reaches the hero, the logo and every line naming the method. | rejected. |
| The check is dropped, and the acronym is whatever stands before the colon | An acronym that does not match the name reaches every place the landing names the method, and nothing fails. | rejected. |
| The check compares the acronym with the capital letters of the name | A word with an inner capital, such as a product's name, gives two letters where a reader takes one. | rejected. |
| The title is written without the hyphen, so today's check passes | The issue fixes the hyphen of the compound adjective, and the check, which produces the failure, would stay wrong for the name. | rejected, by `agents/framer.md` *A fix of a symptom is framed only after what produces the symptom is named*. |
| The files are renamed, and no file is left at the old paths | A link to `spec/iadd.md` from outside the repository answers 404 after the merge until the products move it (`frame/design.md` *User scenarios & acceptance*). | chosen: the issue makes the files `spec/aicd.md` and `spec/aicd.ko.md` and moves the products' links in their own issues. |
| A file at `spec/iadd.md` that points to `spec/aicd.md` | A third file holds the old name and a copy of the language links, the copied-sentence guard does not read it, and the issue names no such file. | rejected. |
| The repository's address stays `github.com/MichaelYcJo/iadd-workflows` in the site and its tests | After the owner renames the repository, the tree names the old address, which GitHub redirects, until a later change moves it. | chosen: on 2026-12-17 the repository had not been renamed (`frame/design.md` *Grounding*, the site's addresses), and the owner's act and its time are `frame/questions.md` Q4. |
| The site and its tests link `github.com/MichaelYcJo/aicd-workflows` now | Every link to the repository and the specification answers 404 until the owner renames the repository. | rejected. |
| §7 records the frame's search of 2026-12-17, whose commands stand in `frame/design.md` *Grounding* | A reader who wants to repeat the search reads the commands in the work item's records, which leave at the settle; §7 holds the date, the places and the result, as its sentence on IADD does. | chosen: the search has one dated source, and a second search on the build's day would only change the date. |
| The builder runs the search again and records its own | Two dated searches of one name stand in the work item, and §7 picks one. | rejected. |
| §1's other uses of *independent* stay | A reader may still take "an independent AI" as an AI acting on its own, which the paragraph opening "An independent AI is a separate session" answers where the body uses it. | chosen: the issue replaces one paragraph, and the method's sessions are still independent of one another. |
| Every use of *independent* in the specification is reworded | The rewrite reaches principle 3, §2's heading and §6, which the issue does not ask to change. | rejected. |
| Two phases: the name and the paths first, then the prose the issue gives | Phase 1 leaves §1's paragraph on *Independent* standing beside the name AICD until phase 2. | chosen: the title and the check have to change in one commit, which makes phase 1 one slice the suites hold; phase 2's diff is prose alone, which the rounds read for meaning. |
| One phase for the whole rename | The prose the rounds read for meaning sits among every renamed line of the specification, the READMEs and the site. | rejected. |
| The quote of the old copy in `site/copy.md` pattern 9 keeps `IADD` | A reader meets the old name in that file. | chosen: the pattern quotes what the hero said at an earlier commit (`frame/design.md` *Scope*, the kept lines). |
| The words of §1's paragraph, of each record of §7 and of the READMEs' first paragraph, and the Korean of each, within *Scope* items 3 to 6 | | left to the build. The copied-sentence guard and the built-page case are the programs that read them, and they run in phase 2's own suites, so a wording they refuse never leaves the phase. The owner reads the words at the pull request (`frame/questions.md` Q1 and Q2). |
| Where in §7 the records of *Scope* item 5 stand, as items of the bullet *For the method* or as paragraphs of their own | | left to the build. No program reads §7's layout, and no later phase writes there. |
| How `titleOf` gives a word's letters, and the shape of the `words` field of its result | | left to the build. No file outside `site/src/lib/spec.ts` and its unit cases reads `words` (`frame/design.md` *Grounding*, what reads the method's name). |
| Each further place, outside those `frame/design.md` *Scope* items 7 and 8 name, that states the title's former rule or a renamed heading in words, such as a comment or a test's title | | left to the build. The proofer stands on it, and reads each place phase 1 changed in `trail/phases/phase-1.md` under `## What this phase found`. |
| What the reread of *Scope* item 9 finds in the hero and the section on one commit | | left to the build. The proofer stands on it, and reads in `trail/phases/phase-2.md` under `## What this phase found` each section reread and each line changed, or that none changed. |

## Phases

| Phase | Stands on | Delivers | Verified by | Status |
|---|---|---|---|---|
| 1 | nothing | The method's name and the files move: the specification becomes `spec/aicd.md` and `spec/aicd.ko.md` under the title "AICD: AI-Certified Development", the specification, the READMEs and the site name the method AICD, and the site's title check passes the new title. `frame/design.md` *Scope* items 1, 2, 7 and 8, and item 6 for the names and the links; H1, H2, H3. | `pnpm --dir site run check`; `pnpm --dir site run test`; `pnpm --dir site run build`; `pnpm --dir site run linkcheck`; `pnpm --dir site run test:e2e`, after the build, in Google Chrome. The keep search, from the top level: `git grep --no-color --no-line-number -P '(?i)iadd' -- . ':!agentory/threads' \| LC_ALL=C sort \| diff - agentory/threads/1797483658-the-method-is-named-aicd/frame/keep-1.txt`, which prints nothing. The path search: `git ls-files -- '*iadd*' ':!agentory/threads'`, which prints nothing. The real path for the issue's *Done when* items: the files renamed, the path search and the build that imports `spec/aicd.md`; every link that names them follows, `git grep -o -h -P '\]\(\K[^)#:]+(?=[)#])' -- README.md README.ko.md \| LC_ALL=C sort -u \| xargs git ls-files --error-unmatch`, which exits 0, and the keep search; the site names the method AICD, the end-to-end case that reads the title from the tree on the built `/` and `/ko/`; the title check passes the title, the unit case that reads both files in the tree through `namePart`, and the build. | 4003d0b |
| 2 | H1, H3 | The specification and the READMEs say what the new name means: the line beside the name and the tagline, §1's paragraph on what *certified* means, and §7's record of the former name, the test for an abbreviation, the names weighed and the dated search, in English and Korean; the landing is reread against the changed sections. `frame/design.md` *Scope* items 3, 4, 5 and 9, and item 6 for the line. | The suites of phase 1, since the copied-sentence guard and the built-page case read every sentence of both files. The keep search of phase 1 against `agentory/threads/1797483658-the-method-is-named-aicd/frame/keep-2.txt`. The real path for the issue's *Done when* items: the line, `git grep -n -F 'Every change is built by one AI and certified by another before you merge it.' -- README.md spec/aicd.md`, which prints a line of each file, and the proofer's reading of the Korean line in `README.ko.md` and `spec/aicd.ko.md`; §1's paragraph, `git grep -n -F '(#what-a-cleared-inspection-promises)' -- spec/aicd.md` and `git grep -n -F '(#합격한-검수가-약속하는-것)' -- spec/aicd.ko.md`, each printing §1's line, and the proofer's reading against the issue; §7's records and the search, `git grep -n -F '2026-12-17' -- spec/aicd.md spec/aicd.ko.md`, which prints §7's line on the search in each file, and the proofer's reading against the issue's *How it was chosen*; the broad gate, the orchestrator's run of the `Broad gate` key, which contract rule 2 gives it. The words in both languages are the owner's look at the pull request (`frame/questions.md` Q1 and Q2). | 5d65c37 |

## Overlap with the release

The spawn names #20; the issue names MichaelYcJo/AgenticSeal#2017 and MichaelYcJo/owlery#1405. Pull request #23, read on 2026-12-17 with `gh pr diff 23`, changes `.github/workflows/hygiene.yml` and leaves each of its lines that `frame/keep-1.txt` holds as it stands, so it does not meet this work.

| Work item | Where both change | Merges first | Grounds |
|---|---|---|---|
| #20, the landing says one thing in its own words (pull request #22, read on 2026-12-17) | `site/copy.md`, `site/README.md`, `site/src/content/page.ts`, `site/src/lib/spec.ts`, `site/src/i18n/ui.ts`, `site/test/spec.test.ts` and `site/e2e/site.spec.ts`. #20's site takes the method's name from the specification's title (its frame's H3) and keeps `titleOf`'s rule (its correction row on the title), which this work changes (H2). On 2026-12-17 #20's branch stood one commit past the commit this branch started at, and the same search over it printed the same lines (`frame/design.md` *Grounding*, where the old name stands). | #20 | This branch starts on #20's branch, and its pull request targets #20's branch until #20 merges (`routing.md` *Why this way*). #20 is in review and its later commits change copy and records, so each merge of its branch into this one touches the lines this work renames only where #20 writes the old name, which this work's keep search prints. |
| MichaelYcJo/AgenticSeal#2017 and MichaelYcJo/owlery#1405, each product's move to the new spellings (read on 2026-12-17, both open) | No file of this repository. Each product's link to `spec/iadd.md` moves to `spec/aicd.md` (H1), as issue #19 *Done when* states; the frame did not open the products' documents. | This work | `spec/aicd.md` stands on `main` only once this work merges, so a product link moved before that answers 404. |

## Operational impact

- After this work reaches `main`, `https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/iadd.md` and its Korean edition answer 404, since GitHub does not redirect a renamed file. Each product's links move in MichaelYcJo/AgenticSeal#2017 and MichaelYcJo/owlery#1405.
- The repository's rename to `aicd-workflows`, the site's domain and its Pages settings are the owner's acts, and no party of this run takes them (`frame/questions.md` Q4). GitHub redirects the old repository address once it is renamed.
- A Cloudflare Pages project whose root is `site` alone fails with `UNRESOLVED_IMPORT` naming `spec/aicd.md`, as `site/README.md` *Cloudflare Pages* states with the new path.
- The site's package is named `aicd-site`. No dependency, environment variable or migration changes.

## Judgments of the run

| Date | Judgment | Grounds | Judged against |
|---|---|---|---|
| 2026-12-17 | What did the reading of the frame against issue #19 propose? 0 proposals: 0 agree, 0 agree with a change, 0 reject. | The frame as the framer wrote it on `cd8b8ce`, before its first commit; each *Done when* item that names an instance (the file names, the title, §1's paragraph with its link to *What a cleared inspection promises* and its sentence on capitals, §7's dated search, the site's title check) has a scenario or a `Verified by` cell that holds it, and the repository's rename, the domain and the Pages settings stay the owner's by `routing.md`. | `skills/implement/orchestration.md` *The frame is read against the issue at the spawn* |
