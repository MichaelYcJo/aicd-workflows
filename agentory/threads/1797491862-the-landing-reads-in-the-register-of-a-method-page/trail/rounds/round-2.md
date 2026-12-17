# Review round 2: 1797491862-the-landing-reads-in-the-register-of-a-method-page

```iadd
target: e0ea8b1, fixes 1e65d21..8754c0c
```

This round verifies the fixes. It read round 1's record first, then the fix diff `git diff 1e65d21 8754c0c`. It then read the records `e0ea8b1` changed: `frame/plan.md`, which now holds one correction row, `frame/design.md` *Scope* items 1 and 7, `changelog.md` and `gaps.md`. From round 1 it carried only coordinates: the components that render each `heading` (`Problem.astro:23`, `Commit.astro:25`, `YourPart.astro:20`) and the place of `stringsOf` in `spec.test.ts`. Each verdict below was reached at `e0ea8b1`. The fix diff changes string values, one comment, test assertions and `README.md`. It adds no wiring between modules, so no seam break is owed.

Of round 1's *Not judged* rows, two are answered at `e0ea8b1`. The header's button follows the hero's by a row of *Judgments of the run* and by the new wording of *Scope* item 7. `README.md:25` now reads "스펙 (한국어)".

## Findings

### 1. The register tests still name the whole class while holding a sample, and the fix left out the comma arm and four pronouns that round 1 named

```iadd
severity: should
kind: unforeseen defect
location: `site/copy.md:94`, `site/test/spec.test.ts:319-324`, `site/test/spec.test.ts:351`, `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/design.md:30`, `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/changelog.md:1`
evidence: executed `node <scratch>/test_tmp_fixed_regexes.mjs <root>/site/src/i18n/ui.ts`, where `<scratch>` is this round's scratch directory, and `git grep -n -F "holds a contraction" e0ea8b1 -- site agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page`
reopens: round-1#2
recurs: round-1#2
```

Why it matters: round 1's finding 2 was closed `fixed 8754c0c`, but the close does not hold for two parts of what the finding named.

First, the sentences that state what the English case holds were left as they were. The finding's location and its fix named `site/copy.md:94`. The finding's grounds said the `’s` arm lists pronouns, so it is a sample under contract rule 12: a noun's contraction ("the check’s red") cannot be told from a possessive by a pattern. At `e0ea8b1` the search prints three sentences that still say the case holds that no English line holds a contraction:

- `site/copy.md:94`
- *Scope* item 4 (`frame/design.md:30`)
- the last sentence of `changelog.md:1`

A writer who reads `copy.md` trusts the case to catch a contraction it lets through. The probe shows it lets through "Where’s the issue?", "How’s it checked?" and "She’s done.". The case's comment (`spec.test.ts:319-320`) says "with no contraction" as well.

Second, the fix narrowed both regexes against round 1's fix block:

- The English arm drops `where`, `how`, `he` and `she`.
- The Korean lookahead (`spec.test.ts:351`) drops the comma. Round 1's grounds named that sample ("a 해요체 clause before a comma, as in '써요, 그다음'"), and the probe shows "이슈를 써요, 그다음 기다립니다." passes at the target.

The close's `answer:` lists the characters it kept and does not say why the comma went. The wider arms flag none of the strings of `ui.ts` at `8754c0c` (probe), so keeping them costs the page nothing.

The search for the fact's words is a sample under contract rules 12 and 19. The fix below covers each place it printed and the case's comment.

```ts
// site/test/spec.test.ts, the English copy
// The English page writes plain declaratives with no contraction, as method
// pages do (`copy.md`). The case holds no contraction of not, are, have, will,
// would or am, and no 's after a pronoun; a noun's 's reads as a possessive
// and is left to whoever reads the copy.
it('uses no contraction', () => {
  const strings = stringsOf(ui.en);
  expect(strings.length).toBeGreaterThan(100);
  expect(
    strings.filter((s) => /\w[’'](t|re|ve|ll|d|m)\b|\b(it|that|there|here|what|where|who|how|let|he|she)[’']s\b/i.test(s)),
  ).toEqual([]);
});

// site/test/spec.test.ts:351
expect(strings.filter((s) => /(?<!나)요(?=[.,?!\s”')]|$)/.test(s))).toEqual([]);
```

```md
<!-- site/copy.md:94, its last sentence -->
`test/spec.test.ts` *the English copy* holds that no line holds a contraction of not, are, have, will, would or am, or an 's after a pronoun; a noun's 's is left to whoever reads the copy.

<!-- frame/design.md:30, the clause on the English case (a correction row, if the orchestrator keeps the frame as committed) -->
a case *the English copy* holds that no English line holds a contraction of not, are, have, will, would or am, or an 's after a pronoun.

<!-- changelog.md:1, the end of its last sentence -->
… that no Korean heading is a sentence and that no English line holds a contraction of not, are, have, will, would or am, or an 's after a pronoun.
```

