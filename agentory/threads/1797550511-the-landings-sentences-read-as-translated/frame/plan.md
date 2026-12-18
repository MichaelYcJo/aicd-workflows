# Implementation Plan: the landing's sentences read as written in their language

## Technical context

The tree as read at `9bec865`.

`site/src/i18n/ui.ts` holds both editions' lines and `site/copy.md` the patterns the copy does not use (`frame/design.md` *Grounding*).

## Alternatives considered

| Approach | Failure scenario | Verdict |
|---|---|---|
| Rewrite the lines and name the pattern in `site/copy.md` for the reader | A later line keeps an English structure and only a reader catches it | chosen: whether a sentence reads as its language's writer would put it is meaning, which a reader judges |
| A unit case that refuses words such as 따라서 or 곧 | It passes a translated sentence that avoids those words, and refuses a sentence where the word is natural | rejected: a list of words guesses at meaning |

No choice is left to the build.

## Phases

| Phase | Stands on | Delivers | Verified by | Status |
|---|---|---|---|---|
| 1 | nothing | The rewritten lines of both editions, the hero's paragraphs and pattern 11; *Scope* items 1 to 9 | `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`; *Scope* items 1 and 2 by the proofer's reading | |

## Overlap with the release

No other work item is open in this repository on 2026-12-18.

## Operational impact

None.

## Judgments of the run

| Date | Judgment | Grounds | Judged against |
|---|---|---|---|
| 2026-12-18 | Which frame statement the reading of the frame against issue #27 proposes to change: none. | The frame was drawn by the orchestrator from the issue and the lines the owner approved, and each *Scope* item is a *Done when* item. | `skills/implement/orchestration.md` *The frame is read against the issue at the spawn* |
| 2026-12-18 | Which correction the person gave holds for the next run: a review of copy reads each sentence for whether it reads as written in its language, not only for the rules of its endings. | The owner found two translated sentences on the page #25's review cleared, and asked whether it had been checked. | `site/copy.md` *Patterns the copy does not use* |
| 2026-12-18 | Which prefix the pull request's title takes: `fix:`. | The lines read wrong and the change corrects them without a new behaviour. | `~/.claude/skills/commit-pr-convention/SKILL.md` *커밋 메시지* |
