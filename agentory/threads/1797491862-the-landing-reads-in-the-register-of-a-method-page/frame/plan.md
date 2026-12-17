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
| 1 | nothing | The landing's lines in both registers, with the developers' words, the new button, the centred heads, and the rules and tests that hold them; *Scope* items 1 to 9 | `pnpm --dir site install --frozen-lockfile && pnpm --dir site run verify`; issue #25 *Done when* items 1 to 5 by `site/test/spec.test.ts` *the Korean copy* and *the English copy* reading `ui.ts` in the tree | built at 1e65d21, fixed at 8754c0c |

## Overlap with the release

No other work item is open in this repository on 2026-12-17: #19, #20 and #23 have merged.

## Operational impact

None.

## Judgments of the run

| Date | Judgment | Grounds | Judged against |
|---|---|---|---|
| 2026-12-17 | Which frame statement the reading of the frame against issue #25 proposes to change: none. | The frame was drawn by the orchestrator from the issue and the owner's asks on the draft, and each *Scope* item is a *Done when* item or one of those asks. | `skills/implement/orchestration.md` *The frame is read against the issue at the spawn* |
| 2026-12-17 | Which correction the person gave holds for the next run: the Korean landing writes 합니다체, and a development term takes the word Korean developers use, not its dictionary translation. | The owner read the 해요체 page and the AI-DLC introduction and found the 해요체 page AI-written, then asked for 스펙 over 명세 and context over 맥락. `site/copy.md` now holds both rules. | `site/copy.md` *The Korean edition is written, not translated* |
| 2026-12-17 | Which frame statement this corrects: `frame/design.md` *Grounding* names *Scope* items 1 to 5 as carrying the issue's rule that the Korean section headings are nouns or short questions, and no item carried it. *Scope* item 1 now includes it, and the build at 8754c0c makes the three headings that were sentences noun phrases, held by a case of `site/test/spec.test.ts` *the Korean copy*. | Round 1 finding 1 found three headings in 합니다체 sentences, and its cause was the frame's omission. | Issue #25 *Done when* |
| 2026-12-17 | Which reading the run takes of the header's button: it reads "더 알아보기" and "Learn more" as the hero's primary button does. | Both buttons open the specification, and the owner's ask was about the words a reader sees for that link; the header's former text, "명세 읽기", was the same words as the hero's. | `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/routing.md` *Why this way* |
| 2026-12-17 | Which prefix the pull request's title takes: `fix:`. | The landing's register was wrong for a method page, and the change corrects it without a new behaviour. | `~/.claude/skills/commit-pr-convention/SKILL.md` *커밋 메시지* |
