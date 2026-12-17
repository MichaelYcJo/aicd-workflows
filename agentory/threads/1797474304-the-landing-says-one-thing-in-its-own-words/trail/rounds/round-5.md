# Review round 5: 1797474304-the-landing-says-one-thing-in-its-own-words

```iadd
target: d4ac42c, fixes ed353e7..d4ac42c
```

This is a verifying round. It reviewed three commits in the range. `ff46f55` fixes round 4's finding 1 and writes the owner's lines for Your part. `cd8b8ce` adds the correction row that folds issue #21 into this work item, and the table of the mock's lines in `owner-copy.md`. `d4ac42c` writes the mock's lines, narrows the picture rule of `site/copy.md`, and changes the cases. The other commits in the range change only the work item's records: `2fa9d21`, `ab83637` and `1d5a863`. Each verdict below was reached at `d4ac42c`. In the commands this record quotes, `<root>` is the top level of the round's clone, and `<scratch>` is the round's scratch directory.

Facts carried from earlier rounds and not re-established: the seams the phase diffs touched, and the breaks phases 2 and 3 claim for them, which round 1 read; and the first page load of an end-to-end run that timed out in round 1's clone, which stays a row of round 1's `## Not judged`. No page load timed out in this round's runs. The round held the build to the frame as the correction rows of `frame/plan.md` *Judgments of the run* correct it, the row at `frame/plan.md:90` among them. It did not judge the copy's taste, which belongs to the owner in `owner-copy.md`.

Round 3's finding 1 stays closed `deferred #21` in its record, and this record does not write it up again. `d4ac42c` settles what that finding named. The finding said the hero's mock stated How it works' step 2, against the rule at `copy.md:54` that a picture states only its own section's fact. Issue #21 offered two ways to settle it. The correction row at `frame/plan.md:90` takes the second way and narrows the rule. `site/copy.md:54` now lets the hero's mock picture the whole run the hero's text names, provided it states no fact that no section states. The round read each line of the mock in both languages (`ui.ts:247-270`, `ui.ts:462-485`) against the table of facts at `copy.md:56-67`. Each line pictures a fact that a section states:

- "Wrote issue #42" and "answered 2 questions up front" picture How it works, step 1.
- The four agents "each starting fresh", with their roles, picture step 2.
- "took no part in the work" pictures step 3.
- The two checks "passed at" the commit picture the one-commit section.
- "Ready for you to merge." pictures Your part.

Issue #21's second way names only the alt text as rewritten. The build rewrote every line of the table, because the owner asked for all of them (`owner-copy.md`, its last section). That table, and no other source, is the source of the lines. The end-to-end case on the hero's card now holds those lines to `ui.ts` (`site/e2e/site.spec.ts:334-344`). Round 4's `## Not judged` row on the mock's "certified at" and "Nothing to reread." is answered too. The mock now says "passed at" and "Ready for you to merge.", and "통과" and "머지만 남았어요.".

## Findings

None.

## Confirmations

```iadd
confirms: round-4#1
```
What holds: the close `fixed ff46f55` holds. `site/README.md:3`, `site/README.md:46`, `site/README.md:48` and `site/README.md:60` now name the hero's heading among the places that take the method's name from the title. `site/src/content/page.ts:1-4` and `site/src/content/page.ts:42-44` say the same. The round re-ran the finding's evidence command at `d4ac42c`. It printed `README.md:3`, `:46` and `:60`, each of which now names the hero's heading, and `copy.md:21`, which already did. The round also ran the close's own listing, `git grep -n -i -e logo -e "method's name" -e 'method’s name' -- site ':!site/pnpm-lock.yaml' ':!site/public'`. It read each sentence the listing printed that lists the places of the name. No sentence leaves the hero's heading out. The fix replaces no mechanism and is no race, and the finding carries no `recurs:` line, so the close owed no list beyond the class it names. The close calls that list a sample, as the search is. This was executed and read.

What matched: whether the change does what the issue asks. Issue #20 leaves the copy to the owner's look, and the correction row at `frame/plan.md:90` folds in issue #21. Issue #21 is done when the owner has chosen one of its two ways and `site/copy.md` and the hero agree on it in both languages. The owner's choice is the narrowed rule (`owner-copy.md:69`, `frame/plan.md:90`). `copy.md:54` states it, `copy.md:75` gives the page's word for the result, and `copy.md:96-97` gives the Korean mock's 나 and its noun phrases. A script read each line of `owner-copy.md`'s Your part section and of its mock table, and looked for each in `ui.ts`, with the apostrophes set as the page sets them and `${hash}` read as `<hash>`. It found every line, in both languages (`## Probes`). `copy.md:65` gives Your part the fact the owner's new text adds, and no other section's text says it. No string of the page writes "certif" or "인증" any more. This was executed and read.

