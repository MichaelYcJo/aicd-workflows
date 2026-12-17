# Phase 3: 1797474304-the-landing-says-one-thing-in-its-own-words

## What this phase found

**The frame holds for this phase, as its correction row corrects it.** The correction row of `frame/plan.md` *Judgments of the run* on the renamed title changes nothing this phase builds, and `titleOf` and its failures stand as `frame/design.md` *Scope* item 4 states. Each coordinate of *Technical context* and of the design's `## Removes` that this phase removes stood at the commit the phase started from, `6ea0d59`.

**A departure from *Scope* item 9: the built-page case narrows the guard's rule by one run.** *Scope* item 9 asks the case to cut both specification files "by the guard's own rule". By that rule, the specification's line of links to its two languages is a sentence, because `site/test/copied.ts#sentences` counts the dot between the two names as a word. The footer's last line draws the same two names around the same dot as the links to the two pages, so the case failed on `/` and `/ko/` with the guard's rule as it stands. The page copies no sentence there, so the case was fixed and not the footer, by contract rule 18. The case keeps the guard's `sentences` and leaves out a run that holds fewer than `minWords` words once a word with no letter or digit is left out. A probe ran `sentences` over both files and the narrowed filter: it read 510 runs and left out 2, both that line, one from each file. The guard itself (`copied.ts`, `no-copied-sentence.test.ts`) is unchanged. Judged against `frame/design.md` *Scope* item 9 and contract rule 18.

**What the build took from the names phase 2 wrote.** This is the `left to the build` row of *Alternatives considered* on the names phase 3's code uses.

- `linkTo(lang, part, spec?)` in `site/src/content/page.ts` now takes a `Link`: a key of `headings` or of `rows`. For `states`, it finds the names row by `rows.states` and links the heading the row stands under. Every link of the page goes through it. `asksPart`, `promisesPart`, `statesPart`, `linePart`, `productsPart`, `differsPart`, `invariantsPart`, `principlesPart` and `kept` are gone.
- `textOf(lang, phrase, spec?)` joins a phrase's spans as plain text. `meta(lang, spec?)` fills the page's title from `ui[lang].meta.title`, a `Phrase`, and gives `ui[lang].meta.description` as it stands.
- `Strings` holds `meta`, `footerLine` (a `Phrase`), `commit` with its own `states` (`{ name, line }[]`), `note` (`{ before, link, after }`) and `branchNote`, `yourPart` (`heading`, `text`, `specLink`), `products` (`heading`, `lines` keyed by `ProductName`, `note` as a `Phrase`) and `faq.items` as `{ q: Phrase; a: Phrase }[]`. `headline`, `differs`, `invariants`, `principles`, `finalRead`, `finalReadNote`, `viewOnGithub`, `Head`, `Counted`, `count`, `sentenceStart` and the number words are gone.
- `site/src/lib/spec.ts` keeps `parseSpec`, `findSection`, `specOf`, `titleOf`, `rowOf`, `specHref`, `section`, `anchors` and `plain`.

**Gap filled, and choices from `left to the build` rows: every line of copy the draft does not give.** The owner reads these at the pull request (`frame/questions.md` Q1). Each was written by `site/copy.md`.

- The page's title names the method, from the title, then the hero's message. The description says what the method does in one sentence. The footer's line says that the page's copy comes from the specification, written in English and in Korean.
- The timeline's states, chips and verdicts are new. The lines at `6ea0d59` said "the closing records", which `site/copy.md` pattern 5 quotes as a coined word with no explanation. They also drew a commit that touched those records alone and did not lapse the result, which is an edge case of the kind pattern 6 names. That commit left the branch, and the states read "Certified", "Lapsed" and "Not certified", in the draft's word. The labels of the two links of the certified section and the Korean label of the states link are new.
- The FAQ keeps its heading at `6ea0d59` and loses its sub-line, since the footer links both files of the specification.

