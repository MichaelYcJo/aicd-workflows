# Review round 1: 1797474304-the-landing-says-one-thing-in-its-own-words

```iadd
target: 4650bf1 against origin/main
```

This is the first round, over the whole range from `b3088b9` to `4650bf1`. No earlier round exists, so no fact is carried; each verdict below was reached at `4650bf1`. In the commands this record quotes, `<root>` is the repository's top level in the round's clone, and `<scratch>` is the round's scratch directory outside the repository.

## Findings

### 1. The page states four facts in two sections each, against the rule of `site/copy.md` that each fact is said once

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:242`, `site/src/i18n/ui.ts:244`, `site/src/i18n/ui.ts:427`, `site/src/i18n/ui.ts:431`, `site/src/i18n/ui.ts:463`, `site/src/i18n/ui.ts:465`, `site/src/i18n/ui.ts:648`, `site/src/i18n/ui.ts:652`, `site/copy.md:52-66`, `agentory/threads/1797474304-the-landing-says-one-thing-in-its-own-words/gaps.md:9`
evidence: executed `git grep -n -F 'with its reason' -- site/src/i18n/ui.ts`, `git grep -n -F '이유와 함께' -- site/src/i18n/ui.ts`, `git grep -n -i -e 'plugin' -e '플러그인' -e 'desktop app' -e '데스크톱 앱' -- site/src/i18n/ui.ts` and `git grep -n -i -e 'merge' -e '머지' -- site/src/i18n/ui.ts` at `4650bf1`; read `site/copy.md:52-66`, `site/src/i18n/ui.ts:232-435`, `site/src/i18n/ui.ts:454-656`
```

Why it matters: issue #20 asks the copy document to state "that each fact is said once on the page", and `frame/design.md` *Scope* item 10 has the copy written by that document. `site/copy.md:54` states the rule: a fact stands in the text of one section, the one its table gives, and no other section's text states it again. It also says a product's name may stand in two places but a fact about the product stands in one. The next person who edits the copy reads `copy.md` first, by `site/README.md:5`, and finds the page breaking the rule it was written by. The issue's own complaint was a fact said in six places.

I listed the instances by taking the table at `site/copy.md:56-66` apart, fact by fact, and reading every section's text in `ui.ts` for each fact, in both languages. The searches above printed the lines. Four facts stand twice:

- *A later call is written down with its reason for the person to overturn* belongs to How it works, step 1 (`ui.ts:325`, `ui.ts:546`). The FAQ's second answer states it again (`ui.ts:427`, `ui.ts:648`).
- *The person decides what ships and merges* belongs to Your part (`ui.ts:401`, `ui.ts:622`). The hero's text states it again in its last sentence, "You read the result and decide whether to merge." (`ui.ts:242`), and "사람은 그 결과를 보고 머지할지 정합니다." (`ui.ts:463`). Phase 1 claimed in `trail/phases/phase-1.md`: "The person's merge is Your part's alone, so How it works' steps and the FAQ do not restate it." `ui.ts:242` states it in the hero.
- *What each product is* belongs to the products (`ui.ts:409-410`, `ui.ts:630-631`). The hero's line under the buttons also says that agentic is a plugin for Claude Code and Owlery a desktop app (`ui.ts:244`, `ui.ts:465`). That is a fact about each product, and the names alone are not.
- *Which products run the method* belongs to the products. The FAQ's third answer names both products again as the products that run it (`ui.ts:431`, `ui.ts:652`).

Each of these lines comes from the issue's draft, and `frame/questions.md` Q1 gives the copy to the owner's look. `gaps.md:9` puts the two FAQ answers to the owner as points that conflict with `copy.md`, but not the hero's last sentence or the hero's line under the buttons. So the owner, acting on that row, weighs only half of the conflict. The searches match words, so they are a sample. A restatement in other words escapes them, and the fact-by-fact reading above is what lists the class.

The fix below cuts the restatements from the copy. If the owner keeps the draft's lines at Q1, the fix pass instead narrows `site/copy.md` *Each fact is said once* in the same commit, so that the document allows each line the page keeps. Either way, the fix pass rewrites `gaps.md:9` to name every line the fix leaves for the owner.

