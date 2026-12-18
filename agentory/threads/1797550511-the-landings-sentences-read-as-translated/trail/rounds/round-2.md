# Review round 2: 1797550511-the-landings-sentences-read-as-translated

```iadd
target: cafdd18, fixes e312bc6..c7026d3
```

This round verifies the fixes. It read round 1's record at `cafdd18` first, with its five close blocks. It then read the fix diff `git diff e312bc6 c7026d3` against issue #27 and `spec/aicd.md`, and read each changed sentence aloud in its language for the kinds `site/copy.md` pattern 11 lists. Last it read the records the fix commit changed: `frame/plan.md` *Judgments of the run* (two new rows, neither a correction row), `frame/design.md` *Scope* items 7 and 9, and `gaps.md` and `changelog.md`, which the commit did not change. From round 1 it carried only coordinates: the places of the hero's markup (`Hero.astro:29`) and of `.lede` in `site.css`, the e2e module that reads the hero, and the specification's statements of the final verdict (`spec/aicd.md:11`, `:49`, `:52`). Each verdict below was reached at `cafdd18`.

The fix diff touches one seam, the new e2e case against the hero's markup, and this round broke it twice (*Probes*). The other changes are string values and records.

Some readings of the changed Korean lines raised no finding, because each is natural Korean and not one of pattern 11's kinds. The first step's "이유를 남긴 채 직접 정합니다" uses 채 for a decision that comes before the reason is recorded. Its "남긴 결정은" names the decisions as left behind, where the reasons are what the agents leave. The products note "세부 방식은 각 제품이 정합니다" makes the product the one that decides, and `spec/aicd.ko.md:56` writes the same construction ("각 제품이 정합니다"). The owner may weigh them in the reading `gaps.md` gives the owner.

`frame/design.md` *Scope* items 7 and 9 were rewritten in place, where `skills/implement/SKILL.md` *Document layout* has a decision made after the frame was committed reach the frame as a correction row. Both sentences now state what the target holds, so no reader acting on them goes wrong, and this round raises nothing on it.

## Findings

### 1. The Korean Your part still leaves out "rules the agents can follow", which the English keeps

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:615`
evidence: read `site/src/i18n/ui.ts:401`, `site/src/i18n/ui.ts:615`, `site/copy.md:34`, round 1 finding 3 and its close block
reopens: round-1#3
```

Why it matters: the close of round 1 finding 3 does not hold for one item its grounds named. Those grounds said the Korean Your part had dropped "에이전트가 따를 수 있는" from the rules the person shapes, and that finding 4's snippet put the words back. The fix pass applied neither snippet to that clause. Its `answer:` names the hero, `site/copy.md` *The message* and the products note, and says nothing of this item. At `cafdd18` the English says "shaping rules the agents can follow" (`ui.ts:401`), `site/copy.md:34` says "rules the agents can follow", and the Korean says only "규칙을 다듬고" (`ui.ts:615`). `site/copy.md` *The Korean edition is written, not translated* asks for the same facts in each edition, and *Scope* item 4 promises that no line drops a fact. The hero, *The message* and the products note hold: the first new row of *Judgments of the run* records the owner's short hero, and the products note says again that each product decides.

```ts
// site/src/i18n/ui.ts, ko, yourPart.text: the fourth sentence
그래서 이슈를 분명하게 쓰고, 에이전트가 따를 수 있게 규칙을 다듬고, 남은 기록을 읽고 판단하는 법을 사람도 계속 익혀야 합니다.
```

```iadd
verdict: fixed 8932bfa
answer: The Korean Your part says 에이전트가 따를 수 있게 규칙을 다듬고, as the English and site/copy.md's row 5 do. The same commit makes the first step's smaller decisions read with the agent as their one subject, which the round's opening paragraph named.
```

### 2. `site/copy.md`'s fact table still says Your part states that the person merges

```iadd
severity: should
kind: unforeseen defect
location: `site/copy.md:64`
evidence: executed `git grep -n "The person merges\|merged at the end\|decide a merge" cafdd18 -- site`, which prints `site/copy.md:64` alone; read round 1 finding 4 and its close block, `site/copy.md:34`, `frame/plan.md:40`
reopens: round-1#4
```

Why it matters: the close of round 1 finding 4 holds for the copy and for row 5 of `site/copy.md`'s table of sections. It does not hold for the fact table, which the finding's `location:` named as `site/copy.md:64`. The `answer:` says only that "site/copy.md's row for Your part follows". At `cafdd18`, row 5 (`copy.md:34`) gives Your part "the final call on whether to accept the result", and the fact table in the same file still reads "The person merges, and a release always waits for the person | Your part". The owner asked that Your part drop the word merge (`routing.md:18`). A writer who reads the fact table before an edit, as `copy.md`'s opening asks, finds no merge in Your part and has grounds to put it back. The new row of *Judgments of the run* (`frame/plan.md:40`) reads the final call as the merge, which is what makes the fact the same, so the table can say it in the copy's words.

