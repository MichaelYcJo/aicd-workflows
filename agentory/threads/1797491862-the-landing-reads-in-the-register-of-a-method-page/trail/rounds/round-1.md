# Review round 1: 1797491862-the-landing-reads-in-the-register-of-a-method-page

```iadd
target: 1e65d21 against origin/main
```

This is the first round of the work item, so no fact is carried from an earlier round. Every verdict below was reached at `1e65d21`. Stage 1 read issue #25 (through `gh issue view 25`), `routing.md` and the diff `098b6fc..1e65d21` with the components it feeds. Stage 2 then read `frame/plan.md` (which holds no correction row) and `frame/design.md`. The work item holds no `frame/questions.md`, `gaps.md`, `changelog.md`, `trail/phases/` or earlier round.

## Findings

### 1. Three section headings of the Korean page are sentences, where the issue asks for nouns or short questions

```iadd
severity: must
kind: acted-on record
location: `site/src/i18n/ui.ts:490`, `site/src/i18n/ui.ts:558`, `site/src/i18n/ui.ts:616`, `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/design.md:27`
evidence: executed `grep -n "heading:" site/src/i18n/ui.ts` at `1e65d21`; read issue #25 *Done when* item 1, `frame/design.md:9` and `frame/design.md:27`
```

Why it matters: the first *Done when* item of issue #25 says that the Korean page's "section headings are nouns or short questions, as method pages in Korean write them". The `h2` of each section is the `heading` string of `ui.ts` *ko*, rendered as `#problem-heading`, `#commit-heading` and `#your-part-heading` (`Problem.astro:23`, `Commit.astro:25`, `YourPart.astro:20`). Three of the six are full 합니다체 sentences:

- `ui.ts:490`: "에이전트는 자기 실수를 잘 보지 못합니다."
- `ui.ts:558`: "확인은 커밋 하나에만 유효합니다."
- `ui.ts:616`: "잘 맡기는 것도 실력입니다."

The other three are noun phrases: "이슈에서 PR까지 세 단계", "사용할 수 있는 곳" and "궁금한 점". The page therefore ships with half its section headings in the form the issue asks it to leave.

The defect comes from the frame. The *Grounding* row for issue #25 (`frame/design.md:9`) lists the heading rule and says *Scope* items 1 to 5 carry it. No *Scope* item does, though: item 1 (`frame/design.md:27`) states the sentence endings, the -나요 question and the picture labels, and nothing about headings. A builder working from *Scope* builds exactly what the target holds. No test holds the rule either.

The fix below rewrites the three headings and states the rule in `site/copy.md`. It also adds a case that holds the rule. The orchestrator owes a correction row for *Scope* item 1. The e2e cases that read these headings (`site/e2e/site.spec.ts:184`, `:250`, `:277`) compare them with `ui.ts`, so the new text needs no change there. The wording of the headings is the owner's call. The three below are one option that keeps each section's fact.

```ts
// site/src/i18n/ui.ts, ko
problem: { heading: '자기 실수를 못 보는 에이전트', /* … */ },
commit: { heading: '커밋 하나에만 유효한 확인', /* … */ },
yourPart: { heading: '잘 맡기는 것도 실력', /* … */ },

// site/test/spec.test.ts, inside describe('the Korean copy')
// A section's heading is a noun phrase or a short question, as method pages
// in Korean write them (`copy.md`), never a sentence in 합니다체.
it('writes each section heading as a noun phrase or a question', () => {
  const headings = [ui.ko.problem, ui.ko.how, ui.ko.commit, ui.ko.yourPart, ui.ko.products, ui.ko.faq].map((s) => s.heading);
  expect(headings.filter((h) => /니다\.?$/.test(h))).toEqual([]);
});
```

```md
<!-- site/copy.md, a bullet under *The Korean edition is written, not translated*, after the 합니다체 bullet -->
- Write a section's heading as a noun phrase or a short question, as method pages in Korean write their headings, and never as a sentence. `test/spec.test.ts` *the Korean copy* holds that no heading ends in 합니다체.
```

```iadd
verdict: fixed 8754c0c
answer: The three Korean headings are noun phrases at 8754c0c: "스스로 하는 리뷰의 한계", "커밋 하나에만 유효한 확인" and "잘 맡기는 것도 실력". A case of site/test/spec.test.ts *the Korean copy*, "heads each section with a noun phrase or a question", reads the six section headings of ui.ko and refuses one that ends in a full stop, 다 or 요, and site/copy.md's Korean register bullet states the rule. The frame's omission is corrected by a row of frame/plan.md *Judgments of the run*. `pnpm --dir site run test` passed 75 cases.
```

