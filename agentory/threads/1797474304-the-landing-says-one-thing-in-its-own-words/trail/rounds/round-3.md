# Review round 3: 1797474304-the-landing-says-one-thing-in-its-own-words

```iadd
target: 3b5c588, fixes 51b6383..3b5c588
```

This is a verifying round. It reviewed the fix commit `4fe5489` and the close block at `3b5c588`, and answered the one finding round 2 closed. The range also holds round 2's record at `03e17c1`, which changes no code. In the commands this record quotes, `<root>` is the repository's top level in the round's clone.

Facts carried from earlier rounds and not re-established: the table of sections and the table of facts in `site/copy.md` are where the rules stand (`copy.md:28-37`, `copy.md:56-66`); the seams the phase diffs touched, and the breaks phases 2 and 3 claim for them, which round 1 read; and the first page load of an end-to-end run that timed out in round 1's clone, which stays a row of round 1's `## Not judged`. Each verdict below was reached at `3b5c588`. The round stayed inside the fix diff, and opened the hero's pull request mock whole because the fix changed four of its lines. It did not re-review the problem's side-by-side or any other section.

## Findings

### 1. The hero's pull request mock still states How it works' step 2, that separate agents plan, build and review and none approves its own work

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:246`, `site/src/i18n/ui.ts:256-260`, `site/src/i18n/ui.ts:463`, `site/src/i18n/ui.ts:473-477`, `site/copy.md:54`, `site/src/components/Hero.astro:69`, `site/src/components/Hero.astro:87`, `site/src/styles/site.css:1611`, `site/e2e/site.spec.ts:334`
evidence: executed `git grep -n -e 'Four agents' -e '에이전트 넷' -e 'approved none of it' -e '통과시킨' -e 'no shared context' -e '맥락은 각자' -e '맥락을 나누지 않는' -e 'Separate agents' -e '서로 다른 에이전트' -e 'approves its own' -- site ':!site/pnpm-lock.yaml'` at `3b5c588`; read `site/copy.md:28-34`, `site/copy.md:54-66`, `site/src/i18n/ui.ts:236-270`, `site/src/i18n/ui.ts:326-331`, `site/src/i18n/ui.ts:453-487`, `site/src/i18n/ui.ts:543-548`, `site/src/components/Hero.astro:39-93`, `site/src/styles/site.css:1609-1612`, `site/e2e/site.spec.ts:325-342`
reopens: round-2#1
```

Why the earlier close does not hold: the close of round 2's finding 1 says the sessions row and the checks row "picture what the hero's text says, one AI building and a different one certifying a single commit". The hero's text says only that (`ui.ts:242`, `ui.ts:458`). The sessions row says more. Its head reads "Four agents, no shared context" (`ui.ts:256`). Its rows give planning, building and reviewing to three separate agents, and the builder's row says it "approved none of it" (`ui.ts:258-260`). The alt text says it in one sentence: "Four agents that share no context planned, built, reviewed and checked the change." (`ui.ts:246`). The table at `copy.md:60` gives that fact to How it works, step 2: "Separate agents plan, build and review, each from the notes the step before it left, and none approves its own work". Step 2's text states it at `ui.ts:329`.

The Korean mock follows step 2 almost word for word. The alt text says "맥락을 나누지 않는 에이전트 넷이 설계, 구현, 리뷰, 확인을 나눠 맡았습니다" (`ui.ts:463`), and step 2 says "설계, 구현, 리뷰를 서로 다른 에이전트가 맡습니다" (`ui.ts:546`). The builder's row says "통과시킨 것 없음" (`ui.ts:476`), and step 2 says "어떤 에이전트도 자기 작업을 스스로 통과시키지 못합니다".

Why it matters: issue #20 asks that each fact is said once on the page. `frame/design.md` *Scope* item 10 has every line the draft does not give, "such as the lines inside the visuals", written by `site/copy.md`. The last sentence of `copy.md:54` reads "A picture shows its own section's fact and states no other." The issue's draft does not give the sessions row: it names only the mock's check and the label beside its merge button. The alt text is read aloud to a person using a screen reader, as the hero's first picture, before step 2 says the same.

The fix commit's part of the close holds. The outset row no longer says that the person answered three questions in one batch, and the merge row no longer says that the merge button is the person's. The evidence command of round 2's finding 1, rerun at `3b5c588`, printed nothing and exited 1. "Handed over issue #42" and "Nothing to reread." picture the message at `copy.md:9`, which the table at `copy.md:30` gives the hero.

I listed the class by reading each line of the mock in both languages (`ui.ts:246-269`, `ui.ts:463-486`) against the table of facts. The title, the branch, the number, the outset row, the merge button and the line beside it picture the message. The certifier's row and the independent check picture the message's "an AI that built none of it checked it at one commit", and the issue's draft gives the check's words. The test-and-build check and "2 review rounds" in the sub-line state no fact of the table. Only the sessions head, the first three session rows and the alt text's sentence on four agents state another section's fact. The search above matches words, so it is a sample. The line-by-line reading is what lists the class.

