# Phase 2: 1797474304-the-landing-says-one-thing-in-its-own-words

## What this phase found

**What phase 3 stands on: the names, exports and spellings this phase wrote.** This is the choice `frame/plan.md` *Alternatives considered* leaves to the build in its row on the names phase 3's code uses, which names phase 3's builder as its reader. Each name below stands in commit `761bcff`.

- `site/src/i18n/ui.ts` exports `Piece`, which is `string | { method: 'acronym' | 'name' } | { product: ProductName }`, and `Phrase`, which is `Piece[]`. A line of copy that names the method or a product is a `Phrase`: `{ method: 'acronym' }` and `{ method: 'name' }` stand for the two halves of the specification's title, and `{ product: 'agentic' }` stands for a product's name, linked to its repository. No string of a phrase holds the name. `Strings` now holds `hero` (`heading` in two tones, `text` and `under` as phrases, and `card`, the pull request mock), `problem` (`eyebrow`, `heading`, `text`, `specLink`, the panels `one` and `many`, and `gap`), and `how` (`nav`, `eyebrow`, `heading`, `steps` as `{ title, text }[]`, `principlesLink` and `invariantsLink`). `headline` stays for the final call alone. `listSeparator` is gone with its last caller, the hero.
- `site/src/content/page.ts` exports `spans(lang, phrase, spec?)`, which returns `Span[]` (`{ text, href? }`): it fills each method piece from `titleOf` and each product piece from `products.ts`. It also exports `linkTo(lang, part, spec?)`, which returns the link to the heading `headings[part]` names, in the file of the page's language. `src/components/Phrase.astro` draws a phrase through `spans`. `headings` no longer holds `how`, `why` or `reasons`. `LinePart` no longer holds `name`. `stations`, `Kind`, `Station`, `howPart`, `whyPart`, `tones` and `invariantCount` are gone.
- `site/src/content/products.ts` exports `Product` (`{ name, href }`), `products` (the list of H5, `as const`), `ProductName`, and `productOf(name)`.
- `site/src/lib/spec.ts` no longer holds `stepsOf`, `stationsOf`, `lineOf` with `Line`, `tonesOf` or `leadOf`. `render`, `inline`, `itemsOf`, `tableOf`, `statesOf` and `productsOf` stay, because the lower sections still use them.
- `site/src/components/Logo.astro` takes a `lang` prop and shows `namePart(lang).acronym`. `Header.astro` and `Footer.astro` pass it.
- The lower sections still write the acronym in `ui.ts`: Your part, How IADD differs, the invariants' heading and the FAQ hold it at `761bcff`. H3's unit case, which phase 3 plants, walks every string of both languages. The pieces of a phrase hold the strings `acronym`, `name` and the products' names, so that walk meets those strings and never the method's name.

**A frame statement the build found false: #19's title fails `titleOf` as `titleOf` stands.** `frame/design.md` *User scenarios & acceptance*, the row on the method renamed in the title, says that, given a title whose acronym and name agree as #19 writes it, every place of *Scope* item 4 shows the new name with no edit of `ui.ts`. `frame/plan.md` *Overlap with the release* says the same of the merge order. Issue #19 (`gh issue view 19`, read 2026-12-17) gives the title `AICD, AI-Certified Development`. `titleOf` cuts the name at each space and hyphen and takes each word's first letter, so `AI-Certified Development` gives `ACD`, and the build fails. A unit case with that title, run during this phase, failed with `spec/iadd.md: the initials “ACD” of the title’s name do not spell its acronym “AICD”` (executed). The case that stands now uses a neutral title. *Scope* item 4 keeps `titleOf`'s failures as they stand, so this phase left `titleOf` unchanged. The item that merges second must change either `titleOf`'s rule for a word that is itself an acronym, or the title. Judged against `frame/design.md` *Scope* item 4 and H4.

**The copy follows the default of `frame/questions.md` Q1.** The hero, the problem and How it works are the draft of issue #20 in both languages, with these changes:

- The method's name comes from the title (H3), so the hero's text reads `IADD (Independent AI-Driven Development)` where the draft has AICD.
- The guard refuses one phrase in this phase's part of the draft. The English hero line under the buttons reads "a plugin for Claude Code", and the Korean one reads "Claude Code용 플러그인". The Korean products line is phase 3's.
- The draft's word "certifies" (인증) stands in the hero's text, in step 3 and on the mock's check, as Q1's default keeps it. Q1 notes that the specification at `b3088b9` says cleared.