**The copy follows Q1's default, with two points for the owner.** The four sections are the draft of issue #20 in both languages, the method's name filled from the title (H3). The guard refused one phrase of this phase's part, the Korean products line, which reads "Claude Code용 플러그인입니다." The two points are for the owner at Q1:

- The draft's second and third FAQ answers restate facts that `site/copy.md` *Each fact is said once* gives to How it works' step 1 (a call written down with its reason) and to the products (the products that run the method). `site/copy.md` *The sections, in order* writes the FAQ "from the sections each answer restates", so the file's two sections disagree on the FAQ. The build kept the draft, because Q1's default is the draft.
- Your part keeps the draft's clause on merging into a working branch. `site/copy.md` pattern 6 quotes the same case as an edge case in its earlier wording.

**Choices from the `left to the build` row on each section's layout, ids, navigation and tones.** Section ids stay as they were (`commit`, `your-part`, `products`, `faq`). The navigation links How it works, the certified section, Your part, the products and the FAQ, in the page's order. Every heading but the hero's is one tone, so the hero's `h1` is the one two-tone heading. The certified section's note stands under its text, above the link to the states. The timeline keeps its three state buttons. Your part is the problem's layout: the heading, then the text and the link. A product's card holds its name, its line and its repository, with no picture window and no tag, since both read the specification's §8 table.

**Choices from the row on the floor of *the Korean copy*, `count` and `listSeparator`.** The floor is 100, since the lower sections' Korean strings shrank. `count` and its case went with their last caller, the headings that counted the invariants, the principles and the products.

**Choices from the row on further places that state the rendering, and the style rules that match nothing.** This phase rewrote the header comments of `spec.ts`, `page.ts`, `ui.ts`, `Commit.astro`, `OneCommit.tsx`, `YourPart.astro`, `Products.astro`, `Faq.astro`, `Footer.astro` and `Home.astro`, and the comments of `site.css` on the breakpoints, the two tones, a section and the states' line. `Box.astro`'s comment still named *Why* after phase 2 moved the boxes into the problem, and now names the problem. The style rules that went are those of the comparison, the invariants, the principles, the final call, Your part's parts and the line on how it grows, the products' window and tag, the FAQ's sub-line, the two tones of a section's and the certified section's heading, and the capital the states' definitions were given, with their rules at 900px and 560px. The rule `.commit-note` is new.

**A constraint for whoever edits `site/README.md`.** Phase 1's case in `site/test/copy-document.test.ts` holds that one paragraph of the README links `copy.md`. The README's rows of *Where to change what* and *When the specification changes* name `copy.md` as code and not as a link.

**For whoever reads the hero case.** The final call went, so the case in `site/e2e/site.spec.ts` on the hero's `h1` now compares it with the heading of every section under it. No case can tell whether `Logo.astro` takes the acronym from the title or writes it as a literal while the two agree, as phase 2 found. H3's case reads `ui.ts` alone.

**Cases removed with the parts they held**, as `frame/design.md` `## Removes` names them:

- in `site/test/spec.test.ts`: *render*, *the line*, *the counts*, *the products*, *the items of an ordered list*, *the first sentence of an item*, *the tables*, `statesOf`'s cases and the states read from the names row, *the headings that state a count*, *meta*, *Your part* and *the FAQ*. The cases on finding a heading, on the anchors, on the title, on the row lookup and on the line of copy stay, the first moved onto `linkTo`.
- in `site/e2e/site.spec.ts`: the final call's case, *§3's table*, and the case on the principles' sentences at 390px.
- narrowed or rewritten in `site/e2e/site.spec.ts`: the order case of phase 2, now over every section, the footer and the parts that went; the two-tone case, which now holds the one two-tone heading; Your part's case; and the stacking case, which reads Your part's head in place of the invariants' grids.

**Seen red and mutation claims.** `<scratch>` is this phase's scratch directory. `<scratch>/e2e-p3.sh` builds the site with `pnpm --dir site run build` and exits 2 if the build fails. Otherwise it runs `pnpm --dir site exec playwright test -x -g` over the cases on the sections' order, the built page, the certified section, Your part, the products, the stacking, the two-tone headings and the hero. A run of one mutant prints its verdict first and the runner's lines after it, so the line given below such a run is its verdict line.

