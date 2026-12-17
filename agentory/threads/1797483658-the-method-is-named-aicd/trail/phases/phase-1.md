# Phase 1: 1797483658-the-method-is-named-aicd

## What this phase found

### Departures from the frame, in its keep files

The search the phase's *Verified by* cell names printed two differences from `frame/keep-1.txt` once the names had moved. Each is a line of a kept kind, so the builder wrote it into `frame/keep-1.txt` and `frame/keep-2.txt` in commit `509323c`, as `skills/verify/SKILL.md` *An absence claim is only as good as the search behind it* has the builder keep a keep file in step with the kinds the design keeps. The round reads each against `frame/design.md` *Scope*, the kept lines.

- **Changed: the first paragraph of `site/README.md`.** Kind: the site's domain and its Pages address. The line keeps `iadd.akmaios.com`, and it also names the specification's two files. The framer's keep file held it with `spec/iadd.md` and `spec/iadd.ko.md`. `frame/design.md` H1 and issue #19 *Done when* have each name of the files follow the rename, so the build renamed the two file names and kept the domain. Both keep files now hold the line with `spec/aicd.md` and `spec/aicd.ko.md`.
- **Added: the second line `site/src/i18n/ui.ts:    domain: 'iadd.akmaios.com',`.** Kind: the site's domain, the `domain` of `site/src/i18n/ui.ts`. That file holds the line twice at `cd8b8ce`, once in the English copy and once in the Korean copy (`git show cd8b8ce:site/src/i18n/ui.ts | grep -c "domain: 'iadd.akmaios.com'"` printed 2). The framer's keep files held it once, so `diff` printed the second copy as a line the keep file lacks. Both keep files now hold it twice.

### Choices taken from `left to the build` rows

- **How `titleOf` gives a word's letters, and the shape of `words`** (`frame/plan.md` *Alternatives considered*). A word gives every letter where it matches `/^\p{Lu}{2,}$/u`, the constant `allCapitals` in `site/src/lib/spec.ts`, and its first code point otherwise. The field `initial` of `TitleWord` is renamed `letters`, because an all-capitals word gives more than one letter. `rest` and `sep` are unchanged, and joining a word's three parts still gives the name. The row names no reader. At `4003d0b`, `git grep -l -E '\.words|words\b.*=|letters' -- site/src site/e2e site/test` printed `site/src/lib/spec.ts` and `site/test/spec.test.ts` alone, as `frame/design.md` *Grounding* stated of the field at `cd8b8ce`.
- **Each further place that states the title's former rule or a renamed heading in words** (`frame/plan.md` *Alternatives considered*, read by the proofer). The method was the keep search for the old spelling, which lists each line that names a renamed heading, and `git grep -n -i -E 'initial|hyphen|first letter' -- site`, which lists each line that states the rule. Lines the phase changed beyond those *Scope* items 7 and 8 name:
  - `site/src/lib/spec.ts`: the comment on `TitleWord` and the comment over `titleOf`, which now state H2's rule; a comment over `allCapitals`.
  - `site/test/spec.test.ts`: the titles of the case on the title's letters ("throws where the letters of the name do not spell the text before the colon, naming both spellings") and of the case on a line of copy ("fails a line where the title's letters do not spell its acronym, naming both spellings"). One case is added: "reads every letter of a word of two or more capitals, and the first letter of any other word".

  Lines the phase left as they stand: `site/copy.md` *How a change to the specification reaches the landing*, the bullet "with the name's initials spelling the acronym", which `frame/design.md` *Scope* item 8 keeps; and the word "initials" in the message of `titleOf`, which H2 keeps.

### Decisions settled while writing the code

Each was judged against `frame/design.md` *Scope* items 2 and 6 and `frame/plan.md` *Phases* row 1.

- §1's bold line reads `**AICD — AI-Certified Development.**` followed by the tagline, in both files. The README's first paragraph opens `**AICD, AI-Certified Development.**`. Phase 2 adds the line between the name and the tagline (*Scope* item 3).
- §1's paragraph on *Independent* now ends "AICD is always written in capitals." in English and "AICD는 항상 대문자로 씁니다." in Korean. It stands until phase 2 replaces it, as the chosen row on two phases states.
- §3's sentence opening "AICD was compared on 2026-11-28" and its Korean counterpart name the method AICD. The table of kept kinds lists only §7's sentence on the search for IADD as dated history, and *Scope* item 2 names §3's text.
- The test fixtures that stood on the former name were rewritten: a title with no colon reads `AICD AI-Certified Development`, and the case on a line of copy uses `ABCD: AI-Certified Development`. The former name stands only in a failing fixture, `ABCD: Independent AI-Driven Development`, which reads `IAIDD`, as `frame/design.md` *User scenarios & acceptance* states for a title whose letters disagree.

### The rename, and the census of the old spelling

