# Phase 2: 1797483658-the-method-is-named-aicd

## What this phase found

In the commands below, `<root>` is the repository's top level and `<scratch>` is the crafter's scratch directory for this phase.

### The keep file

The keep search of the phase's *Verified by* cell printed two lines that `frame/keep-2.txt` lacked, each opening §7's new paragraph on the former name. Both are of the kind *§7's record of the former name* of `frame/design.md` *Scope*, the kept lines, whose row has the builder of phase 2 write each such line into `frame/keep-2.txt`. The builder added them in commit `5d65c37`, as `skills/verify/SKILL.md` *An absence claim is only as good as the search behind it* states:

- **Added:** `spec/aicd.md:**The method was named IADD, Independent AI-Driven Development, until 2026-12-17.** …`, the whole paragraph, which states the former name and why it was read wrongly.
- **Added:** `spec/aicd.ko.md:**이 방법의 이름은 2026-12-17까지 IADD(Independent AI-Driven Development)였습니다.** …`, the same paragraph in Korean.

No other line of §7's new records holds the spelling. AIAD, AIDD, AIID, AAID, CAID, AIED and AISD do not match `(?i)iadd`.

**`site/copy.md`, pattern 9, stays as history.** The quote names IADD twice and stands in both keep files from the frame, under the kind *A quote of the copy as it stood*. Its pattern dates the quote to `src/i18n/ui.ts` at commit `beb450b`, so a renamed quote would quote a line the page never said. The merge `3ec0e33` left that line as it was: `git diff dfd56ea 3ec0e33 -- site/copy.md` changes other lines of the file alone. The keep search at `3ec0e33`, before any edit of this phase, printed nothing against `frame/keep-2.txt`. Judged against `frame/design.md` *Scope*, the kept lines, and `frame/plan.md` *Alternatives considered*, the chosen row on the quote.

### Choices taken from `left to the build` rows

- **The words of §1's paragraph, of §7's records and of the READMEs' first paragraph, in both languages** (`frame/plan.md` *Alternatives considered*; readers: the copied-sentence guard and the built-page case, then the owner at the pull request).
  - The line stands between the name and the tagline, in plain type, in §1 and in each README's first paragraph. The rest of each README's first paragraph stays as phase 1 left it, since *Scope* item 6 asks only for the name, the line and the tagline there.
  - The Korean line is "모든 변경은 한 AI가 만들고, 머지하기 전에 다른 AI가 인증합니다." *Certify* is 인증 in Korean, and §1's Korean paragraph opens with `*Certified*(인증)` and says that it is the inspection that 합격시키는 the work, so the Korean line and §1's paragraph use one word, and §7 *Names in Korean* keeps its words for the inspection and its states. *Names in Korean* gains no row for 인증, because no *Scope* item asks for one.
  - §1's paragraph keeps the sentence on capitals and adds the sentence on identifiers after it, as *Scope* item 4 asks.
  - §7 states the uses of the acronym the search found with no verdict on them, as `frame/questions.md` Q1's default asks. It names no owner of those uses, in the form of the sentence on the search for IADD.
- **Where in §7 the records stand** (`frame/plan.md` *Alternatives considered*; no reader). They stand under a sub-heading of their own, `#### The former name, and how AICD was chosen` and `#### 이전 이름과 AICD를 고른 까닭`, after the list of *Names set aside* and the sentence on the search for IADD. The list opens with "Each of these was considered and failed the rule above". Several of the words weighed for the name were set aside for other reasons, such as *Attested* and *Inspection*, so an item in the list would make that sentence false. The sentence on the search for IADD stays in place, as the kept kind *The specification's dated history* has it. The new headings link from nowhere and share no text with a heading of H3. Their anchors are `the-former-name-and-how-aicd-was-chosen` and `이전-이름과-aicd를-고른-까닭`, and a `github-slugger` run over both files found that every in-file link resolves to a heading.
- **What the reread of *Scope* item 9 finds** (`frame/plan.md` *Alternatives considered*; reader: the proofer). No line of the landing changed. `site/copy.md` *The sections, in order* gives the *Written from* column read here.
  - The hero, written from §1. Its text in `src/i18n/ui.ts` says that the agent that writes a change never signs off on it, and that a separate agent checks it against the issue before the pull request reaches the reader. The changed §1 says the same with the line and the paragraph on *certified*. The page's word for the result stays *check*, as `site/copy.md` *A coined word appears once, where the reader needs it* has it ("The page writes no other word for it, such as a certificate"). The method's name under the hero's heading now holds *Certified* beside that word. `frame/design.md` *Scope*, Out, leaves the landing's copy beyond the name to #20, so the build changed no line for it. The owner reads both at the pull request.
  - How it works, written from §1 *The parts, in order*, §4 and §5. Phase 2 changed none of these.
  - The section on one commit, written from §5 and from the names table of §7. Phase 2 changed neither: §7's new records stand under *Names set aside*, and the names table is unchanged. Its note links *What a cleared inspection promises*, which §1's paragraph on *certified* now links too.
  - The FAQ's answer on models restates §1's paragraph on an independent AI, which stays.
  - The Korean particles hold. Phase 2 wrote no line of the landing, and the Korean lines that hold the name, `에서는` and `를` after the acronym, were read for AICD in `frame/design.md` *Grounding*, the Korean particles.

