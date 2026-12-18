# Review round 1: 1797550511-the-landings-sentences-read-as-translated

```iadd
target: e312bc6 against origin/main
```

This is the first round of the work item, so no fact is carried from an earlier round, and every verdict below was reached at `e312bc6`. Stage 1 read issue #27 (through `gh issue view 27`), `routing.md`, the diff `9bec865..e312bc6` of `site/` with the components that read the changed copy, `spec/aicd.md` and `spec/aicd.ko.md`. Every changed string of both editions was read aloud, in its language, for the patterns of `site/copy.md` pattern 11 and for over-explaining, and every changed string was set against its string at `9bec865` for a fact added or dropped. Stage 2 then read `frame/plan.md` (its *Judgments of the run* hold no correction row), `frame/design.md`, `gaps.md` and `changelog.md`. The work item holds no `frame/questions.md`, no `trail/phases/` and no earlier round.

The owner's own lines, the hero's first Korean sentence and the problem section's Korean text, were read and are not judged for taste. Some readings raised no finding, because a sentence that only reads less well is not a defect: the one-commit text opens "The final check covers one commit." under the heading "A check covers one commit." and says the heading's point twice; "남은 기록" in Your part reads as "the records that remain" where "실행이 남긴 기록" said whose records they are; and "Where it is used" and "what gets installed" are passives a native English writer keeps. The owner may weigh them at the reading the routing record gives the owner.

## Findings

### 1. The Korean first step keeps the issue's own example of a clause whose subject changes halfway, and the one-commit text adds another

```iadd
severity: must
kind: promise not shown
location: `site/src/i18n/ui.ts:539`, `site/src/i18n/ui.ts:557`
evidence: read `site/src/i18n/ui.ts:539`, `site/src/i18n/ui.ts:557`, issue #27 *What is wrong* and *Done when*, `site/copy.md:91`, `frame/design.md:25`, `frame/design.md:42`
```

Why it matters: issue #27 names "사람만 정할 수 있는 것은 … 묻고, 작은 결정은 에이전트가 …" as the pattern of a clause whose subject changes halfway, and its first *Done when* item asks that each sentence of that kind be rewritten with a person or an agent as the subject of the act. The rewritten line at `ui.ts:539` keeps the same skeleton: "사람이 정해야 할 것은 시작 전에 한 번에 묻고, 작은 결정은 에이전트가 이유를 남기고 정하므로 나중에 바꿀 수 있습니다." The topic of the first clause is the thing asked about, and 묻고 has no subject. Because "사람이" stands just before it, a reader can take the person as the one who asks. The second clause then names the agent, and 바꿀 수 있습니다 takes a third, unstated subject, the person. So three acts share one sentence, and only one of them names who acts. This is the line `site/copy.md` pattern 11 quotes as its example, so a later writer who reads the pattern and then the page finds the example still standing.

The one-commit text at `ui.ts:557` adds a lighter case of the same kind: "확인 뒤에 커밋을 더 올리면 체크가 다시 실패하고, 확인을 새로 받아야 합니다." The first clause's subject is 체크, and 받아야 합니다 has an unstated subject, the reader or the work. The English line says it with one subject: "the check turns red until a new check passes".

*Scope* item 1 (`frame/design.md:25`) promises that a person or an agent is the subject of an act, and the *Korean lines* acceptance row (`frame/design.md:42`) promises that no line the Grounding lists holds a pattern of pattern 11. Both lines are on that list. The routing record says the owner approved the Korean lines on a local build, so the owner can also keep these two. The fix below names each actor and keeps every fact, so the owner reads it before the merge, as `gaps.md` already gives the owner any line a round changes.

```ts
// site/src/i18n/ui.ts, ko, how.steps[0].text
text: '동료에게 부탁하듯 적으면 됩니다. 에이전트는 사람이 정해야 할 것을 시작 전에 한 번에 묻습니다. 작은 결정은 에이전트가 이유와 함께 남기므로, 사람이 나중에 바꿀 수 있습니다.',

// site/src/i18n/ui.ts, ko, commit.text
text: '마지막 확인은 커밋 하나를 기준으로 합니다. 확인 뒤에 커밋을 더 올리면 새 확인이 통과할 때까지 체크가 다시 실패합니다. 그래서 체크가 통과로 떠 있다면 지금 머지할 코드를 확인했다는 뜻입니다.',
```

