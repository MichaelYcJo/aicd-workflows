# Routing: 1797491862-the-landing-reads-in-the-register-of-a-method-page

| Axis | Answer |
|---|---|
| Review | through the review chain |
| Destination | open the pull request |
| Planning | the session |
| Implementation | the session |
| Automation | yes |
| Branch | fix/25-the-landing-reads-in-the-register-of-a-method-page |

Answered 2026-12-17 by the orchestrator, before the first commit.

## Why this way

The owner asked on 2026-12-17 for the landing's register to change after reading the AI-DLC introduction in Korean ("뭔가 너무 해요체가많은데 ai스러워서 한 질문이었어"), and answered "진행해" to the direction the orchestrator gave: 합니다체 in Korean, plain declaratives without contractions in English, and the rule written in `site/copy.md`. The owner had answered #20's batch with `agentic`, and the rows above take the same answers, under `skills/implement/orchestration.md` *Under agentic*.

- **Planning, `the session`.** Issue #25 fixes the change: it names the place, `site/src/i18n/ui.ts` and `site/copy.md`, and what stands there after, a register for each language and the facts and sections as they are.
- **Implementation, `the session`.** The frame holds one phase, a rewrite of the lines of one file with its rule and its tests.
- **The owner read the copy before the commit.** The orchestrator drafted the lines in the working tree and served the built site at a local address, and the owner read it and asked for more changes in the same conversation: 스펙 for 명세, "더 알아보기" for the primary button, the section heads centred beside their text, a plainer sentence in the problem section in terms of context, and 컨텍스트 for 맥락 with the other dictionary words. Each is a line of the issue's *Done when* or of `frame/design.md` *Scope*, and the owner answered "진행해" after the last.
- **Review, through the review chain, with one review**, since the change edits text a person reads and a test that holds a rule.
- **Automation, `yes`**, as *Under agentic* writes for every item.
- **Destination, open the pull request.** The owner said on 2026-12-17 that the orchestrator merges a finished pull request ("끝난건 너가 머지해").

Rules that bind every party of this run:

- `spec/` is not edited.
- No file the work writes names another product, company's product or site as a reference for the site's look. The sites named as references for the register are method pages, named for how they write, as `site/copy.md` names its examples.