The guard passes over the tree at `761bcff`, in the unit run below.

**Gap filled: every line the draft does not give, written by `site/copy.md`.** This is a `left to the build` row of *Alternatives considered*, and the owner reads these lines at the pull request (Q1). They are:

- the pull request mock's lines in both languages. Its four rows name a role in plain words (`plans`, `builds`, `reviews`, `certifies`; 설계, 구현, 리뷰, 인증) in place of the role names that `copy.md` pattern 5 quotes. Its check reads "certified at b81d07a", and the line beside its merge button reads "Yours to press.", as the draft gives them.
- the side-by-side's captions, lines and footnotes in both languages. They follow the draft's English description, and the Korean ones are written, not translated.
- the problem's eyebrow and the label of its link, and How it works' two link labels, in both languages.

**Choices from `left to the build` rows.**

- *Each section's layout and sizes, the order of the parts inside it, the navigation's links, each section's id, whether a heading keeps two tones.* The problem's id is `problem`. The hero's `h1` keeps two tones, one sentence each, at `--text-heading` and the bold weight. The problem's and How it works' headings are one tone. How it works lays out its three steps in three columns, which stack at 900px. The navigation drops *Why* and adds no link to the problem, because the case *at 901px the navigation … keeps each label on one line* fails where a longer label is added. Your part's weight is now compared with the problem's.
- *The floor of the count in the case `the Korean copy`, and whether the cases of `count` and `listSeparator` stay.* The floor is 150, down from 300, since the strings of How it works' run and *Why* left `ui.ko`. The case of `listSeparator` went with the function's last caller. The case of `count` stays, because the lower sections' headings still call `count`.
- *Each further place that states the rendering.* This phase rewrote these places for the parts it removed: the header comments of `page.ts`, `ui.ts`, `site.css` and `Home.astro`, the comment of `Logo.astro`, the reduced-motion comment of `site.css`, the comments of the end-to-end cases it changed, and the lines of `site/README.md` on the stat row, the strip, the stations, the diagram, *Why*'s tones, the line's italic part and the opening lead. The workflow's header comment is phase 3's (*Scope* item 11).
- *Each style rule that matches no element.* The rules of the pill, the stat row, the name's two tones, the strip, the rail, the window, the panels, the block on principle 1, *Why*'s reasons and `.lede strong` went. `.chip` stays, because the problem's panels, One commit and the invariants use it.

**Removed earlier than the frame's phase grouping suggests: `lineOf` and `LinePart.name`.** `frame/design.md` `## Removes` names `spec.ts#lineOf`, and its only reader was the hero's pill, which this phase removes. `linePart` stays for the footer and the page's meta until phase 3.

**For phase 3's builder.**

- The final call's heading is drawn at `--text-display-final`, which is larger than the hero's `h1`. So the hero case compares the `h1` with the problem's and How it works' headings alone. Once the final call goes, nothing on the page outsizes the `h1`.
- No case can tell whether `Logo.astro` takes the acronym from the title or writes it as a literal while the two agree. A mutant that writes the literal `IADD` there would pass every case, so it was not run. H3's case reads `ui.ts` alone.

**Cases removed with the parts they held**, as `## Removes` names them:

- in `site/test/spec.test.ts`: the line's `lineOf` cases, *the two tones*, the `invariantCount` cases of *the counts* with the `listSeparator` case, *the diagram’s steps*, *the stations*, *Why*, and the `invariantCount` line of *the headings that state a count*.
- in `site/e2e/site.spec.ts`: the station cases, and the case on the hero's name with the final call, split into the hero case and *the final call on … draws the outcome line in two tones*.
- narrowed in `site/e2e/site.spec.ts`: the right-edge case, the stacking case, the case on the principles' sentences, the hero card case and the reduced-motion case.

**Seen red and mutation claims.** `<scratch>` is this phase's scratch directory. `<scratch>/e2e-top.sh` builds the site with `pnpm --dir site run build` and exits 2 if the build fails. Otherwise it runs `pnpm --dir site exec playwright test -x -g 'opens with the hero|states the message in its h1|primary button'`. `<scratch>/e2e-seams.sh` does the same with `-g 'two-column part|principles. sentences|final call on|Your part on'`.

