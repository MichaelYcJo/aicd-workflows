# Review round 3: 1797491862-the-landing-reads-in-the-register-of-a-method-page

```iadd
target: 73bfe32, fixes e0ea8b1..a72e37f
```

This round verifies the fix. It read round 2's record first, then `git diff e0ea8b1 73bfe32`. In that range, `a72e37f` changes `site/test/spec.test.ts` and `site/copy.md`. The two commits after it change only the work item's records: round 2's close, *Scope* item 4 and the *English register* row of `frame/design.md`, and `changelog.md`. `site/` is the same at `a72e37f` and at `73bfe32` (executed, `git diff --quiet a72e37f 73bfe32 -- site`, exit 0). From round 2 the round carried only coordinates: the lines of the two register regexes and the sentences that state what the cases hold. The fix diff changes two regexes, one comment and one sentence of `copy.md`. It adds no unit and no wiring, so no seam break is owed.

## Findings

## Confirmations

```iadd
confirms: round-2#1
```
What holds: at `a72e37f` the English case (`spec.test.ts:325`) also refuses a `’s` after where, how, he and she. The Korean case (`spec.test.ts:352`) now refuses 요 before a comma. The probe shows the English case flags "Where’s the issue?", "How’s it checked?" and "She’s done." but passes "the person’s part" and "the project’s rules". It shows the Korean case flags "이슈를 써요, 그다음 기다립니다." but passes "다른 모델을 써야 하나요?" and "설치하나요?". Neither case flags any of the 175 English or 176 Korean strings of `ui.ts` (executed).

The three sentences round 2 named now state what the case holds and no more:

- `site/copy.md:94` names the list and says a contraction outside it is the reader's to catch.
- *Scope* item 4 and the *English register* scenario row of `frame/design.md` now say that the case refuses the listed contractions and lets a possessive pass.
- `changelog.md:1` names the same list.

The case's comment (`spec.test.ts:319-321`) names the list as well (read). The pronoun lists in `copy.md:94` and in the comment match the regex word for word (read).

What matched: whether the fix diff breaks what worked before. It touches only the two assertions, the comment above the English case and one sentence of `copy.md`. The probe shows the page's strings still pass both cases, and the `changelog.md` edit also narrows the "자세히 보기" links to those that named the specification, which matches *Scope* item 7 and `ui.ts` (executed, read).

## Nits

| What differs | Location |
|---|---|
| The phase's *Verified by* cell gives the broad gate, which is the orchestrator's run, and `gaps.md` *Not verified* still holds no row that names the orchestrator for it. Round 2 raised this nit and the range leaves it as it was | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/gaps.md` *Not verified* |

## Not judged

| What | Location | Who answers |
|---|---|---|
| The work item still holds no `trail/phases/phase-1.md`, so no `seen red` claim of the build stands for the cases. This round's and round 2's probes show the cases flag the forms they were written against (executed). Whether the session-built phase owes the record is the orchestrator's decision | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/frame/plan.md:23` | the orchestrator |
| The broad gate, `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`, with the e2e suite, is `unverified`. It is not the proofer's to run (contract rule 2). This round leaves no finding open. What comes due next is the orchestrator's runs on the real path, then its broad run, then the inspector's spawn, in the order `skills/implement/orchestration.md` *Orchestrator: the order inside a ticket* gives | `site/package.json` | the orchestrator |

## Probes

| Command | Result |
|---|---|
| `node <scratch>/test_tmp_a72e37f_regexes.mjs <root>/site/src/i18n/ui.ts`, `<scratch>` being this round's scratch directory | The English regex of `a72e37f` flagged "No, it’s a set of rules.", "Where’s the issue?", "How’s it checked?" and "She’s done.", and passed "the person’s part" and "the project’s rules". The Korean regex flagged "어떻게 써요?" and "이슈를 써요, 그다음 기다립니다.", and passed "다른 모델을 써야 하나요?" and "설치하나요?". Neither regex flagged any of the 175 strings of `ui.en` or the 176 of `ui.ko` |
