# Design: the method is named AICD, AI-Certified Development

## Grounding

The tree as read at `cd8b8ce`.

| Policy clause | What it fixes for this work |
|---|---|
| `agentory/threads/1797483658-the-method-is-named-aicd/routing.md` *Why this way* | `spec/` is edited by this work item (*Scope* items 1 to 5). No party writes to the AgenticSeal or owlery repositories, so the spellings machines read stay (*Scope*, Out). No party renames the repository, changes the site's domain or its Pages settings, so the lines that hold them are kept (*Scope*, the kept lines) and the pull request says so (`frame/questions.md` Q4). This branch stands on #20's branch (`frame/plan.md` *Overlap with the release*). |
| Issue #19, read with `gh issue view 19 -R MichaelYcJo/iadd-workflows --json title,body,comments` on 2026-12-17 | The name, the line, the tagline and the reasons for §7 are the owner's of 2026-12-17, and the frame takes them as written. *Done when* fixes §1's paragraph, §7's records, the file names, the site's places and the title check (*Scope* items 1 to 8). *Not in this issue* keeps the machine spellings, `.github/workflows/hygiene.yml` and §8's product paths. The issue holds no comment. |

The repository keeps no policy root: `docs/` does not exist at `cd8b8ce`, and `agentory/config.json` names no `Policy root` (executed: `ls docs`, `cat agentory/config.json`). `## Rule changes` therefore holds none. `spec/` is the method's specification, the product of this repository, and the issue asks for its text to change.

**What produces the symptoms.** The issue reports that the name reads as odd and says nothing of what the method does differently. The name is what the issue asks to change, so the frame changes it as the issue asks. The issue also reports that the site's build refuses the new title. That failure is produced in the repository, by the rule of `site/src/lib/spec.ts` *titleOf*, which takes one initial from each word split at spaces and hyphens, so the frame changes that rule (H2) and keeps the title the issue writes.

**The title check refuses the new title, and the rule H2 states passes it (executed).** A probe ran from a `git clone --no-local` of `cd8b8ce` with `pnpm --dir site install --frozen-lockfile`: `pnpm exec vitest run test/test_tmp_aicd.test.ts`, the probe writing its output to a file of the framer's scratch directory. With both files' title set to `# AICD: AI-Certified Development` and `IADD` replaced by `AICD`, `titleOf` threw `spec/aicd.md: the initials “ACD” of the title’s name do not spell its acronym “AICD”`, and the same for `spec/aicd.ko.md`. The rule of H2, written inline in the probe, read `AICD` from `AI-Certified Development`, `ABCD` from `Another Bright Coding Discipline`, `AICDP` from `AI-Certified Delivery Pipeline`, and `IAIDD` from the former name `Independent AI-Driven Development`.

**The renamed headings and their anchors (executed).** The same probe, over the renamed text: the lookup of today's heading `How IADD differs` threw `spec/aicd.md: the heading "How IADD differs" matched 0 headings, and exactly one must match`. The renamed headings each matched once, at the anchors `3-how-aicd-differs` and `3-aicd는-무엇이-다른가`, and `what-aicd-asks-of-the-person` and `aicd가-사람에게-바라는-것`. §1's headings slug to `1-what-aicd-is` and `1-aicd란`. The links to `The principles`, `The invariants of every workflow`, `What a cleared inspection promises` and the names row resolved as today in both languages. The copied-sentence guard's `copies` found no sentence of the renamed files in any text file under `site/`.

**The search for the new name (executed, 2026-12-17).** This is the search §7 records (*Scope* item 5).