The unit cases of `linkTo`, `textOf` and `meta` were seen red against breaks of those units. The breaks were:

1. the link to the states with no anchor;
2. a heading's link read from the language's own file for any spec;
3. the page's title read from the language's own file for any spec;
4. the description left empty;
5. a phrase's spans joined with a space.

The cases that failed were *links states in the en file at the anchor of its heading*, *still resolves a heading whose number moved*, and *fills the en page’s title from the specification’s title*, the last for breaks 3 to 5.

```
agentic mutate site/src/content/page.ts --replace "  if (part in rows) return specHref(lang, rowOf(spec, rows[part as keyof typeof rows][lang]).anchor);" "  if (part in rows) return specHref(lang);" --replace "  return specHref(lang, findSection(spec, headings[part as keyof typeof headings][lang]).anchor);" "  return specHref(lang, findSection(specOf(lang), headings[part as keyof typeof headings][lang]).anchor);" --replace "  return { title: textOf(lang, title, spec), description };" "  return { title: textOf(lang, title), description };" --replace "  return { title: textOf(lang, title, spec), description };" "  return { title: textOf(lang, title, spec), description: '' };" --replace "    .join('');" "    .join(' ');" --tests "pnpm --dir site exec vitest run test/spec.test.ts --bail 1" --out "<scratch>/mutants-page"
agentic mutate: 5 mutants, 5 red, 0 SURVIVED, 0 with no verdict (4.3s)
```

H3's unit case, *writes the method’s acronym and name in no … string of the copy*, was seen red against the acronym written into the English products line and against the name written into the Korean footer line. The case *the Korean copy* was seen red against 당신 written into the Korean products heading.

```
agentic mutate site/src/i18n/ui.ts --replace "      note: [{ method: 'acronym' }, ' is the method, and each product decides its own details.']," "      note: ['IADD is the method, and each product decides its own details.']," --replace "    footerLine: ['이 페이지의 내용은 모두 ', { method: 'acronym' }, ' 명세에서" "    footerLine: ['이 페이지의 내용은 모두 Independent AI-Driven Development', ' 명세에서" --replace "      heading: '지금 써 보기'," "      heading: '당신이 지금 써 보기'," --tests "pnpm --dir site exec vitest run test/spec.test.ts --bail 1" --out "<scratch>/mutants-ui"
agentic mutate: 3 mutants, 3 red, 0 SURVIVED, 0 with no verdict (3.2s)
```

The case on the sections' order was seen red against Your part placed before the certified section:

```
agentic mutate site/src/components/Home.astro --replace "    <Commit lang={lang} />
    <YourPart lang={lang} />" "    <YourPart lang={lang} />
    <Commit lang={lang} />" --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-home"
red: the cases failed against the mutation (exit 1) (10.3s)
```

The built-page case, *shows no sentence of the specification*, was seen red against the footer's line rendered from the first paragraph of the specification's §1. The source guard cannot see that break, since no source file holds the sentence. The case on the products, the FAQ and the footer was seen red against the footer's products column with its first product dropped.

```
agentic mutate site/src/components/Footer.astro --replace "const repository = 'https://github.com/MichaelYcJo/iadd-workflows';
---

<footer class=\"footer\">
  <div class=\"wrap\">
    <div class=\"cols\">
      <div>
        <Logo lang={lang} href={logoHref} />
        <p class=\"footer-line\"><Phrase lang={lang} phrase={t.footerLine} /></p>" "const repository = 'https://github.com/MichaelYcJo/iadd-workflows';
const { findSection, plain, specOf } = await import('../lib/spec');
const shown = plain(findSection(specOf(lang), lang === 'en' ? 'What IADD is' : 'IADD란').nodes.slice(0, 1));
---

<footer class=\"footer\">
  <div class=\"wrap\">
    <div class=\"cols\">
      <div>
        <Logo lang={lang} href={logoHref} />
        <p class=\"footer-line\">{shown}</p>" --replace "            products.map((p) => (
              <li>
                <a href={p.href}>{p.name}</a>" "            products.slice(1).map((p) => (
              <li>
                <a href={p.href}>{p.name}</a>" --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-footer"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (15.4s)
```