```iadd
verdict: fixed c7026d3
answer: The Korean first step names the agent once as the subject of both acts, and the one-commit text keeps the check as its one subject.
```

### 2. The English first step keeps a passive and attaches "up front" to the wrong verb

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:325`
evidence: executed `git diff 9bec865..e312bc6 -- site/src/i18n/ui.ts`, every changed string of `ui.en` read; read issue #27 *What is wrong* and *Done when*, `frame/design.md:26`
```

Why it matters: issue #27 names the English first step as "a step written in passives" and asks that the English lines of that kind be rewritten in the active voice and plain word order (*Scope* item 2, `frame/design.md:26`). The rewritten step at `ui.ts:325` ends "so it can be changed later": the passive drops the person who changes the decision, which is the actor the step is about. In "The agents ask what only the person can decide up front, in one batch", "up front" follows "decide", so the sentence first reads as "what the person can decide up front". The method's point is that the agents ask up front.

The list of strings comes from the diff's hunks of `ui.en`, which name every English string the change rewrote. Among them, "the code about to be merged was checked", "what they are given" and "what gets installed" are passives too. Each keeps its actor in the sentence or is the plain English idiom, so this finding does not raise them.

```ts
// site/src/i18n/ui.ts, en, how.steps[0].text
text: 'Write it as you would for a colleague. Up front, in one batch, the agents ask what only the person can decide. They record a reason for each smaller decision, so the person can change it later.',
```

```iadd
verdict: fixed c7026d3
answer: The English first step says the agents ask before they start, in the active voice, and that the person can change a decision later.
```

### 3. The hero and the page's description drop "against the issue" in both editions, and the Korean products note no longer says each product decides

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:237`, `site/src/i18n/ui.ts:242`, `site/src/i18n/ui.ts:451`, `site/src/i18n/ui.ts:456`, `site/src/i18n/ui.ts:626`, `site/copy.md:11`
evidence: executed `git diff 9bec865..e312bc6 -- site/src/i18n/ui.ts`; executed `git grep -n -F "against the issue" e312bc6 -- site`, which prints `site/copy.md:9` alone; executed `git grep -n "decides its own details\|제품마다" e312bc6 -- site`, which prints `site/copy.md:35` and `site/src/i18n/ui.ts:626`
```

Why it matters: issue #27 *Done when* says the facts of #25 stay, and *Scope* item 4 (`frame/design.md:28`) promises that no line adds or drops a fact. `site/copy.md` *The message* (`copy.md:9`) states the one thing the landing says, "a separate agent checks it against the issue before the pull request reaches the person", and `copy.md:11` says the hero says it. At `9bec865` the hero and the description said it in both editions ("checks it against the issue", "이슈와 대조해 확인한 뒤에야"). At the target, none of the four strings names the issue. How it works step 3 still says the check reads the issue, so the fact stays on the page, but the hero no longer says the message as `copy.md` gives it. A later writer who reads `copy.md` before editing the hero finds the two in disagreement and cannot tell which one the owner meant.

The Korean products note changed from "세부 방식은 제품마다 정합니다" (each product decides) to "세부 방식은 제품마다 다릅니다" (the details differ). The English note still says "Each product decides the details for itself.", and `copy.md:35` says the section states "that each product decides its own details". `copy.md` *The Korean edition is written, not translated* asks for the same facts in each edition. Spec §8 says what a product chooses, not that the products differ.

`copy.md:11` also says the hero opens from "coding agents write code faster than anyone can review it", where the owner's sentence now speaks of how much code a person can review line by line, not of speed.

