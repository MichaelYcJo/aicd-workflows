# Review round 2: 1797474304-the-landing-says-one-thing-in-its-own-words

```iadd
target: 51b6383, fixes 4650bf1..51b6383
```

This is a verifying round. It reviewed the fix commit `e9ab5e5`, the close blocks at `51b6383` and the correction row at `86b2474`, and answered the four findings round 1 closed. In the commands this record quotes, `<root>` is the repository's top level in the round's clone, and `<scratch>` is the round's scratch directory outside the repository.

Facts carried from round 1 and not re-established: the table of sections and the table of facts in `site/copy.md` are where the rules stand (`copy.md:28-37`, `copy.md:56-66`); the seams the phase diffs touched, and the breaks phases 2 and 3 claim for them, which round 1 read; and the first page load of an end-to-end run that timed out in round 1's clone, which stays a row of round 1's `## Not judged`. Each verdict below was reached at `51b6383`.

## Findings

### 1. The hero's pull request mock shows facts of How it works and Your part, which `site/copy.md` says a picture never states

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:246`, `site/src/i18n/ui.ts:252-255`, `site/src/i18n/ui.ts:269`, `site/src/i18n/ui.ts:463`, `site/src/i18n/ui.ts:469-472`, `site/src/i18n/ui.ts:486`, `site/copy.md:54`, `agentory/threads/1797474304-the-landing-says-one-thing-in-its-own-words/gaps.md:9`
evidence: executed `git grep -n -e 'Answered 3 questions' -e '질문 3개' -e 'Yours to press' -e '누르는 것은 사람' -e 'three questions at the start' -e '질문 세 개' -e 'yours to press' -e '사람이 누릅니다' -- site ':!site/pnpm-lock.yaml'` and `git grep -n -i 'picture' -- site/copy.md` at `51b6383`; read `site/copy.md:28-30`, `site/copy.md:54-66`, `site/src/components/Hero.astro:39-93`, `site/e2e/site.spec.ts:324-342`, `frame/design.md` *Scope* item 10
reopens: round-1#1
```

Why the earlier close does not hold: the close of round 1's finding 1 says the fix pass read each section against the table of `site/copy.md` *Each fact is said once*, found no fifth fact stated twice, and that "the pull request mock still pictures" the message. The rule the finding named is all of `copy.md:54`. Its last sentence reads: "A picture shows its own section's fact and states no other." The mock states two facts that the table gives to other sections, so the class is not covered.

Why it matters: issue #20 asks that each fact is said once on the page, and `frame/design.md` *Scope* item 10 says that every line the draft does not give, "such as the lines inside the visuals", is written by `site/copy.md`. The table at `copy.md:30` gives the hero "the message, and what the method is". The mock states more than that:

- The outset row says the person "Answered 3 questions, in one batch" and that "no question waited after that" (`ui.ts:254-255`). The Korean row says "질문 3개에 한 번에 답함" and "그 뒤로 기다린 질문 없음" (`ui.ts:471-472`). The alt text says the same (`ui.ts:246`, `ui.ts:463`). The table at `copy.md:59` gives that fact to How it works, step 1. The issue's draft does not give this row.
- The merge row says "Yours to press." (`ui.ts:269`) and "누르는 것은 사람입니다." (`ui.ts:486`), and the alt text ends "The merge button is yours to press." and "머지 버튼은 사람이 누릅니다." That is the fact that the person merges, which `copy.md:64` gives to Your part. Round 1 cut the hero text's sentence on the merge for the same reason. The issue's draft gives this label. The correction row at `86b2474` says a draft line that breaks a rule of `site/copy.md` is rewritten.

The sessions row pictures what the hero's text says the method is: one agent builds and a different one, which built none of it, checks one commit. This round reads it as the hero's own fact. The problem's side-by-side shows a second agent finding what the first missed, which is the problem's fact shown by contrast, and the issue's draft gives that picture. The searches above match words, so they are a sample. I made the class list by reading each line of the three pictures (`ui.ts:245-270`, `ui.ts:277-316`, `ui.ts:350-394`, and their Korean lines) against the table of facts.