```iadd
verdict: fixed a72e37f
answer: At a72e37f the English case also refuses a 's after where, how, he and she, and the Korean case refuses 요 before a comma, so "Where’s", "How’s", "She’s" and "이슈를 써요, 그다음 기다립니다." fail it; `pnpm --dir site run test` passed 75 cases over ui.ts. site/copy.md, the case's comment, frame/design.md Scope item 4 and its scenario row, and changelog.md now say what the English case refuses, the contractions of not, are, have, will, would and am and a pronoun's 's, and that a possessive passes; site/copy.md adds that a contraction outside that list is the reader's to catch. changelog.md also limits the "자세히 보기" links to those that named the specification, the round's first Nit.
```

## Confirmations

```iadd
confirms: round-1#1
```
What holds: at `8754c0c` the three Korean headings are noun phrases: "스스로 하는 리뷰의 한계", "커밋 하나에만 유효한 확인" and "잘 맡기는 것도 실력" (`ui.ts:490`, `:558`, `:616`). The six headings the new case reads are all noun phrases (executed, probe). The new case "heads each section with a noun phrase or a question" refuses a heading that ends in `.`, `다` or `요`. The probe shows it flags "확인은 커밋 하나에만 유효합니다.", the form of `1e65d21`, so it fails against the build it fixes, and it passes a question ending in `?`. `site/copy.md:102` states the rule. A correction row of `frame/plan.md` *Judgments of the run* records the frame's omission and opens with the correction row's words, and *Scope* item 1 now names the rule. The new headings keep each section's fact (read).

```iadd
confirms: round-1#3
```
What holds: `ui.ts:402` now says "so the person has to keep learning: writing clearer issues, shaping rules the agents can follow, and reading what a run left behind well enough to decide a merge". That restores the fact the `site/copy.md` *Each fact is said once* row gives "Your part", and matches the Korean "계속 익혀야 합니다" (read).

```iadd
confirms: round-1#4
```
What holds: `ui.ts:15` says the Korean object is written in 합니다체. `git grep -n -F "해요체" e0ea8b1 -- site` prints `copy.md:90` and `:102` and `spec.test.ts:338` and `:348`. Each names 해요체 as the register to avoid or the ending the case refuses, and none states the old rule (executed).

```iadd
confirms: round-1#5
```
What holds: `site/copy.md:75` names the Korean words as 확인, 통과, 다시 실패 and 체크. These are the words `ui.ts` writes for the check and its states (`ui.ts:479`, `:559`, `:569`, `:602`), and the sentence no longer contradicts `copy.md:103` (read).

What matched: whether the fix diff breaks what worked before. It changes string values of existing keys, one comment, one assertion of each register case and one link label of `README.md`, and it adds one case. No component, style or e2e case changed, and the e2e cases that read the headings compare them with `ui.ts` (`site/e2e/site.spec.ts:184`, `:250`, `:277`) (read, `git diff --stat 1e65d21 8754c0c`).

What matched: whether the new case covers anything its group does not. The other cases of *the Korean copy* read sentence endings over every string. None of them reads which strings are headings or refuses a sentence-final full stop there, so the heading case is the only one that holds *Scope* item 1's heading rule (read, `spec.test.ts:328-354`).

## Nits

| What differs | Location |
|---|---|
| The changelog says "the links inside the sections read '자세히 보기'". The two links of How it works ("단계 뒤에 있는 원칙", "어떤 실행도 지키는 규칙", `ui.ts:552-553`) do not, and *Scope* item 7 now says "the links inside the sections that named the specification" | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/changelog.md:1` |
| The phase's *Verified by* cell gives the broad gate, which is the orchestrator's run, and `gaps.md` *Not verified* holds no row that names the orchestrator for it | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/gaps.md` *Not verified* |

## Not judged

| What | Location | Who answers |
|---|---|---|
| The work item still holds no `trail/phases/phase-1.md`, so no `seen red` claim of the build stands for the new and changed cases. This round's probe shows that the heading case and both register regexes flag the forms of `1e65d21` and `098b6fc` they were written against (executed). Whether the session-built phase owes the record is the orchestrator's decision | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/plan.md:23` | the orchestrator |
| The broad gate, `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`, the e2e suite among it, is `unverified` at this round. It is not the proofer's to run (contract rule 2). This round leaves finding 1 open. Once it closes and a round confirms it, the orchestrator's runs on the real path, the broad run and the inspector's spawn follow in the order `skills/implement/orchestration.md` *Orchestrator: the order inside a ticket* gives | `site/package.json` | the orchestrator |

## Probes

| Command | Result |
|---|---|
| `node <scratch>/test_tmp_fixed_regexes.mjs <root>/site/src/i18n/ui.ts`, `<scratch>` being this round's scratch directory | The English regex of `8754c0c` flagged "No, it’s a set of rules.", "That’s the check." and "Let’s start.", and passed "Where’s the issue?", "How’s it checked?", "She’s done." and "the person’s part". The Korean regex flagged "어떻게 써요?", "이슈를 써요!" and "맡기면 돼요)", and passed "이슈를 써요, 그다음 기다립니다." and "다른 모델을 써야 하나요?". The heading regex flagged "확인은 커밋 하나에만 유효합니다." and "잘 맡기는 것도 실력이다", and passed "에이전트는 왜 자기 실수를 놓칠까?" and "무엇이 다른가". The wider arms of finding 1 flagged no string of `ui.en` or `ui.ko`. The six Korean headings printed as six noun phrases |