```md
<!-- site/copy.md:64, the fact table -->
| The person makes the final call on whether to accept the result, and a release always waits for the person | Your part |
```

```iadd
verdict: fixed 8932bfa
answer: site/copy.md's fact row says the person makes the final call on whether to accept the result, as row 5 does; frame/plan.md cites invariant 7 in §5.
```

## Confirmations

```iadd
confirms: round-1#1
```
What holds: the Korean first step (`ui.ts:539`) now opens with the agent as its subject, and one subject carries both acts: "에이전트는 사람이 정해야 할 것만 시작 전에 한 번에 묻고, 작은 결정은 이유를 남긴 채 직접 정합니다." No clause of it changes subject, and the sentence after it, "남긴 결정은 나중에 바꿀 수 있습니다", stands on its own (read). "것만" says the agents ask only what the person must decide, which `spec/aicd.md:56` also says: the AI decides any later question itself. The one-commit text (`ui.ts:557`) keeps 체크 as the subject of its main clause: "확인 뒤에 커밋이 더 올라오면 새로 확인을 받을 때까지 체크는 실패로 남습니다." This matches the English "the check turns red until a new check passes" and the *lapsed* state of `spec/aicd.md:132` (read).

```iadd
confirms: round-1#2
```
What holds: the English first step (`ui.ts:325`) reads "Before they start, the agents ask in one batch what only the person can decide. They make the smaller decisions themselves and record a reason for each, so the person can change any of them later." Each act has the agents or the person as its subject in the active voice, and nothing comes between "decide" and the end of its clause. "They make the smaller decisions themselves" states the fact of `9bec865`, "Smaller decisions are made by the agents" (read).

```iadd
confirms: round-1#5
```
What holds: the hero's case (`site/e2e/site.spec.ts:212-219`) now asks that `.hero .lede > p` count one paragraph per phrase of `ui.ts` and hold each phrase's strings in order. A hero that draws only its last phrase fails it on both pages at the count, and a hero that draws its phrases reversed fails it at the text of the first paragraph (executed, *Probes*). Its comment cites `copy.md` row 1, which states the rule.

What matched: the fixed lines agree with the specification, read. The person's "final call on whether to accept the result" (`ui.ts:401`) and "결과를 받아들일지 최종 결정하는 것은" (`ui.ts:615`) name what the person decides, after the final verdict of `spec/aicd.md:11`, and agree with the merge on the inspection that invariant 7 gives the person (`spec/aicd.md:78`). No changed line names the method's token, so no particle changed.

What matched: the registers of #25 hold in every string the fix diff changes, read. Each changed Korean string ends in 합니다체, and no changed English string holds a contraction.

## Nits

| What differs | Location |
|---|---|
| The *Judged against* cell of the row on round 1 finding 4 cites "`spec/aicd.md` §1 and §3 invariant 7". Invariant 7 stands in §5, *The invariants of every workflow*. | `agentory/threads/1797550511-the-landings-sentences-read-as-translated/frame/plan.md:40` |

## Not judged

| What | Location | Who answers |
|---|---|---|
| The broad gate at the commit the fixes of this round end at. The orchestrator's run at `c7026d3` is its claim, and this round did not run it (contract rule 2). | `agentory/config.json` *Broad gate* | the orchestrator |
| The changed lines of both editions as the owner would put them. The routing record and `gaps.md` give the owner a reading before the merge, the English lines among them. | `site/src/i18n/ui.ts:325`, `site/src/i18n/ui.ts:401`, `site/src/i18n/ui.ts:539`, `site/src/i18n/ui.ts:557`, `site/src/i18n/ui.ts:615`, `site/src/i18n/ui.ts:626` | the owner, at the pull request |

## Probes

| Command | Result |
|---|---|
| In a clone at `cafdd18` (a scratch directory of this round), `Hero.astro:29` edited to draw `t.text.slice(-1)`, then `pnpm run build && pnpm exec playwright test e2e/site.spec.ts` in `site/` | 2 failed, 50 passed. The hero's case failed on `/` and on `/ko/` at `site.spec.ts:216`: `toHaveCount` expected 2 and received 1. |
| The same clone, `Hero.astro:29` edited to draw `[...t.text].reverse()`, then `pnpm run build && pnpm exec playwright test e2e/site.spec.ts -g "the hero on"`, then the edit restored | 2 failed. The hero's case failed on both pages at `site.spec.ts:218`, `toContainText` of the first paragraph. `git status --porcelain` in the clone printed nothing after the restore. |
