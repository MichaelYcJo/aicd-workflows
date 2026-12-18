# Routing: 1797550511-the-landings-sentences-read-as-translated

| Axis | Answer |
|---|---|
| Review | through the review chain |
| Destination | open the pull request |
| Planning | the session |
| Implementation | the session |
| Automation | yes |
| Branch | fix/27-the-landings-sentences-read-as-translated |

Answered 2026-12-18 by the orchestrator, before the first commit.

## Why this way

The owner read the deployed page after #25 and named two Korean sentences as awkward, the hero's text and the problem section's text, and asked whether the review had checked the copy at all. The orchestrator read every Korean line, proposed a rewrite of each line that kept an English structure, and the owner answered "고쳐봐". The rows take the answers #20's batch gave, under `skills/implement/orchestration.md` *Under agentic*.

- **The owner read the built page at a local address on 2026-12-18 and asked for more, then answered "진행해".** Shorter lines that do not spell every step out, with the owner's own wording for the hero's first sentence and the problem section's text; the hero's text one sentence to a paragraph; the one-commit section naming the final check, since the review chain checks each round and only the final check is bound to one commit; Your part naming the final decision rather than the merge; the products section headed 활용 사례; and the FAQ calling the method 방법론.
- **Planning, `the session`.** Issue #27 names the lines and the patterns, and the owner approved the Korean rewrites line by line in the conversation.
- **Implementation, `the session`.** One phase: the lines of one file, and one pattern in `site/copy.md`.
- **Review, through the review chain.** The proofer reads every changed sentence for the patterns `site/copy.md` pattern 11 lists, which is the reading #25's review did not do.
- **Automation, `yes`**, as *Under agentic* writes for every item.
- **Destination, open the pull request.** The owner said on 2026-12-17 that the orchestrator merges a finished pull request ("끝난건 너가 머지해"); the owner reads the English lines before the merge, since the conversation showed only the Korean ones.

Rules that bind every party of this run:

- `spec/` is not edited.
- No file the work writes names another product, company's product or site as a reference for the site's look.