The new unit cases of `spans` and `linkTo` were seen red against breaks of the two units. The breaks were:

1. the method's acronym given for both pieces;
2. the title read from the English file for any spec;
3. a product's link dropped;
4. a string piece trimmed;
5. a link without its anchor;
6. a link read from the language's own file for any spec.

```
agentic mutate site/src/content/page.ts --replace "if ('method' in piece) return { text: title[piece.method] };" "if ('method' in piece) return { text: title.acronym };" --replace "  const title = titleOf(spec);
  return phrase.map" "  const title = titleOf(specOf('en'));
  return phrase.map" --replace "    return { text: name, href };" "    return { text: name };" --replace "if (typeof piece === 'string') return { text: piece };" "if (typeof piece === 'string') return { text: piece.trim() };" --replace "  return located(spec, lang, headings[part][lang]).href;" "  return specHref(lang);" --replace "  return located(spec, lang, headings[part][lang]).href;" "  return located(specOf(lang), lang, headings[part][lang]).href;" --tests "pnpm --dir site exec vitest run test/spec.test.ts --bail 1" --out "<scratch>/mutants-page"
agentic mutate: 6 mutants, 6 red, 0 SURVIVED, 0 with no verdict (6.4s)
```

The case on the hero's product line was seen red against `productOf` answering the first product, and against Owlery given agentic's link:

```
agentic mutate site/src/content/products.ts --replace "return products.find((p) => p.name === name)!;" "return products[0];" --replace "{ name: 'Owlery', href: 'https://github.com/MichaelYcJo/owlery' }," "{ name: 'Owlery', href: 'https://github.com/MichaelYcJo/AgenticSeal' }," --tests "pnpm --dir site exec vitest run test/spec.test.ts --bail 1" --out "<scratch>/mutants-products"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (9.7s)
```

The cases on the hero's phrases were seen red against Owlery written as plain text in the English line, and against the acronym written as a literal in the English text:

```
agentic mutate site/src/i18n/ui.ts --replace "under: ['Used today in ', { product: 'agentic' }, ', a plugin for Claude Code, and ', { product: 'Owlery' }, ', a desktop app.']," "under: ['Used today in ', { product: 'agentic' }, ', a plugin for Claude Code, and Owlery, a desktop app.']," --replace "      text: [
        { method: 'acronym' },
        '(',
        { method: 'name' }," "      text: [
        'IADD',
        '(',
        { method: 'name' }," --tests "pnpm --dir site exec vitest run test/spec.test.ts --bail 1" --out "<scratch>/mutants-ui"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (2.3s)
```

The new end-to-end cases were seen red against these breaks of `Hero.astro`. The primary button case failed on a button link with an anchor and on the button's short label. The hero case failed on the text drawn without its method pieces and on the heading drawn in one tone.

```
agentic mutate site/src/components/Hero.astro --replace "href={specHref(lang)} hreflang={lang}>{ui[lang].readSpec}" "href={specHref(lang, 'top')} hreflang={lang}>{ui[lang].readSpec}" --replace "{ui[lang].readSpec}</a>" "{ui[lang].readSpecShort}</a>" --replace '<p class="lede"><Phrase lang={lang} phrase={t.text} /></p>' '<p class="lede">{t.text.filter((p) => typeof p === "string").join("")}</p>' --replace '{t.heading[0]}<span class="soft">{t.heading[1]}</span>' '{t.heading[0]}{t.heading[1]}' --tests "sh <scratch>/e2e-top.sh" --out "<scratch>/mutants-hero"
agentic mutate: 4 mutants, 4 red, 0 SURVIVED, 0 with no verdict (37.1s)
```

The hero case was seen red against the logo showing the title's name in place of its acronym. Its failing line was `Expected: "IADD"`, `Received: "Independent AI-Driven Development"`.

```
agentic mutate site/src/components/Logo.astro --replace "const { acronym } = namePart(lang);" "const { name: acronym } = namePart(lang);" --tests "sh <scratch>/e2e-top.sh" --out "<scratch>/mutants-logo"
red: the cases failed against the mutation (exit 1) (12.1s)
```

The case on the top of the page was seen red against the problem's link without its anchor, and against How it works' invariants link without its anchor. Each failed at `Expected pattern: /\/spec\/iadd\.md#.+$/`. A first run of these breaks called `specHref`, which neither component imports, so the build failed (exit 2). That run is not counted.

