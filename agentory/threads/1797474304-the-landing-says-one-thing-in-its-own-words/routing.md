# Routing: 1797474304-the-landing-says-one-thing-in-its-own-words

| Axis | Answer |
|---|---|
| Review | through the review chain |
| Destination | open the pull request |
| Planning | framer |
| Implementation | crafter |
| Automation | yes |
| Branch | feat/20-the-landing-says-one-thing-in-its-own-words |

Answered 2026-12-17 by the orchestrator, before the first edit.

## Why this way

The owner answered question 1 with `agentic` on 2026-12-17, and the rows above are the orchestrator's choice under `skills/implement/orchestration.md` *Under agentic*. Question 3 was not put: the pull request goes to `main`, since the repository keeps no release branch and pull requests #12 to #18 merged into `main` (`gh pr list --state all`, read 2026-12-17). The site moves no specification version, because the site is no part of `spec/`.

- **Planning, `framer`.** Issue #20 fixes the message, the order of the sections and what leaves the landing, and leaves open how the site stops rendering the specification while keeping the guards that still apply, which visual carries each section, and where the copy document stands in `site/`. Those approaches differ in what a visitor sees and in which tests fail.
- **Implementation, `crafter`.** The work has parts that are each built and verified before the next: the copy document, the change from rendering the specification to the site's own copy with its guards and tests, the sections and their design, and the copy in two languages. The orchestrator judges that more than it can hold beside the run.
- **Review, through the review chain, with the default of three rounds.** The change removes and narrows existing tests of the rendering, which `skills/implement/orchestration.md` *Under agentic* keeps at the default of three and never sends straight to the pull request.
- **Automation, `yes`**, as *Under agentic* writes for every item.
- **Destination, open the pull request**, since neither the issue nor the owner asked for the branch back.

Whether the copy lands is work whose done is a person's eye. The frame takes the copy on its default, the draft in issue #20, written as one row of `frame/questions.md`, and the owner's look at the pull request decides it, not a round.

The same batch settled these, and issue #20 *Decided in the batch of 2026-12-17* states them:

- The landing writes its own copy from the specification and renders none of its sentences. The owner first answered that the rendering stays, then, on learning what it kept, replaced the answer: the specification is written to be read one way and stays stiff for a person whoever writes it.
- The primary button stays "Read the specification".
- This work is separate from issue #19, which renames the method to AICD. Whichever of the two merges second makes the names agree.

Rules that bind every party of this run:

- `spec/` is not edited by this work item. A party that finds `spec/` needs a change names it in its hand-back.
- No party writes to the owlery repository or the AgenticSeal repository.
- No file the work writes names another product, company's product or site as a reference for the site's look, as the owner ruled on 2026-11-28 for issue #3.