The fix commit's part of the close holds. The four restatements round 1 named are gone in both languages. The hero's text ends on the certified commit (`ui.ts:242`, `ui.ts:459`). The line under the buttons names the two products and does not say what each is (`ui.ts:244`, `ui.ts:461`), which `copy.md:30` and the case at `spec.test.ts:187-190` allow. The FAQ keeps two questions and drops the one on a wrong call (`ui.ts:418-428`, `ui.ts:635-645`). Its answer on installing names no product. Executed: `git grep -n -F -e 'with its reason' -e '이유와 함께' -- site/src/i18n/ui.ts` printed only step 1 (`ui.ts:325`, `ui.ts:542`), and `git grep -n -i -e 'plugin' -e '플러그인' -e 'desktop app' -e '데스크톱 앱' -- site/src/i18n/ui.ts` printed only the products' lines (`ui.ts:409-410`, `ui.ts:626-627`). What stays open is the class, at the hero's picture.

Whoever edits the copy next reads `copy.md` first, by `site/README.md:5`. That person then finds the hero breaking the rule. `gaps.md:9` tells the owner that every draft line that broke *Each fact is said once* was rewritten, so the owner, acting on that row, does not look at the mock.

The fix below rewrites the lines so the mock pictures the message: an issue handed over, and a pull request that needs no rereading. The structure stays, so `Hero.astro` and the case at `site/e2e/site.spec.ts:326-342` stay as they are. The words are a proposal, and the owner decides them at Q1. The other way to fix it narrows `copy.md:54` so the hero's mock may picture the whole run the message names. That keeps the draft's label, but the correction row at `86b2474` keeps the rule as `site/copy.md` states it. So that way needs a correction row from the orchestrator before a fix pass takes it. Either way, the fix pass rewrites `gaps.md:9` to name the mock's lines.

```ts
// site/src/i18n/ui.ts, English hero.card
        alt: `A pull request at the end of a run. You handed over issue #42. Four agents that share no context planned, built, reviewed and checked the change. The check certifies commit ${hash}.`,
        outsetHead: 'At the start',
        you: 'you',
        outset: 'Handed over issue #42',
        outsetAfter: 'one request, in plain words',
        mine: 'Nothing to reread.',

// site/src/i18n/ui.ts, Korean hero.card
        alt: `작업이 끝나고 열린 PR입니다. 사람은 이슈 #42를 맡겼고, 맥락을 나누지 않는 에이전트 넷이 설계, 구현, 리뷰, 확인을 나눠 맡았습니다. 확인 검사가 커밋 ${hash}를 인증했습니다.`,
        outsetHead: '시작할 때',
        you: '사람',
        outset: '이슈 #42를 맡김',
        outsetAfter: '요청 하나, 평범한 말로',
        mine: '다시 읽지 않아도 됩니다.',