The files and the headings were renamed with their content unchanged apart from the names, so the phase proves the move with the existing cases run at the new paths, by the row *Names or places only* of `skills/verify/SKILL.md` *The narrow command still has to be able to fail*. The cases that read the new paths are `site/test/spec.test.ts`, `site/test/no-copied-sentence.test.ts` and `site/e2e/site.spec.ts`, which ran in the suites below. `git show --stat -M 509323c` records `spec/{iadd.md => aicd.md}` and `spec/{iadd.ko.md => aicd.ko.md}` as renames. The census is the frame's three commands, run from `<root>` at `4003d0b`:

```
git grep --no-color --no-line-number -P '(?i)iadd' -- . ':!agentory/threads' | LC_ALL=C sort | diff - agentory/threads/1797483658-the-method-is-named-aicd/frame/keep-1.txt; echo "keep $?"
keep 0
```

```
git ls-files -- '*iadd*' ':!agentory/threads'; echo "paths $?"
paths 0
```

```
git grep -o -h -P '\]\(\K[^)#:]+(?=[)#])' -- README.md README.ko.md | LC_ALL=C sort -u | xargs git ls-files --error-unmatch >/dev/null; echo "links $?"
links 0
```

Each search was shown able to find a known case. The keep search printed the leftovers before the keep files were corrected, and `git ls-files -- '*aicd*' ':!agentory/threads'` printed `spec/aicd.ko.md` and `spec/aicd.md`.

### Seen red, and the mutation claims

`agentic red` was not used. The code before the change imports `spec/iadd.md`, which HEAD does not hold, so a case run against it fails at the import and not at the rule. The rule H2 adds is the branch of `site/src/lib/spec.ts#titleOf` that gives every letter of an all-capitals word. Its cases were shown red with `agentic mutate`, at `4003d0b`, from `<root>`. `<scratch>` is the crafter's scratch directory for this phase.

The batch breaks the new branch, the anchors and the bound of `allCapitals`, the rejected reading of a name's capital letters, and `rest`. Mutant 7 breaks the seam the change narrows: the behaviour that a word holding a lower-case letter gives its first letter alone, which the case "cuts the one depth-1 heading at its first colon" holds in `site/test/spec.test.ts`. Each mutant failed on the title's letters, and its failing line is in `<scratch>/mutants-spec-ts/mutant-<n>.txt`. The mutations are seen red as follows:

```
agentic mutate site/src/lib/spec.ts --replace "allCapitals.test(word) ? word : [...word][0]" "[...word][0]" --replace '/^\p{Lu}{2,}$/u' '/^\p{Lu}/u' --replace '/^\p{Lu}{2,}$/u' '/^\p{Lu}{3,}$/u' --replace '/^\p{Lu}{2,}$/u' '/^\p{Lu}{2,}/u' --replace '/^\p{Lu}{2,}$/u' '/\p{Lu}{2,}$/u' --replace "allCapitals.test(word) ? word : [...word][0]" "word.replace(/\\P{Lu}/gu, '') || [...word][0]" --replace ": [...word][0];" ": [...word].slice(0, 2).join('');" --replace "rest: word.slice(letters.length)" "rest: word.slice(1)" --tests "pnpm --dir <root>/site exec vitest run test/spec.test.ts --bail=1" --out "<scratch>/mutants-spec-ts" > "<scratch>/mutate-1.txt" 2>&1
agentic mutate: 8 mutants, 8 red, 0 SURVIVED, 0 with no verdict (21.3s)
```

The two cases whose assertions on the error message are new, "throws where the letters of the name do not spell the text before the colon" and "fails a line where the title's letters do not spell its acronym", were each seen red against the removed branch, with no bail:

```
agentic mutate site/src/lib/spec.ts --replace "allCapitals.test(word) ? word : [...word][0]" "[...word][0]" --tests "pnpm --dir <root>/site exec vitest run test/spec.test.ts -t 'do not spell'" --out "<scratch>/mutants-spec-ts-throws-2" > "<scratch>/mutate-3.txt" 2>&1
   Duration  394ms (import 74%, tests 15%, transform 9%, worker 1%)
```

Its first line was `red: the cases failed against the mutation (exit 1) (2.2s)`, and `<scratch>/mutants-spec-ts-throws-2/mutant-1.txt` lists both cases as failed.

### The phase's suites

The *Verified by* cell's commands, run from `<root>` at `4003d0b` after `pnpm --dir site install --frozen-lockfile`. Each test file of the *Phase boundary* set at that commit belongs to the unit suite or the end-to-end suite, and the cell names both. Each run wrote its output to a file of `<scratch>`.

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
pnpm --dir site run test:e2e > "<scratch>/run-e2e.txt" 2>&1; echo "e2e $?"
e2e 0
```

The end-to-end run took Google Chrome, and its case "the hero on / names the method in its h1" and the same case on `/ko/` read the title from the tree. The built pages' `<title>` read `AICD: AI-Certified Development` in `site/dist/index.html` and `site/dist/ko/index.html`.

### For phase 2

- The headings of H3 and their anchors hold, and `site/src/content/page.ts` declares them. Phase 2 renames none of them.
- `frame/keep-2.txt` holds the two corrected lines above. Each line phase 2 writes for §7's record of the former name goes into it, as the kept kinds' last row states.