The routing record says the owner asked for shorter lines that do not spell every step out, so the owner may prefer the short hero and a changed `copy.md` message. The fix below restores the clause, since that keeps the message and the issue's ask, and corrects `copy.md:11` to the owner's opening either way. Your part's Korean text also dropped "에이전트가 따를 수 있는" from the rules the person shapes, which the English keeps. Finding 4's snippet rewrites that string and puts the words back. The search on "against the issue" is a sample of the message's statements, since a statement in other words escapes it, and the statements read whole are `copy.md` *The message* and the table of sections.

```ts
// site/src/i18n/ui.ts, en
description:
  'AI writes more code than a person can review line by line. An agent that did not write the code checks it against the issue first, and the person gets only pull requests that passed.',
// hero.text[1]
['In ', { method: 'acronym' }, ', an agent that did not write the code checks it against the issue first, and the person gets only pull requests that passed.'],

// site/src/i18n/ui.ts, ko
description: 'AI가 쓰는 코드를 사람이 하나하나 리뷰하기는 어렵습니다. 코드를 쓰지 않은 다른 에이전트가 먼저 이슈와 대조해 확인하고, 사람은 통과한 PR만 받습니다.',
// hero.text[1]
[{ method: 'acronym' }, '에서는 코드를 쓰지 않은 다른 에이전트가 먼저 이슈와 대조해 확인하고, 사람은 통과한 PR만 받습니다.'],
// products.note
note: '세부 방식은 제품마다 따로 정합니다.',
```

```md
<!-- site/copy.md:11, the hero's opening -->
The hero says it under the method's name, and opens from the reader's situation, that AI writes more code than a person can review line by line. It makes no promise and does not define the method. Every section serves this sentence. A section, a line or a picture that does not serve it leaves the landing, and the specification keeps what it said.
```

```iadd
verdict: fixed c7026d3
answer: The hero keeps the short text the owner approved; site/copy.md The message now says the hero states the message in short and How it works says the check reads the issue, and the Korean products note says each product decides. The run's judgment is in frame/plan.md.
```

### 4. Your part gives the person "the final decision", which reads against the final verdict the specification gives an AI, and `site/copy.md` still says the person merges

```iadd
severity: should
kind: unforeseen defect
location: `site/src/i18n/ui.ts:401`, `site/src/i18n/ui.ts:615`, `site/copy.md:34`, `site/copy.md:64`
evidence: executed `git grep -n -F "final decision" e312bc6 -- .` and `git grep -n -F "최종 결정" e312bc6 -- .`; read `spec/aicd.md:11`, `spec/aicd.md:49`, `spec/aicd.md:52`, `spec/aicd.ko.md:11`, `site/copy.md:34`, `site/copy.md:64`, `routing.md:18`, `frame/design.md:32`
```

Why it matters: the specification calls the inspection "the final verdict" and gives it to an AI (`spec/aicd.md:11`, "마지막 판정인 검수" at `spec/aicd.ko.md:11`). Its comparison table (`spec/aicd.md:49`) and the paragraph under it (`spec/aicd.md:52`) name this as what sets AICD apart: other methods leave the final judgment with the person, and AICD gives it to an AI that did not build the work. The problem section links that table. At the target, Your part says the person "makes the final decision" (`ui.ts:401`), "최종 결정을 내리는 것은 여전히 사람의 몫입니다" (`ui.ts:615`), right after the one-commit section calls the AI's check "the final check". A reader who follows the link reads the opposite claim, and the page gives no object for the person's decision, so nothing tells the reader the two "final" acts differ. The specification gives the person the merge on the inspection (`spec/aicd.md:11`, and §2 *What AICD asks of the person*, "decide a merge").

The wording is the owner's ask (`routing.md:18`, "Your part naming the final decision rather than the merge"), which *Scope* item 7 (`frame/design.md:32`) carries. Issue #27 asks that the facts stay, so the account is no ground for the claim, and the owner answers which wording stands. `site/copy.md` was not changed with it: its row for Your part (`copy.md:34`, "the result read and merged at the end") and the fact table (`copy.md:64`, "The person merges") still state the old fact. A writer who reads `copy.md` before an edit would put the merge back.