### Departures from the frame

None. One difference from a cell's wording, which is no statement to fold: the date search of the *Verified by* cell, `git grep -n -F '2026-12-17' -- spec/aicd.md spec/aicd.ko.md`, prints two lines of each file, §7's line on the search and the opening of the paragraph on the former name, which names the date of the rename. The cell says it prints §7's line on the search, and it does.

### Seen red, and the mutation claims

The phase wrote no case. Its change is prose in the specification and the READMEs, and the code that reads it is the copied-sentence guard and the built-page case, which phase 2 did not change. No unit adds behaviour, and no case was changed or removed, so no seam of `skills/verify/SKILL.md` *The narrow command still has to be able to fail* was touched and no `agentic mutate` run is owed.

A probe, run once before the commit, showed that the copied-sentence guard reads the sentences phase 2 wrote and finds each one planted in a file. It read the line in both languages, the sentence on capitals, a sentence of §7's search and the Korean sentence on identifiers out of `sentences()` of both files, and `copies()` found each planted in a file of its own. The probe file was `site/test/test_tmp_phase2.test.ts`, removed after its run.

```
pnpm --dir site exec vitest run test/test_tmp_phase2.test.ts > "<scratch>/probe.txt" 2>&1; echo "probe $?"
probe 0
```

### The searches

Run from `<root>` at `5d65c37`.

```
git grep --no-color --no-line-number -P '(?i)iadd' -- . ':!agentory/threads' | LC_ALL=C sort | diff - agentory/threads/1797483658-the-method-is-named-aicd/frame/keep-2.txt; echo "keep $?"
keep 0
```

The same search printed the two lines above before the keep file held them, so it finds a known case.

```
git ls-files -- '*iadd*' ':!agentory/threads'; echo "paths $?"
paths 0
```

```
git grep -o -h -P '\]\(\K[^)#:]+(?=[)#])' -- README.md README.ko.md | LC_ALL=C sort -u | xargs git ls-files --error-unmatch >/dev/null; echo "links $?"
links 0
```

The cell's searches for the line, §1's links and the date printed `README.md:5` and `spec/aicd.md:9` for the line, `spec/aicd.md:13` and `spec/aicd.ko.md:13` for §1's links, and `spec/aicd.md:181` and `spec/aicd.ko.md:181` for the search, beside line 157 of each file.

### The phase's suites

The *Verified by* cell's commands, run from `<root>` at `5d65c37` after `pnpm --dir site install --frozen-lockfile`. Each run wrote its output to a file of `<scratch>`.

```
pnpm --dir site run check > "<scratch>/run-check.txt" 2>&1; echo "check $?"
check 0
```

```
pnpm --dir site run test > "<scratch>/run-test.txt" 2>&1; echo "test $?"
test 0
```

```
pnpm --dir site run build > "<scratch>/run-build.txt" 2>&1; echo "build $?"
build 0
```

```
pnpm --dir site run linkcheck > "<scratch>/run-linkcheck.txt" 2>&1; echo "linkcheck $?"
linkcheck 0
```

```
pnpm --dir site run test:e2e > "<scratch>/run-e2e.txt" 2>&1; echo $? > "<scratch>/e2e.exit"
0
```

The end-to-end run took Google Chrome, the `chrome` channel of `site/playwright.config.ts`. Its cases "/ shows no sentence of the specification" and "/ko/ shows no sentence of the specification" read every sentence of both changed files against the built pages.

`agentory/config.json` declares no `Fast checks` key, so no run over the tree was made for it.
