# Phase 1: 1797474304-the-landing-says-one-thing-in-its-own-words

## What this phase found

**A departure from *Scope* item 1: one pattern's example is not taken from `site/src/i18n/ui.ts`.** `frame/design.md` *Scope* item 1 asks for each pattern of the issue's item 3 with an example taken from `ui.ts` at `b3088b9`. The issue's example of the specification's phrase for a product, Owlery's harness cell, stands in `spec/iadd.md` line 162 and `spec/iadd.ko.md` line 162, the table of §8, which the site rendered; `grep -rn daemon site/src` prints nothing (executed). That cell is a table cell of three words or more, so the copied-sentence guard refuses it in `site/copy.md`, and the same item says the file quotes no sentence of the specification. `site/copy.md` pattern 7 quotes `ui.ts`'s products sub-line, "Each picks its own harness, workflow and records, and writes them down in its own documents.", and names the §8 harness cells by place without quoting them. Judged against `frame/design.md` *Scope* item 1 and *Grounding*, the draft copy and the guard.

**The links each section carries (H2), for the builders of phases 2 and 3.** H2 fixes one placement: *What a cleared inspection promises* in the certified section's note. `site/copy.md` *The sections, in order* places the rest: §3 *How IADD differs* in the problem; §4 *The principles* and §5 *The invariants of every workflow* in How it works; the heading over the names row, for the states' definitions, in the certified section beside the timeline; *What IADD asks of the person* in Your part. The products, the FAQ and the hero carry no heading link, and the primary button, the navigation's button and the footer lead to the whole file. The grounds are that each section links the part of the specification it is written from, which the table's *Written from* column names, and that the issue's draft gives no other placement. Judged against `frame/design.md` H2 and *Scope* items 2 and 5.

**Each fact's section, for the builders of phases 2 and 3.** `site/copy.md` *Each fact is said once* gives each fact of the issue's draft one section. The hero's line under the buttons names the products, and the products section says what each does; the file counts that as a name in two places and a fact in one. The person's merge is Your part's alone, so How it works' steps and the FAQ do not restate it. Judged against issue #20 *Done when*, the first item's "each fact is said once", and the draft's sections.

**`site/copy.md` leaves the word for the inspection's result to Q1.** The draft calls it a certificate, and the specification at `b3088b9` says cleared (`frame/questions.md` Q1). The file names the section by the issue's own wording, "what a cleared inspection means at one commit", and calls the result "the inspection's result", so the word stays the owner's at the pull request. Judged against `frame/questions.md` Q1.

**`site/copy.md` states the landing the work arrives at, and phases 2 and 3 bring the tree to it.** At this phase's commit, `ui.ts` still writes the name and the build still renders the specification; the README's first paragraph, *Where to change what* and *When the specification changes* still describe the rendering, which `frame/plan.md` *Phases* row 1 leaves to phases 2 and 3. The file names `src/content/products.ts` by the path H5 gives it, before phase 2 creates it.

**The case stands in a new file, `site/test/copy-document.test.ts`.** No test of `site/test/` reads `site/README.md` or a document of `site/` (`grep -rln README site/test site/e2e` printed only `site/test/copied.ts`, whose walk reads every text file), so no group holds the case. Judged against `skills/implement/SKILL.md` *A new test starts from its group*. The case reads the README with `remark-parse`, takes the one paragraph holding a link that resolves to `site/copy.md`, and holds that the paragraph says to read it first and that the file stands there with its heading.

The case was seen red against the commit before the change, failing at line 35 on the link it looks for:

```
agentic red --from 9fd7ad7 --tests "pnpm --dir site exec vitest run test/copy-document.test.ts" site/README.md site/copy.md
agentic red: red (exit 1 with the paths as 9fd7ad7 holds them, exit 0 at HEAD 0c1d4bf; 1 of 2 paths did not stand at 9fd7ad7, and 1 files of HEAD's were taken out; 1.3s): a file HEAD holds under the paths did not stand at 9fd7ad7, so a case that loads one fails at its import whatever the change did; read the failing line above
```

The case imports no file of the two paths, and its failing line was `expected [] to have a length of 1 but got +0` at `test/copy-document.test.ts:35`, the link guard. The mutation claim on the README's sentence: mutant 1 drops "first" and fails at line 36, the sentence guard; mutant 2 points the link at another file and fails at line 35, the link guard.

```
agentic mutate site/README.md --replace 'reads [`copy.md`](copy.md) first' 'reads [`copy.md`](copy.md)' --replace '](copy.md) first' '](copy-draft.md) first' --tests "pnpm --dir site exec vitest run test/copy-document.test.ts" --out "<scratch>/mutants-readme"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (1.3s)
```

The mutation claim on the file standing at the link: the mutant renames the file's heading and fails at line 38. A run of one mutant prints its verdict first and vitest's lines after it, so the line below is the verdict line.

```
agentic mutate site/copy.md --replace '# How the landing is written' '# How the landing reads' --tests "pnpm --dir site exec vitest run test/copy-document.test.ts" --out "<scratch>/mutants-copy"
red: the cases failed against the mutation (exit 1) (0.9s)
```

`<scratch>` is this phase's scratch directory. The phase touches no seam: no case held a behaviour the change removes, moves or narrows, and the README gains a paragraph.

**Runs.** The suite of the *Verified by* cell, at `7ab87a1`, `pnpm --dir site run test`, exit 0, over `test/copy-document.test.ts`, `test/no-copied-sentence.test.ts`, `test/spec.test.ts` and `test/tokens.test.ts`; the copied-sentence guard read `site/copy.md` and `site/README.md` in that run. No end-to-end file reads a path the phase changed. The new test file was typechecked alone with `pnpm exec tsc -p <scratch>/tsconfig.json`, a config extending `site/tsconfig.json` over that file and `test/copied.ts`, exit 0. `agentory/config.json` declares no `Fast checks` key, so no run was taken for one.