```ts
// site/src/i18n/ui.ts, English object
      text: [
        { method: 'acronym' },
        ' (',
        { method: 'name' },
        ') is a way of running AI coding agents. One AI builds the change. A different AI, one that wrote none of it, checks it against the issue and certifies a single commit.',
      ],
      under: ['Used today in ', { product: 'agentic' }, ' and ', { product: 'Owlery' }, '.'],
// faq.items: drop the item whose q is 'What if an agent makes a wrong call while I’m away?', and give the third:
        {
          q: ['Is ', { method: 'acronym' }, ' something I install?'],
          a: ['No, it’s a method. You install a product that runs it.'],
        },

// site/src/i18n/ui.ts, Korean object
      text: [
        { method: 'acronym' },
        '(',
        { method: 'name' },
        ')는 AI 코딩 에이전트를 운영하는 방법입니다. 한 AI가 변경을 만들면, 그 코드를 한 줄도 쓰지 않은 다른 AI가 이슈와 대조해 확인하고 커밋 하나를 인증합니다.',
      ],
      under: ['지금 ', { product: 'agentic' }, '과 ', { product: 'Owlery' }, '에서 쓸 수 있습니다.'],
// faq.items: drop the item whose q is '자리를 비운 사이 에이전트가 잘못 정하면요?', and give the third:
        {
          q: [{ method: 'acronym' }, '는 설치하는 도구인가요?'],
          a: ['아닙니다. 방법입니다. 설치하는 것은 이 방법으로 돌아가는 제품입니다.'],
        },
```

```iadd
verdict: fixed e9ab5e5
answer: Applied the paste-ready fix in both languages, by the correction row of `frame/plan.md` *Judgments of the run* committed at 86b2474: the hero's text drops its last sentence on the merge, the hero's line under the buttons names agentic and Owlery without saying what each is, the FAQ drops its question on a wrong call made while the person is away, whose answer stated no fact of its own once step 1's was cut, and the FAQ's answer on installing names no product; `site/copy.md` stands as it was, and `gaps.md` *Not verified*, the row on the certified section to the footer, now names each draft line the fix rewrote. My own reading of each section against the table of `site/copy.md` *Each fact is said once* found no fifth fact stated twice; the hero still states the message and the pull request mock still pictures it, which the table of sections gives the hero. The evidence commands, rerun at e9ab5e5, still print: `with its reason` and `이유와 함께` at How it works' step 1 alone (`ui.ts:325`, `ui.ts:542`); plugin and desktop app only in the products' lines (`ui.ts:409-410`, `ui.ts:626-627`); merge in the `Strings` type, the mock's alt text and button, the certified section's verdict and gate, Your part, and the page's meta description in both languages (`ui.ts:234`, `ui.ts:451`). The description stands because it is the page's summary for a search result and not the text of a section, which is what *Each fact is said once* governs. The unit, check, build, link and end-to-end runs passed at e9ab5e5, the copied-sentence guard among them. These records state the old lines at their own commits and stay as history: `trail/phases/phase-1.md` on the merge being Your part's alone, `trail/phases/phase-2.md` on the hero's line under the buttons reading "a plugin for Claude Code" and "Claude Code용 플러그인", and `trail/phases/phase-3.md` on the copy keeping the draft's FAQ answers and Your part's clause. HEAD holds the rewritten lines above.
```

### 2. Your part keeps the edge case of merging into a working branch, which pattern 6 of `site/copy.md` names as one the landing leaves out

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:401`, `site/src/i18n/ui.ts:622`, `site/copy.md:83`
evidence: executed `git grep -n -e 'working branch' -e '작업용 브랜치' -- site/src/i18n/ui.ts site/copy.md` at `4650bf1`; executed `git grep -n -i 'integration branch' b3088b9 -- site/src/i18n/ui.ts`; read `site/copy.md:83`, `spec/iadd.md:78`
```

Why it matters: issue #20 item 3 lists "an integration branch you named up front" as an edge case a first visit does not need. `site/copy.md:83`, pattern 6, quotes that line from `b3088b9` and says the landing leaves such a case in the specification. Your part now says "If you allow it at the start, the agents can merge into a working branch, and a release always waits for you." (`ui.ts:401`), and "처음에 허락해 두면 작업용 브랜치까지는 에이전트가 머지할 수 있고" (`ui.ts:622`). That is the same case as the quoted line at `b3088b9` (`ui.ts:694` there), the merge the person delegates in advance by `spec/iadd.md:78`, in other words. The clause is the issue's draft, and `trail/phases/phase-3.md` and `gaps.md:9` put it to the owner at Q1. The page still ships against the document whoever next edits it reads first. If the owner keeps the clause, the fix pass narrows pattern 6 in `site/copy.md` in the same commit instead.

