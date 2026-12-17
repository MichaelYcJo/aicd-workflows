# Implementation Plan: the landing reads in the register of a method page

## Technical context

The tree as read at `098b6fc`.

`site/src/i18n/ui.ts` holds both editions' lines; `site/copy.md` holds the rules; `site/test/spec.test.ts` *the Korean copy* holds the Korean register; `site/e2e/site.spec.ts` holds the primary button's text; `site/src/styles/site.css` `.head` aligns the section heads (`frame/design.md` *Grounding*).

## Alternatives considered

| Approach | Failure scenario | Verdict |
|---|---|---|
| 합니다체 for the Korean page | none the issue names | chosen: the AI-DLC introduction and Conventional Commits write it, and a method page reads in it without the distance of 한다체 |
| 한다체, as 12factor and semver write | The page reads as a reference text, colder than the owner's example | rejected |
| Keep "context" in Latin letters inside Korean sentences | A Korean sentence mixes scripts where 스펙 is written in Hangul | rejected: 컨텍스트, as 스펙 |

No choice is left to the build.

## Phases

| Phase | Stands on | Delivers | Verified by | Status |
|---|---|---|---|---|
| 1 | nothing | The landing's lines in both registers, with the developers' words, the new button, the centred heads, and the rules and tests that hold them; *Scope* items 1 to 9 | `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`; issue #25 *Done when* items 1 to 5 by `site/test/spec.test.ts` *the Korean copy* and *the English copy* reading `ui.ts` in the tree | built |

## Overlap with the release

No other work item is open in this repository on 2026-12-17: #19, #20 and #23 have merged.

## Operational impact

None.

## Judgments of the run

| Date | Judgment | Grounds | Judged against |
|---|---|---|---|
| 2026-12-17 | Which frame statement the reading of the frame against issue #25 proposes to change: none. | The frame was drawn by the orchestrator from the issue and the owner's asks on the draft, and each *Scope* item is a *Done when* item or one of those asks. | `skills/implement/orchestration.md` *The frame is read against the issue at the spawn* |
| 2026-12-17 | Which correction the person gave holds for the next run: the Korean landing writes 합니다체, and a development term takes the word Korean developers use, not its dictionary translation. | The owner read the 해요체 page and the AI-DLC introduction and found the 해요체 page AI-written, then asked for 스펙 over 명세 and context over 맥락. `site/copy.md` now holds both rules. | `site/copy.md` *The Korean edition is written, not translated* |
| 2026-12-17 | Which prefix the pull request's title takes: `fix:`. | The landing's register was wrong for a method page, and the change corrects it without a new behaviour. | `~/.claude/skills/commit-pr-convention/SKILL.md` *커밋 메시지* |