What matched: whether what worked before still works. `d4ac42c` changes the values of `hero.card` and no key, and `Hero.astro` is not in the range, so the card draws the same elements. No case pinned the old strings. A search of `site` for "certif", "인증", "reread", "다시 읽", "still merge" and "#21" printed comments and case names alone, and none of them is an assertion on the old lines. The Korean case on 당신 still holds: 나 is the one pronoun the Korean page writes, and `copy.md:96` names it. The `gaps.md` row that the range changed was reworded in place, and no row left the memo. This was executed and read.

What matched: whether the tests protect the change. The range touches one seam, the hero card's lines in `ui.ts` and the markup in `Hero.astro` that draws them. The new assertions of the end-to-end case are what hold it. The round broke the markup twice, once in the outset row and once in each agent's line. The case failed each time, on `/` and on `/ko/`, at the line the break reached. The case on 해요체 now reads the mock as well. It failed when the round put a 합니다체 question into the mock's merge line, which shows two things: the case now reaches the mock, and it now refuses a question ending, which round 4 named as a gap. This was executed (`## Probes`).

Two places outside the range still call the result a certificate. They are the comments at `OneCommit.tsx:1`, `OneCommit.tsx:13-14` and `Commit.astro:2-3`, and the title of the end-to-end case at `site/e2e/site.spec.ts:241-245`. `copy.md:75` says the page writes no word for the result but "check". These comments and the case title are not the page, and they name the section by the name that `frame/design.md` *Scope* item 2 gives it. So they are no finding.

## Nits

| What differs | Location |
|---|---|
| The *Hero* section still says the mock's lines "stay as they stand; issue #21 decides them". The same file's last section and the correction row at `frame/plan.md:90` replace that with the table of the mock's lines. | `agentory/threads/1797474304-the-landing-says-one-thing-in-its-own-words/owner-copy.md:11` |

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether the lines the builder wrote that `owner-copy.md` does not give read as a person would write them, in both languages. The mock's lines that the table does not give are among them. The `gaps.md` rows under *Not verified* list each of these lines. | `site/src/i18n/ui.ts` | the owner, at the pull request (`frame/questions.md` Q1) |
| The broad gate. The round ran three breaks, an install, a build and two reads by command, and no suite whole. The suite is `unverified` at `d4ac42c`. The round leaves nothing open. What comes due next is in the order of `skills/implement/orchestration.md` *Orchestrator: the order inside a ticket*: first the orchestrator's runs on the real path, then its broad run, and then the inspector's spawn. | `agentory/config.json` `Broad gate` | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile --offline`, in the round's clone | exit 0 |
| `git grep -n -e 'the logo, the page' -e 'The logo, the page' -e 'each section.s heading' -e 'which the logo shows' -e 'every line of copy that names the method' -- site ':!site/pnpm-lock.yaml'`, from `<root>`, round 4's finding 1's evidence command | printed `site/README.md:3`, `:46`, `:60` and `site/copy.md:21`, each naming the hero's heading among the name's places |
| `python3 - <root>/agentory/threads/<id>/owner-copy.md <root>/site/src/i18n/ui.ts`, a script that looks in `ui.ts` for each line of `owner-copy.md`'s Your part section and its mock table, where `<id>` is the work item's id | printed an empty list: no line missing |
| Break A: `Hero.astro:52` edited to draw `{c.outsetHead}` in place of `{c.outsetAfter}`, then `pnpm run build` and `pnpm exec playwright test e2e/site.spec.ts -g "hero's card"`, from `<root>/site`; restored after the run | build exit 0; test exit 1; 2 failed, the case "the hero's card on … is shortened at 390px and whole at 1280px, and draws the mock's lines" on `/` and `/ko/`, at `.you-row`: expected "youWrote issue #42answered 2 questions up front", received "youWrote issue #42At the start"; expected "나이슈 #42 작성시작 전에 질문 2개에 답함", received "나이슈 #42 작성시작할 때" |
| Break B: `Hero.astro:64` edited to draw `{s.id}` in place of `{s.not}`, then the same build and test, from `<root>/site`; restored after the run | build exit 0; test exit 1; 2 failed, the same case on `/` and `/ko/`, at `.chain .did`: expected "Planned the changewrote no code" and the three rows after it, received "Planned the changeagent 1" and so on; in Korean, expected "변경 설계코드는 안 씀", received "변경 설계에이전트 1" |
| Break C: `ui.ts:485` edited to write '머지만 남았습니까?' in place of '머지만 남았어요.', then `pnpm exec vitest run test/spec.test.ts`, from `<root>/site`; restored after the run | exit 1; 1 failed, 59 passed; the failing case was "the Korean copy > writes in 해요체, with no 합니다체 ending, the hero’s mock included", which received `[ '머지만 남았습니까?' ]` |