```ts
// site/src/i18n/ui.ts, English yourPart.text
      text: 'Your work moves to the two ends of the run. At the start, you write a clear issue and the project rules the agents follow. At the end, you read the result and merge, and a release always waits for you.',
// site/src/i18n/ui.ts, Korean yourPart.text
      text: '사람의 일은 작업의 양 끝으로 옮겨 갑니다. 처음에는 분명한 이슈와 에이전트가 따를 프로젝트 규칙을 쓰고, 끝에서는 결과를 읽고 머지합니다. 릴리스는 언제나 사람이 직접 내보냅니다.',
```

```iadd
verdict: fixed e9ab5e5
answer: Applied the paste-ready fix in both languages: Your part now says the person reads the result and merges and that a release always waits for the person, with no clause on merging into a working branch (`ui.ts:401`, `ui.ts:618`); pattern 6 of `site/copy.md` stands as it was, by the correction row at 86b2474. The evidence command `git grep -n -e 'working branch' -e '작업용 브랜치' -- site/src/i18n/ui.ts site/copy.md`, rerun at e9ab5e5, prints nothing. `trail/phases/phase-3.md`, which says Your part keeps the clause, stays as history of 644612f.
```

### 3. No case fails where the logo writes the method's acronym as a literal, so the logo's half of H3 is unheld

```iadd
severity: should
kind: promise not shown
location: `site/src/components/Logo.astro:14-23`, `site/test/spec.test.ts:194-201`
evidence: executed `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "sh <scratch>/e2e-logo.sh"` (SURVIVED, 6 passed); executed `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "pnpm --dir site exec vitest run test/test_tmp_logo.test.ts"` (red, 2 failed); read `site/e2e/site.spec.ts:206-209`, `site/test/spec.test.ts:194-201`
```

Why it matters: `frame/design.md` *Scope* item 4 promises that the title's acronym fills every place the landing names the method, the logo among them, and `site/copy.md:21` tells the next editor the same. The logo shows on every page, in the navigation and in the footer. The code keeps the promise today (`Logo.astro:14`, `namePart(lang)`). But H3's unit case reads `ui.ts` alone (`spec.test.ts:196-201`). The end-to-end hero case compares the logo with the acronym the specification file holds today (`site/e2e/site.spec.ts:206-209`), and a literal `IADD` equals it. The break above, a literal `IADD` in the logo, survived the hero, products and built-page cases on both pages. So a later edit that writes the name back into the logo passes every case, and the rename to AICD then leaves the old name in the logo with the build green. Phase 2 and phase 3 each recorded that no case can tell, but `gaps.md` holds no row for it.

The case below reads every markup file under `src/components`, `src/layouts` and `src/pages`, leaves out comment lines, and holds that none writes the title's acronym or name. The round ran it as a probe: green at `4650bf1`, and red on both languages against the literal in the logo. It reads source text, so its precondition is that a comment in those files opens its line with `//`, `/*` or `*`, as each comment there does at `4650bf1`. It belongs in `site/test/spec.test.ts`, beside H3's case on `ui.ts`.

```ts
// site/test/spec.test.ts: add to the imports
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// inside describe('the method’s name and the products in a line of copy'), after H3's case
    // H3 of the frame for the markup: the logo, and any other part a page
    // draws, takes the name from the title, so no line of a component, a
    // layout or a page writes it outside a comment.
    it(`writes the method’s ${lang} acronym and name in no line of the markup`, () => {
      const { acronym, name } = titleOf(specOf(lang));
      const src = fileURLToPath(new URL('../src/', import.meta.url));
      const filesOf = (dir: string): string[] =>
        readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? filesOf(join(dir, e.name)) : /\.(astro|tsx|ts)$/.test(e.name) ? [join(dir, e.name)] : [],
        );
      const hits = ['components', 'layouts', 'pages']
        .flatMap((d) => filesOf(join(src, d)))
        .flatMap((f) =>
          readFileSync(f, 'utf8')
            .split('\n')
            .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line))
            .filter((line) => line.includes(acronym) || line.includes(name))
            .map((line) => `${f}: ${line.trim()}`),
        );
      expect(hits).toEqual([]);
    });
```