- The web, by the `WebSearch` tool, query `"AI-Certified Development"`: certification programs for developers who use AI, and no development method of that name.
- GitHub: `gh search repos '"AI-Certified Development"'` printed no repository.
- npm: `https://registry.npmjs.org/ai-certified-development` answered 404, and the registry's text search for the phrase listed no package of that name.
- PyPI: `https://pypi.org/pypi/ai-certified-development/json` answered 404. PyPI's search page did not load for an automated read, so PyPI was searched by project name only.
- arXiv: `https://arxiv.org/search/?query=%22AI-Certified+Development%22&searchtype=all` printed "produced no results".
- The acronym, in the field the issue's test names: `gh search repos aicd` listed `rachidsahane/AICD-METHODOLOGY`, "AICD: Artificial Intelligence Centered Development", a software development methodology for teams whose code AI agents write, created 2026-09-20 (`gh api repos/rachidsahane/AICD-METHODOLOGY`). PyPI holds a project `aicd`, "CLI AI Agent for code and documentation", uploads from 2026-03-23 to 2026-07-18 (`https://pypi.org/pypi/aicd/json`). npm holds a package `aicd` with no description, created 2025-06-26. arXiv lists "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection". Whether these won the abbreviation is the owner's judgment (`frame/questions.md` Q1).

**The Korean particles hold (read).** `site/copy.md` *The Korean edition is written, not translated* has whoever renames the method reread each Korean line that holds the name. The Korean lines of `site/src/i18n/ui.ts` put `를` and `에서` after the acronym, and the specification puts `는`, `가`, `를`, `의` and `란` after it. `AICD` is read 에이아이씨디 and `IADD` 아이에이디디, both ending in a vowel, so each particle stays.

**What `independent` still names in the specification (executed).** `git grep -n -i independent -- spec/iadd.md` prints the paragraph the issue replaces, and other uses: §1's first paragraph, the paragraph opening "An independent AI is a separate session", §2's heading *Why independent AI sessions, not one*, principle 3 and §6's row of the inspector. The paragraph on an independent AI defines the word where the body uses it, so the uses stay once the paragraph on *Independent* goes (*Scope* item 4).

**`agentory/README.md` opens with the opt-in marker (read).** The plugin's `lib/optin.py#MARKER` is `# What IADD keeps in agentory/`, and a records root whose `README.md` does not open with it turns the process off. The file is the plugin's text, so its lines are kept.

**Where the old name stands (executed).** `git grep --no-color --no-line-number -P '(?i)iadd' -- . ':!agentory/threads'` at `cd8b8ce` printed 142 lines, in `spec/`, `README.md`, `README.ko.md`, `LICENSE`, `agentory/README.md`, `.github/workflows/hygiene.yml` and the site's files. `git ls-files` lists `spec/iadd.md` and `spec/iadd.ko.md` as the only tracked paths outside `agentory/threads/` that hold the spelling. Each line is renamed by a *Scope* item or kept by a kind of *Scope*, the kept lines. The same search over #20's branch as read on 2026-12-17 printed the same lines.

**What reads the method's name in the site (executed).** The hero's heading, the logo, the page's title and each line of copy that names the method take it from the title through `site/src/content/page.ts` (`namePart`, `spans`), as #20's frame H3 states, so no string of `ui.ts` holds the name. `git grep -n -E 'words|initial|namePart|titleOf' -- site/src site/e2e site/README.md site/copy.md` shows that no file outside `site/src/lib/spec.ts` reads the `words` field of the title, and the unit cases of `site/test/spec.test.ts` read it.

**The checks a phase's commit meets (read).** The `Broad gate` key of `agentory/config.json` runs `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`, and `verify` runs `check`, `test`, `build`, `linkcheck` and `test:e2e`. `.github/workflows/site.yml` runs it on a pull request that touches `spec/**` or `site/**`. The copied-sentence guard (`site/test/no-copied-sentence.test.ts`) and the built-page case of `site/e2e/site.spec.ts` read every sentence of both specification files, so a sentence phase 2 writes into the specification fails them where the site's text holds it. `linkinator` requests no external URL, so it does not see a link to the specification on GitHub. `site/pnpm-lock.yaml` holds no package name. No check limits a file's size.