```
agentic mutate site/src/components/Problem.astro --replace "href={linkTo(lang, 'differs')}" "href={linkTo(lang, 'differs').split('#')[0]}" --tests "sh <scratch>/e2e-top.sh" --out "<scratch>/mutants-problem-2"
red: the cases failed against the mutation (exit 1) (11.9s)
agentic mutate site/src/components/How.astro --replace "href={linkTo(lang, 'invariants')}" "href={linkTo(lang, 'invariants').split('#')[0]}" --tests "sh <scratch>/e2e-top.sh" --out "<scratch>/mutants-how-2"
red: the cases failed against the mutation (exit 1) (12.0s)
```

The same case was seen red against the problem's panels drawn without their class, and against How it works placed before the problem:

```
agentic mutate site/src/components/Problem.astro --replace "href={linkTo(lang, 'differs')}" "href={specHref(lang)}" --replace '<div class="vs good">' '<div class="good">' --tests "sh <scratch>/e2e-top.sh" --out "<scratch>/mutants-problem"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (12.7s)
agentic mutate site/src/components/Home.astro --replace "    <Problem lang={lang} />
    <How lang={lang} />" "    <How lang={lang} />
    <Problem lang={lang} />" --tests "sh <scratch>/e2e-top.sh" --out "<scratch>/mutants-home"
red: the cases failed against the mutation (exit 1) (6.9s)
```

In the first of those two runs, mutant 1 is the build failure named above, and only mutant 2, the panels, counts.

**The seams the change touches.** Each is a behaviour a case held that the change moved or narrowed, and each was broken under its case after the commit. The breaks were:

- the problem's panels left out of the stacking rule: the case in `site/e2e/site.spec.ts` that opens *at 390px each two-column part*, where the case now reads `#problem` in place of `#why`;
- the principles' sentences shown at 560px: *at 390px … leaves out the principles' sentences*;
- the final call's heading drawn in one tone: *the final call on … draws the outcome line in two tones*, which was split out of the old hero case;
- Your part placed before How it works: *Your part on … follows How it works*;
- a Korean string holding 당신: *the Korean copy*, whose floor this phase lowered.

Each case failed.

```
agentic mutate site/src/styles/site.css --replace "  .versus,
  .prods," "  .prods," --replace "  .plist .first {
    display: none;" "  .plist .first {
    display: inline;" --tests "sh <scratch>/e2e-seams.sh" --out "<scratch>/mutants-seams-css"
agentic mutate: 2 mutants, 2 red, 0 SURVIVED, 0 with no verdict (16.2s)
agentic mutate site/src/components/Final.astro --replace '{t.headline[0]}<span class="soft">{t.headline[1]}</span>' '{t.headline[0]}{t.headline[1]}' --tests "sh <scratch>/e2e-seams.sh" --out "<scratch>/mutants-seams-final"
red: the cases failed against the mutation (exit 1) (12.3s)
agentic mutate site/src/components/Home.astro --replace "    <How lang={lang} />
    <YourPart lang={lang} />" "    <YourPart lang={lang} />
    <How lang={lang} />" --tests "sh <scratch>/e2e-seams.sh" --out "<scratch>/mutants-seams-home"
red: the cases failed against the mutation (exit 1) (7.5s)
agentic mutate site/src/i18n/ui.ts --replace "eyebrow: '문제'," "eyebrow: '당신의 문제'," --tests "pnpm --dir site exec vitest run test/spec.test.ts --bail 1" --out "<scratch>/mutants-seams-ko"
red: the cases failed against the mutation (exit 1) (1.3s)
```

**Runs.** The suites of the *Verified by* cell ran over the tree of `761bcff`, from the repository's top level. Each exited 0:

- `pnpm --dir site run check` (0 errors, 0 warnings, 0 hints);
- `pnpm --dir site run test` (105 cases in the four unit files; the copied-sentence guard read every text file under `site/`);
- `pnpm --dir site run build`;
- `pnpm --dir site run linkcheck`;
- `pnpm --dir site run test:e2e` in Google Chrome (52 cases of `e2e/site.spec.ts`).

The end-to-end run is the real path for the cases of the *Verified by* cell. `agentory/config.json` declares no `Fast checks` key, so no run was taken for one.