```iadd
verdict: fixed e9ab5e5
answer: Added the round's case to `site/test/spec.test.ts` beside H3's case on `ui.ts`, as written, plus one assertion that the walk reached `Logo.astro`, so the case cannot pass by reading no file. Before applying it I checked its precondition at HEAD: `grep -rn "IADD\|Independent AI-Driven" src/components src/layouts src/pages` printed one line, a `//` comment in `Problem.astro`. Seen red: `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "pnpm --dir site exec vitest run test/spec.test.ts -t 'no line of the markup'"` printed `red: the cases failed against the mutation (exit 1) (1.2s)`, failing on both languages' cases. `Logo.astro` is unchanged.
```

### 4. The new case on a renamed heading in *the links the landing carries* holds nothing its group's case does not

```iadd
severity: should
kind: unforeseen defect
location: `site/test/spec.test.ts:235-241`, `site/test/spec.test.ts:56-62`
evidence: executed `git grep -n -e 'fails a link whose heading is renamed' -e 'throws on a renamed heading' -- site/test/spec.test.ts` and `git grep -n -c 'fails a link whose heading' b3088b9 -- site/test/spec.test.ts` (exit 1, absent at the base); read `site/test/spec.test.ts:56-62`, `site/test/spec.test.ts:235-241`, `site/src/content/page.ts:79-82`
```

Why it matters: the diff adds *fails a link whose heading is renamed, naming the file and the heading* (`spec.test.ts:235-241`). The same diff moved the group's *throws on a renamed heading, naming the file and the heading* (`spec.test.ts:56-62`) onto `linkTo`. Both cases rename one heading of `headings` in the English file with `withHeading`, call `linkTo('en', <part>, parseSpec(renamed, 'spec/iadd.md'))`, and expect the same message. Only the key differs, `differs` against `asks`, and both keys take the one branch of `linkTo` at `page.ts:81`. So a break `linkTo` can suffer reaches both or neither, and the second case costs a run and a reader's time while it holds nothing more.

```ts
// site/test/spec.test.ts: delete the case at lines 235-241
  it('fails a link whose heading is renamed, naming the file and the heading', () => {
    const heading = headings.differs.en;
    const renamed = withHeading(enSource, heading, (line) => `${line} again`);
    expect(() => linkTo('en', 'differs', parseSpec(renamed, 'spec/iadd.md'))).toThrow(
      `spec/iadd.md: the heading "${heading}" matched 0 headings, and exactly one must match`,
    );
  });