There are two ways to fix it. This is the third finding on one class, after round 1's finding 1 and round 2's finding 1, and the chain check names the chain of `reopens:` lines. Each earlier fix cut the lines its finding named. The second way below settles the class by a decision about the mock, and not by one more cut.

The first way rewrites the mock so that it pictures the hero's text: one agent builds, and a different one, which built none of it, checks one commit. The words below are a proposal, and the owner decides them at Q1. The way changes other files too. At phone width, `site.css:1611` lays the rows in four columns, so it becomes `repeat(2, minmax(0, 1fr))`, and the comment above `.chain .who` at `site.css:1630` says "a quarter of the card", so it says "half of the card". The stage indexes in `Hero.astro` count four rows: the checks at `Hero.astro:69` take `--i:4` and the merge row at `Hero.astro:87` takes `--i:6`. The case at `site/e2e/site.spec.ts:334` expects four rows, so it expects `ui[p.lang as Lang].hero.card.sessions.length`, as the file reads the hero's strings at `site.spec.ts:194`, and its comment at `site.spec.ts:325-326` stays true.

The second way keeps the mock and narrows `copy.md:54` so that the hero's mock may picture the run that the message names. The correction row at `86b2474` keeps the rule as `site/copy.md` states it, so this way needs a new correction row from the orchestrator before a fix pass takes it.

Either way, the fix pass adds a sentence to the `gaps.md` *Not verified* row on the certified section to the footer, naming the mock's sessions row and alt text.

```ts
// The first way. site/src/i18n/ui.ts, English hero.card
        alt: `A pull request at the end of a run. You handed over issue #42. One agent built the change. A different agent, which built none of it, checked it and certifies commit ${hash}.`,
        sub: 'Closes #42',
        sessionsHead: 'One agent builds, another checks',
        sessions: [
          { role: 'builds', did: 'Built the change', not: 'certified none of it', id: 'agent 1' },
          { role: 'certifies', did: 'Checked one commit', not: 'built none of it', id: 'agent 2' },
        ],

// The first way. site/src/i18n/ui.ts, Korean hero.card
        alt: `작업이 끝나고 열린 PR입니다. 사람은 이슈 #42를 맡겼습니다. 한 에이전트가 변경을 만들었고, 그 코드를 쓰지 않은 다른 에이전트가 확인해 커밋 ${hash}를 인증했습니다.`,
        sub: 'Closes #42',
        sessionsHead: '만든 AI와 확인한 AI',
        sessions: [
          { role: '구현', did: '변경을 만듦', not: '인증은 안 함', id: '에이전트 1' },
          { role: '인증', did: '커밋 하나를 확인함', not: '만든 코드 없음', id: '에이전트 2' },
        ],
```

```md
<!-- The second way, after a correction row. site/copy.md:54, its last sentence -->
A picture shows its own section's fact and states no other. The hero's pull request mock is the one exception: it pictures the run the message names, with the agents that plan, build, review and certify the change, each apart from the others.
```

```iadd
verdict: deferred #21
answer: The run stopped at this finding: it is the third of the chain `round-1#1`, `round-2#1`, `round-3#1` joined by reopens: lines, which stops the fixes (`skills/code-review/orchestration.md`, the paragraph opening **A chain of findings that reaches its third finding stops the fixes**). Each fix pass cut the lines its finding named, and the class stayed open at the hero's picture, so what is left is whether the hero's mock may picture the whole run the message names. Issue #21 states the two ways, shrinking the mock or narrowing the rule of `site/copy.md` for the hero's picture, and leaves the choice to the owner.
```

## Confirmations

What matched: whether what worked before still works. The fix changes the values of four keys of `hero.card` in each language and no key, so `Hero.astro:39-93` renders the same elements. No case pins the old strings: the evidence command of round 2's finding 1 covers `site/test` and `site/e2e` and printed nothing. The case on the hero's card reads the accessible name from the element's own `aria-label` (`site/e2e/site.spec.ts:330-331`), so a new alt text cannot break it. The `gaps.md` row the fix changed was reworded in place, and no row left the memo. This was read, and the search was executed.

What matched: whether the tests protect the fix. The fix diff changes copy in `ui.ts` and one row of `gaps.md`. It changes no wiring between modules and adds no unit, so it owes no break of a seam and no mutation run. This was read.

## Nits

| What differs | Location |
|---|---|

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether the copy in both languages reads as a person would write it, the mock's new lines and the words finding 1 proposes among them. The round judged the copy against the rules `site/copy.md` and the issue state, and not its taste. | `site/src/i18n/ui.ts` | the owner, at the pull request (`frame/questions.md` Q1) |
| Which way finding 1 is fixed: the mock rewritten to two agents under the correction row at `86b2474`, or `copy.md:54` narrowed so the hero's mock may picture the whole run, which needs a new correction row. | `site/copy.md:54`, `frame/plan.md` *Judgments of the run* | the orchestrator |
| The broad gate. The round ran no suite, no case and no install, since the fix diff owed no break and no earlier finding carried an executed run to repeat. The suite is `unverified` at `3b5c588`. | `agentory/config.json` `Broad gate` | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