The fix below keeps the owner's "final decision" and the person as its maker. It says what the decision is about, taking the work on the check, so it agrees with the specification and does not say "merge". It updates both statements of `copy.md`. The searches printed `ui.ts:401`, `ui.ts:615`, `changelog.md:1`, `frame/design.md:32` and `routing.md:18`. The changelog's sentence ("Your part names the final decision as the person's") stays true after the fix. *Scope* item 7 and the routing record state the owner's ask and need no change. The Korean string also restores "에이전트가 따를 수 있게" (finding 3).

```ts
// site/src/i18n/ui.ts, en, yourPart.text
text: 'Handing work to agents does not leave the person with nothing to do. The person still writes the issue and the project’s rules, and, on the check, makes the final decision to take the work. The agents’ work is only as good as what they are given, so the person has to keep learning: writing clearer issues, shaping rules the agents can follow, and reading what a run left behind well enough to make that decision. Releases always wait for the person.',

// site/src/i18n/ui.ts, ko, yourPart.text
text: '맡긴다고 사람의 일이 없어지지는 않습니다. 이슈와 프로젝트 규칙을 쓰고, 체크를 보고 작업을 받아들일지 최종 결정하는 것은 여전히 사람의 몫입니다. 이슈와 규칙이 허술하면 결과도 허술합니다. 그래서 이슈를 분명하게 쓰고, 에이전트가 따를 수 있게 규칙을 다듬고, 남은 기록을 읽고 판단하는 법을 사람도 계속 익혀야 합니다. 릴리스는 언제나 사람이 합니다.',
```

```md
<!-- site/copy.md:34, the What it says cell of row 5 -->
Handing work over does not leave the person with nothing to do: the issue and the project's rules at the start, and at the end the final decision, on the check, to take the work. What the agents make is only as good as what the person gives them, so the person keeps learning to hand work over: clearer issues, rules the agents can follow, and reading a run's records well enough to make that decision.

<!-- site/copy.md:64, the fact table -->
| The person makes the final decision, on the check, to take the work, and a release always waits for the person | Your part |
```

```iadd
verdict: fixed c7026d3
answer: Your part keeps the owner's 최종 결정 and says what it decides, whether to accept the result, in both editions, and site/copy.md's row for Your part follows.
```

### 5. No case holds that the hero draws each phrase as its own paragraph, and a hero that drops its first sentence passes every case

```iadd
severity: should
kind: promise not shown
location: `site/src/components/Hero.astro:29`, `site/e2e/site.spec.ts:211`
evidence: executed, in a clone at `e312bc6`, `Hero.astro:29` edited to `t.text.slice(-1).map(...)`, then `pnpm run build && pnpm exec playwright test e2e/site.spec.ts` (52 passed) and `pnpm exec vitest run test/spec.test.ts` (63 passed), then the edit restored
```

Why it matters: *Scope* item 5 (`frame/design.md:30`) promises that `Hero.astro` draws each phrase of `Hero.text` as a paragraph inside `.lede`, and `site/copy.md:30` now states it. The seam is the map at `Hero.astro:29` from the list in `ui.ts` to the paragraphs. The only case that reads `.lede` is `site/e2e/site.spec.ts:211`, which asks only that it contain the acronym. The acronym stands in the second paragraph, so a hero that draws only its last phrase loses the reader's-situation sentence, the one the owner wrote, and every case still passes. The unit case at `site/test/spec.test.ts:209` reads `ui.ts` and not the page.