```

```iadd
verdict: fixed e9ab5e5
answer: Deleted *fails a link whose heading is renamed, naming the file and the heading*. The group's *throws on a renamed heading, naming the file and the heading* still holds the seam: `agentic mutate site/src/content/page.ts --replace "  return specHref(lang, findSection(spec, headings[part as keyof typeof headings][lang]).anchor);" "  return specHref(lang, findSection(specOf(lang), headings[part as keyof typeof headings][lang]).anchor);" --tests "pnpm --dir site exec vitest run test/spec.test.ts -t 'throws on a renamed heading'"` printed `red: the cases failed against the mutation (exit 1) (0.9s)`.
```

## Confirmations

What matched: whether the change does what issue #20 asks, apart from findings 1 and 2. `site/copy.md` states each point of the issue's first *Done when* item: the message (`copy.md:5-11`), what the landing shows and what stays in the specification (`copy.md:24-50`), that the copy is written from the specification and neither copies nor renders it (`copy.md:13-22`), the seven patterns of the issue's item 3, each with an example (`copy.md:74-84`), the coined word once (`copy.md:70-72`), each fact once (`copy.md:52-68`), the Korean edition written and not translated (`copy.md:86-95`), and how a change to the specification reaches the landing (`copy.md:97-109`). `site/README.md:5` links it in a sentence that says to read it first. `site/src/components/Home.astro:42-50` draws the sections in the issue's order. The parts the issue removes are gone with their components (`git diff --stat b3088b9..4650bf1`), and the three pictures stay (`Hero.astro:39`, `Problem.astro:30-49`, `Commit.astro:32`). `site/src/lib/spec.ts` and `site/src/content/page.ts` read only the title and the linked headings. The copied-sentence guard is unchanged (`site/test/no-copied-sentence.test.ts`, absent from the diff), and `site/e2e/site.spec.ts:171-185` reads the built pages. The hero's primary button keeps the owner's words (`ui.ts:230`, `ui.ts:452`, `Hero.astro:28`). All of this was read.

What matched: whether what worked before still works. The cases on the language switch, the canonical URL, the origin of every request, the 404 page's shape, the keyboard walk and the reveal stand unchanged or narrowed only by the parts that went (read, `site/e2e/site.spec.ts`). Nothing in the site or the workflows imports `rehype-stringify`, `remark-rehype` or a removed component (executed: `git grep -n -E 'rehype|HowItWorks|Strip|Contract|Differs\b|Final\b|Why\.astro|\bState\b' -- site ':!site/pnpm-lock.yaml' README.md README.ko.md .github` printed nothing). Every style rule of `site/src/styles/site.css` names a class the markup or the copy uses, except `.visually-hidden`, whose last user was `HowItWorks.tsx` (executed, a loop over the file's class names with `grep -rqw` over `src/components`, `src/layouts` and `src/pages`). `frame/plan.md` *Alternatives considered* leaves such a rule to the build.

What matched: whether the tests protect the change, apart from findings 3 and 4. The seams the diff touches are the behaviours whose cases it narrowed: the stacking case, the two-tone case, the hero heading's size against every section, the order of Your part, and the floor of *the Korean copy*. `trail/phases/phase-2.md` and `trail/phases/phase-3.md` claim a break of each under its case. I read each break's replaced text against the seam and the command against the cases on both sides, and each holds, so none was run again. The new and changed end-to-end cases read the static page after `page.goto`, or wait on the island through `showCommit` and on each state through `expect`, so none acts on a state the browser has not reached (read, `site/e2e/site.spec.ts:51-57`, `site/e2e/site.spec.ts:241-263`).

## Nits

| What differs | Location |
|---|---|
| *Scope* item 6 says every reader of a shape no part shows goes. `site/src/lib/spec.ts` keeps `Found.nodes`, `Row.cells` and `section()`, which no file of the landing reads, only `site/test/spec.test.ts` (*takes the nodes up to the next heading of the same or a higher level*, the names row case's `cells`, and *a link finds its heading*). No behaviour changes. | `agentory/threads/1797474304-the-landing-says-one-thing-in-its-own-words/frame/design.md` *Scope* |

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether the copy in both languages reads as a person would write it, and whether the design has fewer and larger sections in the way the issue means. The round judged the copy against the rules `site/copy.md` and the issue state, and not its taste or the page's look. | `site/src/i18n/ui.ts`, `site/src/styles/site.css` | the owner, at the pull request (`frame/questions.md` Q1) |
| The broad gate. The round ran no suite whole. The suite is `unverified` at `4650bf1`. | `agentory/config.json` `Broad gate` | the orchestrator, by its broad run |
| Whether the first page load of an end-to-end run right after a build times out on other machines. It did twice in the round's clone and not in three later runs (`## Probes`). | `site/e2e/site.spec.ts:171-172`, `site/playwright.config.ts` | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile --offline`, in the round's clone | exit 0; the clone's own dependencies, since the worktree's `node_modules/.bin` files name the worktree's path |
| `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "sh <scratch>/e2e-logo.sh"`, where `e2e-logo.sh` runs `pnpm --dir site run build`, then `pnpm --dir site exec playwright test -g "states the message in its h1\|hold the copy\|shows no sentence"` | no baseline, and the break was never written: *shows no sentence of the specification* on `/` and on `/ko/` timed out at `page.goto` with `net::ERR_ABORTED`; the other four cases passed |
| `pnpm --dir site exec playwright test -g "shows no sentence"`, then the script's case filter run again, then the filter without *shows no sentence* twice, then the whole filter again | 2 passed; then `/` failed at `page.goto` the same way and the other five passed; then 4 passed twice; then 6 passed. The failure did not recur after the second run, and it stops before any line the case adds |
| the same `agentic mutate` of `Logo.astro`, run again | SURVIVED: 6 passed against the literal `IADD` in the logo (finding 3) |
| `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "pnpm --dir site exec vitest run test/test_tmp_logo.test.ts"`, with the case of finding 3's fix as the probe file | baseline green; red under the break, 2 failed, one per language |