```

```md
<!-- gaps.md, the row on the certified section to the footer: add after the sentence on Your part -->
The hero's pull request mock no longer says that the person answered three questions in one batch, which How it works' step 1 says, or that the merge button is the person's, which Your part says.
```

```iadd
verdict: fixed 4fe5489
answer: Took the round's strings in both languages, by the correction row at 86b2474: the mock's outset row reads that the person handed over issue #42 ("one request, in plain words", "요청 하나, 평범한 말로"), its merge row reads "Nothing to reread." and "다시 읽지 않아도 됩니다.", and the alt text names the handed-over issue and drops its last sentence on the merge button; `Hero.astro`, the end-to-end case on the mock and `site/copy.md` stand as they were, and `gaps.md` *Not verified*, the row on the certified section to the footer, now names the mock's lines. My own reading of each line of the mock against the table of `site/copy.md` *Each fact is said once* leaves the rest as the hero's own fact: the title and its sub-line, the sessions row and the checks row picture what the hero's text says, one AI building and a different one certifying a single commit, and the button label `Merge pull request` is the mock's drawing of a pull request page. The evidence command, rerun at 4fe5489, prints nothing and exits 1. The unit, check, build, link and end-to-end runs passed at 4fe5489, the copied-sentence guard and the case on the hero's card among them. `trail/phases/phase-2.md`, its line on the mock's check and the line beside its merge button, states the old label at 761bcff and stays as history; HEAD holds the label above.
```

## Confirmations

```iadd
confirms: round-1#2
```
What holds: Your part says the person reads the result and merges and that a release always waits for the person, with no clause on a working branch (`ui.ts:401`, `ui.ts:618`). Executed: `git grep -n -e 'working branch' -e '작업용 브랜치' -- site/src/i18n/ui.ts site/copy.md` printed nothing and exited 1. Pattern 6 at `copy.md:83` stands, which the correction row at `86b2474` asks.

```iadd
confirms: round-1#3
```
What holds: `site/test/spec.test.ts:206-227` reads every `.astro`, `.tsx` and `.ts` file under `src/components`, `src/layouts` and `src/pages`, and asserts that it reached `Logo.astro`. Executed: the evidence line of round 1's finding 3 was run again against the new case, `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "pnpm --dir site exec vitest run test/spec.test.ts -t 'no line of the markup'"`, which printed `red: the cases failed against the mutation (exit 1)`, failing both languages' cases. Executed: `git grep -n -e 'IADD' -e 'Independent AI-Driven' -- site ':!site/pnpm-lock.yaml' ':!site/test' ':!site/e2e' ':!site/copy.md'` printed only comments, `site/README.md:1` and the linked headings in `site/src/content/page.ts:19` and `page.ts:27`. Those headings must match the specification, and `copy.md:101-107` sends a rename there. So no place the page draws writes the name outside the case's reach. The site has no `public/` directory.

```iadd
confirms: round-1#4
```
What holds: the case *fails a link whose heading is renamed* is gone, and `git grep` for the two titles prints only *throws on a renamed heading* at `spec.test.ts:59`. That case passes a renamed specification into `linkTo` and expects the message of H4 (`spec.test.ts:59-65`). The heading branch of `linkTo` at `site/src/content/page.ts:81` reads the `spec` it is given, so a break that ignores it fails the case. This was read.

What matched: whether the fixes do what issue #20 asks. Apart from finding 1, the fix commit brings the hero, Your part and the FAQ in line with *Each fact is said once* and pattern 6 of `site/copy.md`, which the issue's first *Done when* item asks the document to state and its fourth asks the copy to follow. The page's description still says the person decides whether to merge (`ui.ts:234`, `ui.ts:451`). It is the page's summary for a search result and not the text of a section, which is what `copy.md:54` governs. This was read.

What matched: whether what worked before still works. `site/src/components/Faq.astro` renders `faq.items` whatever their number, and `site/e2e/site.spec.ts:300-301` reads the count from `ui.ts` and keeps the first answer open. `site/src/components/Hero.astro:37` renders `hero.under` as a `Phrase`, and `spec.test.ts:187-190` still finds both products linked in it. The Korean copy case at `spec.test.ts:305-309` reads a floor of 100 strings, and the Korean object keeps well above that. This was read.

What matched: whether the tests protect the fixes. The fix diff changes copy in `ui.ts` and two cases in `spec.test.ts`, and changes no wiring between modules, so it owes no break of a seam. The new case was seen red, as the confirmation of round 1's finding 3 records. This was executed.

## Nits

| What differs | Location |
|---|---|

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether the copy in both languages reads as a person would write it, the words finding 1 proposes for the mock among them. The round judged the copy against the rules `site/copy.md` and the issue state, and not its taste. | `site/src/i18n/ui.ts` | the owner, at the pull request (`frame/questions.md` Q1) |
| Which way finding 1 is fixed: the mock's lines rewritten under the correction row at `86b2474`, or `copy.md:54` narrowed so the hero's mock may picture the whole run, which needs a new correction row. | `site/copy.md:54`, `frame/plan.md` *Judgments of the run* | the orchestrator |
| The broad gate. The round ran no suite whole. The suite is `unverified` at `51b6383`. | `agentory/config.json` `Broad gate` | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile --offline`, in the round's clone | exit 0; the clone's own dependencies |
| `agentic mutate site/src/components/Logo.astro --replace '</svg>{acronym}</a' '</svg>IADD</a' --tests "pnpm --dir site exec vitest run test/spec.test.ts -t 'no line of the markup'"` | red under the break: 2 failed, *writes the method’s en acronym and name in no line of the markup* and the same case for `ko`; `Logo.astro` restored, `git status --porcelain` empty |
