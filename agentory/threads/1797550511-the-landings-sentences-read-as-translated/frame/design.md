# Design: the landing's sentences read as written in their language

## Grounding

The tree as read at `9bec865`.

| Policy clause | What it fixes for this work |
|---|---|
| Issue #27, read with `gh issue view 27` on 2026-12-18 | The patterns a rewritten sentence drops, the English lines of the same kind, the pattern in `site/copy.md`, and that the facts, the sections and #25's registers stay (*Scope* items 1 to 4). |
| `agentory/threads/1797550511-the-landings-sentences-read-as-translated/routing.md` *Why this way* | The Korean rewrites the owner approved line by line (*Scope* item 1). `spec/` is not edited. |
| `agentory/threads/1797550511-the-landings-sentences-read-as-translated/routing.md` *Why this way*, the owner's asks on the built page | *Scope* items 5 to 9. |
| `spec/aicd.md` *The names*, the row of the three states of a thread's inspection | The final check is bound to the commit it names, and a later commit changes its state; the review rounds before it are not (*Scope* item 6). |
| `site/copy.md` *Patterns the copy does not use* and *The Korean edition is written, not translated* | Where the new pattern stands, beside the ten that read as machine-written (*Scope* item 3). |

The repository keeps no policy root: `docs/` does not exist at `9bec865`, and `agentory/config.json` names no `Policy root` (read). `## Rule changes` therefore holds none.

**The Korean lines at `9bec865` that keep an English structure (read).** In `site/src/i18n/ui.ts` *ko*: the page's description and the hero's text; the problem section's text and both footnotes of its picture; the first and third steps of How it works; the one-commit section's text, its note and the first verdict's line; Your part's text; the products' note; both FAQ answers; and the footer's line.

**The English lines of the same kind (read).** In `ui.ts` *en*: the problem section's text and the second footnote of its picture; the first and third steps of How it works; the one-commit section's text and its note; and Owlery's line.

## Scope

In:

1. **Each Korean line the Grounding lists is rewritten** as the owner approved it: a person or an agent is the subject of an act, the voice is active, and no connector or noun carried from English stays.
2. **Each English line the Grounding lists is rewritten** in the active voice and plain word order.
3. **`site/copy.md` adds pattern 11**, a sentence that keeps the structure of an English one, with this issue's lines as examples, and says the cases cannot judge it, so the writer and the reviewer read each changed sentence for it.
4. **The facts, the sections and #25's registers stay.** No line adds or drops a fact; the Korean page stays in 합니다체 and the English page has no contraction.

5. **The hero's text stands one sentence to a paragraph.** `Hero.text` in `ui.ts` becomes a list of phrases, `Hero.astro` draws each as a paragraph inside `.lede`, `site.css` spaces them, and `site/copy.md`'s row for the hero says so.
6. **The one-commit section says the final check is bound to one commit**, so a reader does not take every review as bound to a commit.
7. **Your part names the final call on whether to accept the result** as the person's, where it named reading and merging the result; the final verdict stays the inspector's, as `spec/aicd.md` §1 gives it.
8. **The products section is headed 활용 사례 and "Where it is used".**
9. **The FAQ calls the method 방법론 and "a methodology"**, where it said 규칙 and "a set of rules".

Out: `spec/`; the hero's pull request mock, whose labels are noun phrases.

## User scenarios & acceptance *(mandatory)*

| Scenario | Given / When / Then | Verifiable how |
|---|---|---|
| Korean lines | Given `/ko/`, when a reader reads the lines the Grounding lists, then none holds a pattern of `site/copy.md` pattern 11 | read by the proofer and by the owner before the merge |
| Registers | Given either page, when the unit cases run, then the Korean register and the English contractions cases pass | `site/test/spec.test.ts` |
| Built site | Given the change, when the broad gate runs, then check, test, build, linkcheck and the browser cases pass | `pnpm --dir site run verify` |

## Data & interfaces

The work hands nothing between phases or programs.

## Rule changes

- nothing
  why: the repository keeps no policy root, so no rule document changes (Grounding)

## Removes

| Removes | Coordinate | Where it lands, or why it can go |
|---|---|---|
| nothing | | |

Framed 2026-12-18 by the orchestrator, before the commit of the build.
