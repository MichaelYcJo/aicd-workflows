# Review round 3: 1797550511-the-landings-sentences-read-as-translated

```iadd
target: 1ab8717, fixes cafdd18..8932bfa
```

This round verifies the fixes of round 2. It read round 2's record at `1ab8717` first, with its two close blocks. It then read the fix diff `git diff cafdd18 8932bfa` against issue #27 and `spec/aicd.md`, and read each changed sentence aloud in its language for the kinds `site/copy.md` pattern 11 lists. Last it read the one record the fix commit changed, `frame/plan.md` *Judgments of the run*. From earlier rounds it carried only coordinates: the English first step at `ui.ts:325`, and the specification's statement of who reverses a decision the AI made (`spec/aicd.md:56`). Each verdict below was reached at `1ab8717`.

The fix diff changes two string values, a row of `site/copy.md` and a cell of `frame/plan.md`. It touches no wiring between modules, so no seam break is owed. The *Judged against* cell that round 2's nit named now cites invariant 7 in §5.

## Findings

### 1. The Korean first step joins four acts under the topic 에이전트는 again, so the agent reads as the one who can change a decision later

```iadd
severity: must
kind: promise not shown
location: `site/src/i18n/ui.ts:539`
evidence: read `site/src/i18n/ui.ts:539`, `site/src/i18n/ui.ts:325`, `spec/aicd.md:56`, `site/copy.md:91`, `frame/design.md:25`, round 2's opening paragraph and the close of round-2#1
regression: round-2
```

Why it matters: the unit is `how.steps[0].text` of `ui.ko`, which fix commit `8932bfa` rewrote in answer to round 2's opening paragraph, which named it in prose and opened no finding on it. At `cafdd18` the line ended in a sentence of its own, "남긴 결정은 나중에 바꿀 수 있습니다." At `1ab8717` it reads "에이전트는 사람이 정해야 할 것만 시작 전에 한 번에 묻고, 작은 결정은 직접 내리고 이유를 기록해 두므로 나중에 바꿀 수 있습니다." The topic 에이전트는 now carries the whole sentence: the agent asks, decides, records, and then "나중에 바꿀 수 있습니다" names no new subject. A Korean reader takes the agent as the one who can change the decision later. The English says the person does ("so the person can change any of them later", `ui.ts:325`). The specification also gives the person's answer the power to reverse an AI's decision (`spec/aicd.md:56`). So the sentence holds pattern 11's fourth kind, a clause whose subject changes halfway, and it misstates whose act the change is.

*Scope* item 1 (`frame/design.md:25`) asks that a person or an agent be the subject of each act. The fix made the agent the subject of the first three and left the fourth act, the person's, with no subject. The defect came from merging round 2's separate last sentence back into the agent's sentence to keep the smaller decisions with one subject. The fix below keeps that sentence and gives the person's act a sentence of its own, with the person named.

```ts
// site/src/i18n/ui.ts, ko, how.steps[0].text
text: '동료에게 부탁하듯 적으면 됩니다. 에이전트는 사람이 정해야 할 것만 시작 전에 한 번에 묻고, 작은 결정은 직접 내리고 이유를 기록해 둡니다. 사람은 그 결정을 나중에 바꿀 수 있습니다.',
```

```iadd
verdict: fixed 531bdcc
answer: The Korean first step ends its sentence on the agent's acts, and a sentence of its own says the person can change a decision later, as the English and principle 1 say.
```

## Confirmations

```iadd
confirms: round-2#1
```
What holds: the Korean Your part (`ui.ts:615`) now says "에이전트가 따를 수 있게 규칙을 다듬고", as the English "shaping rules the agents can follow" (`ui.ts:401`) and `site/copy.md:34` do. Read aloud, the sentence keeps 사람도 as the subject of 익혀야 합니다, and the added purpose clause has its own stated subject, 에이전트가 (read). The close's second sentence, on the first step, is round-2's fix of a unit no finding named, and finding 1 above weighs it.

```iadd
confirms: round-2#2
```
What holds: the fact table of `site/copy.md` (`copy.md:64`) now reads "The person makes the final call on whether to accept the result, and a release always waits for the person", in the words of row 5 (`copy.md:34`) and of Your part (`ui.ts:401`). `git grep -n "The person merges\|merged at the end\|decide a merge" 1ab8717 -- site` prints nothing (executed).

What matched: the fix diff touches no seam between modules, read. It changes two strings of `ui.ko`, one row of `site/copy.md` and one cell of `frame/plan.md`.

What matched: the registers of #25 hold in both changed Korean strings, read. Each ends in 합니다체, and neither names the method's token, so no particle changed.

## Nits

| What differs | Location |
|---|---|

## Not judged

| What | Location | Who answers |
|---|---|---|
| The broad gate at the commit this round's fixes end at. The orchestrator's run at `8932bfa` is its claim, and this round did not run it (contract rule 2). | `agentory/config.json` *Broad gate* | the orchestrator |
| The changed lines as the owner would put them, by the reading the routing record and `gaps.md` give the owner. | `site/src/i18n/ui.ts:539`, `site/src/i18n/ui.ts:615` | the owner, at the pull request |

## Probes

| Command | Result |
|---|---|