**The site's addresses (executed, 2026-12-17).** `gh api repos/MichaelYcJo/aicd-workflows` answered 404, so the repository has not been renamed. `https://iadd-workflows.pages.dev` answered 200; `https://aicd-workflows.pages.dev`, `https://iadd.akmaios.com` and `https://aicd.akmaios.com` gave no answer. The live address is `iadd-workflows.pages.dev`, which the READMEs link.

## Scope

In:

1. **The files move.** `spec/iadd.md` and `spec/iadd.ko.md` become `spec/aicd.md` and `spec/aicd.ko.md` by a rename git records as one, and each file's link to the other language follows (H1).
2. **The title, and every place the specification names the method.** Both files' title is `# AICD: AI-Certified Development` (H1). Every place either file names the method `IADD` names it `AICD`: the opening paragraph, §1's heading and its bold line, §2 and *What AICD asks of the person*, §3's heading, text and table column, principle 5, §5's opening, §7's rule and the names row, and §8. The headings the landing links take the text of H3. A line that keeps `IADD` is one of the kept kinds below.
3. **§1's bold line holds the name, the line and the tagline**, in that order, in both files: the name as `**AICD — AI-Certified Development.**`; the line, "Every change is built by one AI and certified by another before you merge it."; the tagline as today. The Korean file writes the name in English, as today, and the line in Korean (`frame/questions.md` Q2).
4. **§1's paragraph on *certified*.** It replaces the paragraph on what *Independent* means, in both files. *Certified* means an inspection that clears the work at one commit, decided by an AI that built none of it. The paragraph links §5 *What a cleared inspection promises* at its anchor in the file's language for what *certified* does not promise. Its last sentence stays, naming AICD: the name is always written in capitals. It adds that an identifier, such as a file name, the repository's name or a domain, keeps its lowercase. The Korean paragraph names the word as *Certified* in italics, as today's names *Independent*. The other uses of *independent* stay (Grounding, what `independent` still names).
5. **§7 *Names set aside*** records, in both files, from the issue's *How it was chosen*: IADD as the former name, with the reason that "an independent AI" reads as an AI acting on its own; that the name does not carry every part of the method; the test for an abbreviation; the abbreviations taken and those weighed and not chosen; each word weighed for the C or for the whole name, with its reason; and why *Certified*, with the hyphen and the tail "Development". It names no other product in these reasons, as the issue says. It records the search for AI-Certified Development of Grounding, *The search for the new name*, with its date 2026-12-17, its five places and what it found, as the sentence on the search for IADD does; that sentence stays. What §7 says of the uses of the acronym the search found follows `frame/questions.md` Q1.
6. **`README.md` and `README.ko.md`.** The title and every naming of the method read AICD. The first paragraph names the method `AICD, AI-Certified Development`, with the line and the tagline in the order of item 3. The documents table links `spec/aicd.md` and `spec/aicd.ko.md`. The lines on the site's address are kept.
7. **The site's title check** follows H2 in `site/src/lib/spec.ts`. Its unit cases in `site/test/spec.test.ts` hold that `AI-Certified Development` gives `AICD`, that a word of two or more capitals gives every letter, that a name whose letters do not spell the acronym fails with H2's message, and that both real titles read `AICD` and `AI-Certified Development`. No fixture of the suites names `IADD`.
8. **The site follows the files and the headings.** `site/src/lib/spec.ts` imports `spec/aicd.md` and `spec/aicd.ko.md` and links them. `site/src/content/page.ts` declares the headings of H3. `site/test/spec.test.ts`, `site/test/no-copied-sentence.test.ts` and `site/e2e/site.spec.ts` read the renamed files, and the messages they expect name `spec/aicd.md` or `spec/aicd.ko.md`. `site/package.json` names the package `aicd-site`, and the scratch prefixes of `site/test/no-copied-sentence.test.ts` follow it. The comments that name the method or a renamed heading follow: `site/src/components/Problem.astro`, `site/src/i18n/ui.ts` and `site/src/styles/tokens.css`. `site/README.md`: its title names AICD; *Cloudflare Pages* names `spec/aicd.md` in the `UNRESOLVED_IMPORT` failure; *When the specification changes* quotes the messages with `spec/aicd.md` and states the title's rule as H2 states it. `site/copy.md`: its sentence naming the two files names `spec/aicd.md` and `spec/aicd.ko.md`, and its table of sections names the renamed headings. Its bullet that the name's initials spell the acronym holds as it stands. The logo, the hero and the copy need no edit, because they take the name from the title (Grounding, what reads the method's name).
9. **The landing is reread for the changed specification.** `site/copy.md` *How a change to the specification reaches the landing* has whoever changes the specification reread each section written from the changed part. Phase 2's build rereads the hero, written from §1, and the section on one commit, written from §7's names table, against the changed §1 and §7. The Korean particles hold (Grounding).

The kept lines. The search of `frame/plan.md` *Phases* keeps these kinds, and `frame/keep-1.txt` and `frame/keep-2.txt` hold the lines.

| Kind | Where | Why it keeps the old name |
|---|---|---|
| The plugin's own text and the spellings machines read | `.github/workflows/hygiene.yml`; `agentory/README.md` | Each product moves its own spellings (issue *Not in this issue*), and `agentory/README.md`'s first line is the opt-in marker (Grounding). |
| The site's domain and its Pages address | `README.md` and `README.ko.md`, the lines on the site; `site/README.md`'s first paragraph; `site/astro.config.mjs`; `site/src/layouts/Base.astro`; the `domain` of `site/src/i18n/ui.ts`; the `site` constant of `site/e2e/site.spec.ts` | The owner changes them, and the README links the live address (issue *Done when*; Grounding, the site's addresses). |
| The repository's address, `github.com/MichaelYcJo/iadd-workflows` | `site/src/lib/spec.ts`, `site/src/components/Header.astro`, `site/src/components/Footer.astro`, `site/test/spec.test.ts`, `site/e2e/site.spec.ts` | The owner renames the repository, and GitHub redirects the old address (`frame/questions.md` Q4). |
| The specification's dated history | §7's sentence on the search for IADD; §8's two products' definition paths; *References*' line on the two definitions | Each states a past fact or a product's path, which the issue keeps. |
| A quote of the copy as it stood | `site/copy.md`, pattern 9 | It quotes the hero's text of an earlier commit; a renamed quote would quote a line the page never said. |
| The license's holder | `LICENSE` | `frame/questions.md` Q3. |
| §7's record of the former name | `spec/aicd.md` and `spec/aicd.ko.md`, the lines phase 2 writes for *Scope* item 5 | The issue asks §7 to record IADD as the former name. The builder of phase 2 writes each such line into `frame/keep-2.txt`. |

Out:

- The repository's rename, the site's domain and its Pages settings: the owner's, by `routing.md` (`frame/questions.md` Q4).
- The spellings machines read, `.github/workflows/hygiene.yml`, and §8's paths of each product's definition: issue *Not in this issue*.
- The landing's copy beyond the method's name: #20's, approved by the owner. The site keeps taking the name from the title.
- The records under `agentory/threads/`: history of their work items.

## User scenarios & acceptance *(mandatory)*

| Scenario | Given / When / Then | Verifiable how |
|---|---|---|
| The README names the method | Given `README.md` or `README.ko.md`, when a reader opens it, then its title and first paragraph name AICD, AI-Certified Development, with the line and the tagline, and each relative link opens a file the tree holds, `spec/aicd.md` and `spec/aicd.ko.md` among them. | Phase 1's link command and phase 2's line search (`frame/plan.md` *Phases*); the proofer reads the paragraph. |
| The specification names the method | Given `spec/aicd.md` or `spec/aicd.ko.md`, then its title is `# AICD: AI-Certified Development`, §1 holds the name, the line and the tagline, and §1's paragraph on *certified* links *What a cleared inspection promises* at its anchor in the file's language. | Phase 2's searches; the proofer reads §1 against the issue. |
| §7 records the choice | Given §7 *Names set aside* in either file, then it holds each record of *Scope* item 5 and the dated search, in both languages. | The proofer reads §7 against the issue's *How it was chosen*. |
| The old name is gone | Given the tree outside `agentory/threads/`, when it is searched for `iadd` in any case, then it prints only the kept lines, and no tracked path holds the spelling. | Each phase's keep search and path search. |
| The site builds with the new title | Given both files titled `# AICD: AI-Certified Development`, when the site builds, then the hero's heading reads `AICD` with `AI-Certified Development` under it, and the logo, the page's title and each line naming the method read AICD, on `/` and `/ko/`. | The end-to-end case of `site/e2e/site.spec.ts` that reads the title from the tree; the build. |
| A title whose letters disagree | Given a title whose name's letters by H2 do not spell its acronym, when the site builds, then the build fails with H2's message naming the file and both spellings, and Pages keeps serving the last deployment. The former title `IADD: Independent AI-Driven Development` is such a title, since it reads `IAIDD`. | Unit cases of *Scope* item 7. |
| A linked heading | Given the renamed headings of H3, when the site builds, then each link of the landing opens its file at the anchor GitHub draws. | The cases of `site/test/spec.test.ts` on the links and anchors. |
| A link made before the rename | Given a link to `spec/iadd.md` from outside this repository, such as a product's documents, when this work reaches `main`, then GitHub answers 404 for it, since it redirects a renamed repository and not a renamed file. The products move their links in MichaelYcJo/AgenticSeal#2017 and MichaelYcJo/owlery#1405. | No case of this repository; `frame/plan.md` *Operational impact* states it for the person who merges. |

## Data & interfaces

| # | Handover | Read by |
|---|---|---|
| H1 | The specification's paths are `spec/aicd.md` (English) and `spec/aicd.ko.md` (Korean), and each file's one depth-1 heading is `# AICD: AI-Certified Development`. | The site's build and suites; phase 2; the READMEs' links; the products, which link `spec/aicd.md` from their issues MichaelYcJo/AgenticSeal#2017 and MichaelYcJo/owlery#1405. |
| H2 | `titleOf` reads the file's one depth-1 heading, cuts it at its first colon into the acronym before it and the name after it, each trimmed, and splits the name into words at each space and each hyphen. A word gives its first letter, except a word of two or more letters that are all capital letters, which gives every letter. The letters the words give, in order, equal the acronym, or the build fails. Its failures keep the messages `site/src/lib/spec.ts` holds at `cd8b8ce`, the letters' failure as `<file>: the initials “<letters>” of the title’s name do not spell its acronym “<acronym>”`, `<file>` being `spec/aicd.md` or `spec/aicd.ko.md`. | A person who edits the title, through `site/README.md` *When the specification changes*; the builder of phase 2, whose edits keep the title passing. |
| H3 | The headings the landing links whose text holds the name are, after phase 1, `How AICD differs` and `What AICD asks of the person` in `spec/aicd.md`, and `AICD는 무엇이 다른가` and `AICD가 사람에게 바라는 것` in `spec/aicd.ko.md`. `site/src/content/page.ts` declares them. Phase 2 renames no heading the landing links and adds no heading of the same text as one. | The site's build; the builder of phase 2. |

## Rule changes

- nothing
  why: the repository keeps no policy root, so no rule document changes (Grounding)

## Removes

| Removes | Coordinate | Where it lands, or why it can go |
|---|---|---|
| The paragraph on what *Independent* means | `spec/iadd.md` *1. What IADD is*, and `spec/iadd.ko.md` *1. IADD란* | The paragraph on *certified* replaces it (*Scope* item 4); its sentence on capitals stays there, naming AICD. |
| The specification's former paths | `spec/iadd.md`, `spec/iadd.ko.md` | They become `spec/aicd.md` and `spec/aicd.ko.md` (H1). A link from outside the repository moves in the products' issues (*User scenarios & acceptance*, a link made before the rename). |

Framed 2026-12-17 by framer, before the build.