```ts
// site/e2e/site.spec.ts, inside `for (const p of pages)`, beside the hero's case
// The hero's text stands one sentence to a paragraph (`copy.md`, row 1): each
// phrase of `ui.ts` is its own paragraph of `.lede`, in order.
test(`the hero's text on ${p.path} draws each phrase of the copy as its own paragraph`, async ({ page }) => {
  await page.goto(p.path);
  const text = ui[p.lang as Lang].hero.text;
  const paragraphs = page.locator('.hero .lede > p');
  await expect(paragraphs).toHaveCount(text.length);
  for (const [i, phrase] of text.entries()) {
    for (const piece of phrase) if (typeof piece === 'string') await expect(paragraphs.nth(i)).toContainText(piece);
  }
});
```

```iadd
verdict: fixed c7026d3
answer: The hero's case in site/e2e/site.spec.ts asks that .lede hold one paragraph per phrase of ui.ts, each holding its phrase's text, in order.
```

## Confirmations

What matched: the registers of #25 hold in every changed string, read. Each changed Korean string ends in 합니다체 or is a noun phrase heading (`ui.ts:451` to `ui.ts:643`), and no changed English string holds a contraction (`ui.ts:237` to `ui.ts:427`).

What matched: the particle after the method's token reads right for the acronym of the day, read. The title is "AICD" (`spec/aicd.md:1`), which a Korean reader says ending in a vowel (에이시디), and the copy writes "AICD에서는" (`ui.ts:456`), "AICD를 설치하나요?" (`ui.ts:638`) and "AICD는 방법론이고" (`ui.ts:639`).

What matched: the one-commit section agrees with the specification, read. "The final check covers one commit" and "마지막 확인은 커밋 하나를 기준으로 합니다" (`ui.ts:343`, `ui.ts:557`) match the inspection as the final verdict bound to one commit (`spec/aicd.md:11`). "Push another and the check turns red until a new check passes" matches the *lapsed* and *cleared* states (`spec/aicd.md:132`). The page leaves out the closing-records exception, a commit that touches only the closing records and leaves the check cleared. The copy at `9bec865` left it out too ("Anything pushed after that turns the check red again"), and `site/copy.md` *What stays in the specification* keeps such edge cases off the page. The note's "Untested code can still hide them" agrees with "The declared checks catch what they cover, and nothing more" (`spec/aicd.md:90`).

What matched: what worked before still works in the hero's markup, read. `Hero.astro:29` puts the paragraphs inside `div.lede`. The `.lede` rules (`site.css:316`, `site.css:1584`) set size, width and colour, which the paragraphs inherit, and the reset at `site.css:12` zeroes each paragraph's margin, so `.lede p + p` (`site.css:323`) is the one space between them. `Hero.text` has one reader in the tree, `Hero.astro`, and the unit case `spec.test.ts:209`, which `.flat()` keeps reading every piece.

What matched: `site/copy.md` pattern 11 (`copy.md:91`) quotes the lines of `9bec865` exactly, read against `git show 9bec865:site/src/i18n/ui.ts`, and states the reading a reviewer owes, as issue #27's third *Done when* item asks.

## Nits

| What differs | Location |
|---|---|
| *Scope* item 9 says the Korean FAQ said 방식 before. At `9bec865` it said "이것은 규칙이고" (규칙). | `agentory/threads/1797550511-the-landings-sentences-read-as-translated/frame/design.md:34` |

## Not judged

| What | Location | Who answers |
|---|---|---|
| The broad gate, `pnpm --dir site run verify`. The spawn prompt allowed it, and contract rule 2 gives it to the orchestrator, so this round ran only its break. The suite is `unverified` at `e312bc6`. | `agentory/config.json` *Broad gate* | the orchestrator |
| Whether the owner keeps the short hero and changes `site/copy.md` *The message* in place of finding 3's restored clause, and whether the owner takes finding 4's wording or another that says what the person's final decision is about. | `site/copy.md:9`, `site/src/i18n/ui.ts:401`, `site/src/i18n/ui.ts:615` | the owner, through the orchestrator |
| The English lines as a whole. The routing record gives the owner a reading of them before the merge, since the conversation showed only the Korean lines. | `site/src/i18n/ui.ts:237` to `site/src/i18n/ui.ts:427` | the owner, at the pull request |

## Probes

| Command | Result |
|---|---|
| In a clone at `e312bc6` (a scratch directory of this round), `Hero.astro:29` edited to draw `t.text.slice(-1)`, then `pnpm run build && pnpm exec playwright test e2e/site.spec.ts` and `pnpm exec vitest run test/spec.test.ts` in `site/`, then the edit restored | The build passed, the e2e module passed 52 of 52, and the unit module passed 63 of 63. No case failed with the hero's first paragraph gone. `git status --porcelain` in the clone printed nothing after the restore. |