### 2. The register tests let through the forms they say they refuse: "it’s" in English, and any 해요체 question in Korean

```iadd
severity: should
kind: promise not shown
location: `site/test/spec.test.ts:324`, `site/test/spec.test.ts:337-343`, `site/copy.md:94`, `site/copy.md:102`
evidence: executed `node <scratch>/test_tmp_register_regexes.mjs` and `node <scratch>/test_tmp_proposed_regexes.mjs <root>/site/src/i18n/ui.ts`, where `<scratch>` is this round's scratch directory
```

Why it matters: *Scope* item 4 and the *English register* acceptance row say that the case *the English copy* holds that no English line holds a contraction. `site/copy.md:94` says the same. The case's regex, `/\w[’'](t|re|ve|ll|d|m)\b/` (`spec.test.ts:324`), has no arm for `’s`. The probe showed that it passes "No, it’s a set of rules.", the FAQ answer at `098b6fc` that this change rewrote, and that it also passes "That’s", "Here’s", "Let’s" and "What’s". `frame/design.md` *Grounding* itself names "it’s" as one of the page's contractions. So a writer can put back the exact contraction the issue removed, and the test stays green.

The Korean case has the same kind of gap. Its comment (`spec.test.ts:338`), `site/copy.md:102`, *Scope* item 1 and the *Korean register* acceptance row all allow a question ending in -나요 only. The regex `/요(?=[.\s”']|$)/` (`spec.test.ts:343`) leaves out every `요?`, so "어떻게 써요?" passes. It also passes "써요!", "돼요)" and a 해요체 clause before a comma, as in "써요, 그다음".

The proposed regexes flag none of the 175 English and 176 Korean strings of `ui.ts` at the target. They catch every sample above, and they still pass "하나요?", "설치하나요?", "the project’s rules" and "the person’s part". The `’s` arm lists pronouns and is therefore a sample (contract rule 12): a contraction of a noun ("the check’s red") cannot be told from a possessive by a pattern, and that part is left to whoever reads the copy. The fix rewrites `copy.md:94` to say what the case holds, so that sentence no longer claims the whole class.

```ts
// site/test/spec.test.ts, the English copy
// The English page writes plain declaratives with no contraction, as method
// pages do (`copy.md`): no contraction of not, are, have, will, would or am,
// and no 's after a pronoun. A noun's 's reads as a possessive and is left
// to the reader.
it('uses no contraction', () => {
  const strings = stringsOf(ui.en);
  expect(strings.length).toBeGreaterThan(100);
  expect(
    strings.filter((s) => /\w[’'](t|re|ve|ll|d|m)\b|\b(it|that|there|here|what|where|who|how|let|he|she)[’']s\b/i.test(s)),
  ).toEqual([]);
});

// site/test/spec.test.ts, the Korean copy, the line at :343
expect(strings.filter((s) => /요(?=[.,!)\s”']|$)|(?<!나)요\?/.test(s))).toEqual([]);
```

```md
<!-- site/copy.md:94, its last sentence -->
`test/spec.test.ts` *the English copy* holds that no line holds a contraction of not, are, have, will, would or am, or an 's after a pronoun.
```

```iadd
verdict: fixed 8754c0c
answer: The English case now also refuses "it’s", "that’s", "there’s", "what’s", "here’s", "who’s" and "let’s", leaving a possessive such as "the person’s" to pass; the Korean case refuses 요 before a full stop, a question mark, an exclamation mark, a space, a closing quote or bracket, or the end, unless it follows 나, so a question in -나요 passes and "써요?" does not. Both cases pass over ui.ts at 8754c0c.
```

### 3. The English "Your part" no longer says the person keeps learning: "the skill keeps growing"

```iadd
severity: should
kind: promise not shown
location: `site/src/i18n/ui.ts:402`
evidence: executed `git grep -n -F "keeps growing" 1e65d21 -- site`; read `site/copy.md` *Each fact is said once*, the row "The person keeps learning to hand work over well", and `site/src/i18n/ui.ts:618`
```

Why it matters: *Scope* item 5 and the issue's fourth *Done when* item keep the page's facts. `site/copy.md` *Each fact is said once* gives "Your part" the fact that the person keeps learning to hand work over well. At `098b6fc` the English line said it ("so it pays to keep learning: writing clearer issues, …"), and the Korean line still does ("…판단하는 법을 계속 익혀야 합니다"). At the target the English line reads "so the skill keeps growing: clearer issues, rules the agents can follow, and reading what a run left behind…". That sentence drops the person, who is the one doing the learning. It says the skill grows by itself, and it lists skills after a verb that does not take them. The search printed this one line only. Since a search on the words is a sample, the fix was also checked against the copy.md row and the Korean line, both of which already state the fact.

```ts
// site/src/i18n/ui.ts:402, the sentence after "…merges at the end."
'The agents’ work is only as good as what they are given, so the person keeps learning to hand work over: clearer issues, rules the agents can follow, and reading what a run left behind well enough to decide a merge.'
```

```iadd
verdict: fixed 8754c0c
answer: The English Your part says "so the person has to keep learning: writing clearer issues, shaping rules the agents can follow, and reading what a run left behind well enough to decide a merge", as the Korean "계속 익혀야 합니다" does.
```

### 4. The header comment of `ui.ts` still tells the writer to write the Korean object in 해요체

```iadd
severity: should
kind: unforeseen defect
location: `site/src/i18n/ui.ts:15`
evidence: executed `git grep -n -F "해요체" 1e65d21 -- site`
```

Why it matters: the comment at the top of `ui.ts` is what a writer reads when they open the file that holds the copy. Line 15 says "The Korean object is written as Korean is written, in 해요체". The change rewrote the rule in `site/copy.md:102` and the case in `spec.test.ts` but left this sentence. Contract rule 19 requires a change to remove a statement of the old fact in the same commit. The search printed five lines. `copy.md:90` and `copy.md:102` name 해요체 as the register to avoid, and `spec.test.ts:338` and `:340` name it as the ending the case refuses, so all four are correct. Line 15 is the only one that still states the old rule.

```ts
// site/src/i18n/ui.ts:15-19
// The Korean object is written in 합니다체, as `copy.md` states, and keeps
// commands and commit hashes as the English object has them. It addresses
// the reader without a pronoun, or as 사람 as the specification does, and
// never as 당신. The hero's pull request mock names the reader 나, as the
// reader's own pull request would.
```

```iadd
verdict: fixed 8754c0c
answer: The header comment of site/src/i18n/ui.ts says the Korean object is written in 합니다체.
```

### 5. `site/copy.md` names 확인 and 통과 as the page's only Korean words for the check, while the page now writes 체크 and 다시 실패

```iadd
severity: should
kind: unforeseen defect
location: `site/copy.md:75`, `site/src/i18n/ui.ts:559`, `site/src/i18n/ui.ts:569`
evidence: executed `git grep -n -F "in Korean 확인" 1e65d21 -- site` and `grep -n "체크\|다시 실패" site/src/i18n/ui.ts` at `1e65d21`
```

Why it matters: `site/copy.md:75` says the page's word for the last agent's result is, "in Korean 확인 and 통과, in every section and in the hero's mock. The page writes no other word for it". The change brought in two other words.

- 체크 is now the subject of the one-commit section's text (`ui.ts:559`: "체크는 다시 실패합니다. 따라서 통과한 체크는…") and the head of the mock's checks (`ui.ts:479`). `copy.md:103` asks for 체크 "for a pull request's checks".
- 실패 now names a state: "다시 실패" replaces "다시 빨간불" (`ui.ts:569`, `:602`).

So `copy.md` now gives the next writer two contradictory rules. Following line 75, the writer would turn the 체크 of the one-commit section back into 확인. Following line 103, they would keep it. The Korean states are now 통과, 다시 실패 and 통과 못 함, and line 75 names none of them except through 통과. The fix keeps the page as it is, which follows the owner's ask for 체크, and makes line 75 say which word stands where.

```md
<!-- site/copy.md:75 -->
The page's word for the result of the last agent's work is a check that passes, or goes red again, or does not pass. In Korean the agent's work is 확인, the result as the pull request shows it is 체크, and its states are 통과, 다시 실패 and 통과 못 함, in every section and in the hero's mock. The page writes no other word for it, such as a certificate.
```

```iadd
verdict: fixed 8754c0c
answer: site/copy.md names the page's Korean words for the check as 확인, 통과, 다시 실패 and 체크, which are the words ui.ts writes.
```

## Confirmations

What matched: whether the Korean sentences are in 합니다체 and the English lines hold no contraction, apart from the headings of finding 1. The stricter regexes of finding 2 flag none of the 176 Korean or 175 English strings of `ui.ts` at the target (executed, `test_tmp_proposed_regexes.mjs`). The picture labels the diff changed ("머지만 남음", "“문제없어 보임. 완료.”", "지적 1: 한도가 리셋되지 않음") are noun phrases (read, `ui.ts:485`, `:505`, `:525`).

What matched: whether the order of the sections stays. The diff touches no component and no page under `site/src/components/` or `site/src/pages/`, so `Home.astro:42-48` keeps its order (read, `git diff --stat 098b6fc 1e65d21`).

What matched: whether the hero's primary button reads "더 알아보기" and "Learn more" and still opens the specification. `Hero.astro:31` renders `readSpec` with `specHref(lang)`, and `site/e2e/site.spec.ts:225-226` asserts the text and the `href`. The assertion is a Playwright web-first `toHaveText`, which waits for the condition, so the changed case acts on no unreached state by `skills/code-review/when-a-case-acts.md` (read).

What matched: whether centring `.head` breaks a section on a narrow screen. At `width <= 900px`, `.head` becomes one column (`site.css:1518-1522`), so `align-items: center` has no vertical effect there, and the layout below that width is unchanged. Above it, the two columns of `Problem.astro`, `How.astro`, `YourPart.astro` and `Products.astro` centre against each other. The one-commit section uses `.commit-head` (`site.css:984-987`), which the diff leaves alone (read).

What matched: whether what worked before still works. The diff changes the values of `ui.ts` and no key of its `Strings` interface, so each component reads the same fields (read, `ui.ts:32-222`). No string under `site/` still holds 명세, 맥락, 초기화, 받은편지함, 빨간불 or "Read the spec" (executed, `grep -rn` over `site/src`, `site/e2e`, `site/test`, `site/copy.md` and `README.ko.md`).

What matched: whether the change owes a break of a seam. The diff changes string values, one CSS value and test assertions, and it adds no wiring between modules. So no break is owed by `skills/code-review/SKILL.md` *Probes and regression tests* (read).

## Nits

| What differs | Location |
|---|---|
| The phase's Status cell reads `built` where *Phases* takes the commit that closed the phase, `1e65d21` at this target | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/plan.md:23` |
| *Scope* item 7 says the links inside the sections read as a "자세히 보기" in Korean. The two links of How it works, "단계 뒤에 있는 원칙" and "어떤 실행도 지키는 규칙" (`ui.ts:552-553`), do not, and they held no "명세에서" to replace | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/design.md:33` |

## Not judged

| What | Location | Who answers |
|---|---|---|
| The diff also changes `readSpecShort`, the specification button of the header that shows on every page (`Header.astro:60`), to "Learn more" and "더 알아보기". *Scope* item 7 and `routing.md` name only the hero's primary button. The round cannot tell whether the owner's ask meant the header button too | `site/src/i18n/ui.ts:232`, `site/src/i18n/ui.ts:448` | the orchestrator, from the owner's ask |
| Whether these lines read naturally, which is the owner's taste and which the owner read before the commit: the passive "The issue is written as it would be for a colleague." (`ui.ts:326`), "what gets installed is a product that follows them" (`ui.ts:428`), and the "…에 대한 것입니다" close of `ui.ts:559`, which reads as translated | `site/src/i18n/ui.ts:326`, `site/src/i18n/ui.ts:428`, `site/src/i18n/ui.ts:559` | the owner, through the orchestrator |
| Whether 스펙 reaches the Korean link label of the English README, which still reads "명세 (한국어)". *Scope* item 6 names `README.ko.md` only | `README.md:25` | the orchestrator |
| The work item holds no `trail/phases/phase-1.md`, `gaps.md` or `changelog.md`, so no `seen red` claim for the new and changed cases and no `## Not verified` row for the broad gate stands anywhere. The round's probe shows that the English case flags "doesn’t" and the Korean case flags a 요 ending, so each fails on part of the copy at `098b6fc` (executed). Whether the session-built phase owes these files is the orchestrator's decision | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/plan.md:23` | the orchestrator |
| The broad gate, `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`, including the e2e suite, is `unverified` at this round. It is not the proofer's to run (contract rule 2). This round leaves findings open. Once they close, a verifying round, the orchestrator's runs on the real path, the broad run and the inspector's spawn follow in the order `skills/implement/orchestration.md` *Orchestrator: the order inside a ticket* gives | `site/package.json` | the orchestrator |

## Probes

| Command | Result |
|---|---|
| `node <scratch>/test_tmp_register_regexes.mjs`, `<scratch>` being this round's scratch directory | The English regex of `spec.test.ts:324` passed "No, it’s a set of rules.", "That’s the check.", "Here’s how it works.", "Let’s start with the issue." and "What’s left is the merge.", and flagged "It doesn’t mean there are no bugs.". The Korean regex of `spec.test.ts:343` passed "어떻게 써요?", "이슈를 써요!" and "맡기면 돼요)", and flagged "이슈를 써요." |
| `node <scratch>/test_tmp_proposed_regexes.mjs <root>/site/src/i18n/ui.ts` | The proposed regexes flagged none of the 175 English and 176 Korean strings of `ui.ts` at `1e65d21`. They flagged every contraction and 해요체 sample above, and passed "the project’s rules", "the person’s part", "다른 모델을 써야 하나요?" and "설치하나요?" |