The failing line of the first mutant listed the sentences of §1 the case found on `/`.

The case on the certified section was seen red against the note's link pointed at the states' heading, against the note drawn without its opening words, and against each state button showing its name in place of its line. The case on Your part was seen red against its link without its anchor. The case on the products was seen red against the cards in reverse order and against every card given agentic's line.

```
agentic mutate site/src/components/Commit.astro --replace "<a href={linkTo(lang, 'promises')} hreflang={lang}>" "<a href={linkTo(lang, 'states')} hreflang={lang}>" --replace "{t.note.before}<a" "<a" --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-commit"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (19.4s)
agentic mutate site/src/components/OneCommit.tsx --replace '<span className="def">{s.line}</span>' '<span className="def">{s.name}</span>' --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-onecommit"
red: the cases failed against the mutation (exit 1) (14.9s)
agentic mutate site/src/components/YourPart.astro --replace "href={linkTo(lang, 'asks')}" "href={linkTo(lang, 'asks').split('#')[0]}" --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-yourpart"
red: the cases failed against the mutation (exit 1) (15.2s)
agentic mutate site/src/components/Products.astro --replace "        products.map((p) => (" "        [...products].reverse().map((p) => (" --replace "              <p>{t.lines[p.name]}</p>" "              <p>{t.lines.agentic}</p>" --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-products"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (24.1s)
```

**The seams the change touches.** Each is a behaviour a case held that the change narrowed or widened, broken under its case after the commit. The breaks were:

- the products' cards left out of the stacking rule at 900px: the case in `site/e2e/site.spec.ts` that opens *at 390px each two-column part*, narrowed by this phase;
- the hero's `h1` left out of the balancing rule: *every two-tone heading … balances its lines*, whose floor this phase lowered to one heading;
- the certified section's heading drawn at the final call's size: *the hero on … states the message in its h1*, which now compares the `h1` with every section's heading.

Each case failed.

```
agentic mutate site/src/styles/site.css --replace "  .versus,
  .prods {
    grid-template-columns: minmax(0, 1fr);" "  .versus {
    grid-template-columns: minmax(0, 1fr);" --replace ".hero h1,
.head h2,
.commit h2,
.faq h2 {
  text-wrap: balance;" ".head h2,
.commit h2,
.faq h2 {
  text-wrap: balance;" --replace ".commit h2 {
  font-size: var(--text-heading-commit);" ".commit h2 {
  font-size: var(--text-display-final);" --tests "sh <scratch>/e2e-p3.sh" --out "<scratch>/mutants-seams-css"
agentic mutate: 3 mutants, 3 red, 0 SURVIVED, 0 with no verdict (17.1s)
```

The seams of `linkTo`, which now carries every link the removed parts carried, and of the names row, now found through `linkTo`, are held by the first and second breaks of `page.ts` above.

**Runs.** The suites of the *Verified by* cell ran over the tree of `644612f`, from the repository's top level. Each exited 0:

- `pnpm --dir site run check` (0 errors, 0 warnings, 0 hints);
- `pnpm --dir site run test` (70 cases in the four unit files; the copied-sentence guard read every text file under `site/`, and phase 1's case read `site/README.md`);
- `pnpm --dir site run build` (3 pages);
- `pnpm --dir site run linkcheck` (106 links);
- `pnpm --dir site run test:e2e` in Google Chrome (52 cases of `e2e/site.spec.ts`).

The end-to-end run on the built `/` and `/ko/` is the real path for the sections' order, the visuals and the page's freedom from the specification's sentences. The unit run is the real path for the ties, reading both specification files in the tree, and for the copy document. `agentory/config.json` declares no `Fast checks` key, so no run was taken for one.
