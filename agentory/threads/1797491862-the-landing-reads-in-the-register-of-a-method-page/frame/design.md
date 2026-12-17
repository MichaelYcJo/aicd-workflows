# Design: the landing reads in the register of a method page

## Grounding

The tree as read at `098b6fc`.

| Policy clause | What it fixes for this work |
|---|---|
| Issue #25, read with `gh issue view 25` on 2026-12-17 | The registers of both editions, that the section headings of the Korean page are nouns or short questions, that the labels inside the pictures stay short noun phrases, that the facts and the order of the sections stay, and that `site/copy.md` and the test that holds the Korean register follow (*Scope* items 1 to 5). |
| `agentory/threads/1797491862-the-landing-reads-in-the-register-of-a-method-page/routing.md` *Why this way* | The owner's further asks of 2026-12-17 on the draft: 스펙 for 명세, the primary button, the heads centred beside their text, the problem section's sentence in terms of context, and the developers' words for the other terms (*Scope* items 6 to 9). `spec/` is not edited. |
| `site/copy.md` *The Korean edition is written, not translated* | Where the rule of each register is written, and the test of `site/test/spec.test.ts` *the Korean copy* that holds it (*Scope* item 3). |

The repository keeps no policy root: `docs/` does not exist at `098b6fc`, and `agentory/config.json` names no `Policy root` (read). `## Rule changes` therefore holds none.

**How method pages write (read, 2026-12-17).** The Korean introduction of AI-DLC on the AWS blog writes 합니다체 in every sentence, with one heading as a question in 해요체, and headings that are nouns or short questions. The Korean editions of 12factor and semver write 한다체, and Conventional Commits writes 합니다체 with 해요체 only in its FAQ answers and calls itself 스펙. The English editions of these pages write plain declaratives and seldom address the reader.

**The Korean page at `098b6fc` writes 해요체 (read).** `site/src/i18n/ui.ts` *ko* ends its sentences in 해요체, and `site/test/spec.test.ts` *the Korean copy* holds that no line ends in 합니다체. The English page uses contractions in its text, such as "you’d", "doesn’t" and "it’s".

**The heads of four sections align to the bottom (read).** `site/src/styles/site.css` `.head` sets `align-items: end`, and `Problem.astro`, `How.astro`, `YourPart.astro` and `Products.astro` use the class, so a heading beside a longer text sits at the text's bottom edge.

**The primary button's text is held by a browser case (read).** `site/e2e/site.spec.ts` expects the hero's primary button to read the language's `readSpec` string.

## Scope

In:

1. **The Korean page writes 합니다체.** Every sentence of `ui.ts` *ko* ends in 합니다체; a question may end in -나요; a section's heading is a noun phrase or a short question; a label inside a picture is a noun phrase.
2. **The English page writes plain declaratives with no contraction**, and names the reader "the person" where a line states what the method leaves to the person.
3. **`site/copy.md` states both registers with why**, as a section for the English edition and the Korean edition's register bullet, and adds a pattern for the voice of a product page.
4. **The tests follow.** `site/test/spec.test.ts` *the Korean copy* holds that no Korean line ends in a 해요체 ending and that more than twenty end in 합니다체; a case *the English copy* refuses the contractions of not, are, have, will, would and am, and a pronoun's 's, in any English line; a possessive passes.
5. **The facts and the sections stay.** No line adds or drops a fact, and no section moves.
6. **스펙 for 명세** in the Korean page and in `README.ko.md`, and `site/copy.md` says why.
7. **The primary button reads "더 알아보기" and "Learn more"**, and the links inside the sections that named the specification read as a "자세히 보기" in Korean and drop "in the specification" in English. The header's button reads as the hero's. `site/e2e/site.spec.ts` and `site/copy.md`'s line on the button follow.
8. **The heads are centred beside their text**: `.head` sets `align-items: center`.
9. **The developers' word for a development term** in the Korean page: 컨텍스트, 리셋, 인박스, 체크, and 지적 for a review's finding; the problem section's text says the agent that wrote the code reviews it with the context it wrote it in. `site/copy.md` states the rule with these pairs.

Out: `spec/`, whose register stays; the hero's pull request mock's English labels, which name what a pull request page shows.

## User scenarios & acceptance *(mandatory)*

| Scenario | Given / When / Then | Verifiable how |
|---|---|---|
| Korean register | Given `/ko/`, when a reader reads any sentence, then it ends in 합니다체, or it is a question in -나요 or a label | `site/test/spec.test.ts` *the Korean copy* |
| English register | Given `/`, when a reader reads any line, then it holds none of the contractions the case lists | `site/test/spec.test.ts` *the English copy* |
| Button | Given either page, when it loads, then the hero's primary button reads "더 알아보기" or "Learn more" and opens the specification | `site/e2e/site.spec.ts` |
| Built site | Given the change, when the broad gate runs, then check, test, build, linkcheck and the browser cases pass | `pnpm --dir site run verify` |

## Data & interfaces

The work hands nothing between phases or programs.

## Rule changes

- nothing
  why: the repository keeps no policy root, so no rule document changes (Grounding)

## Removes

| Removes | Coordinate | Where it lands, or why it can go |
|---|---|---|
| The case that the Korean page writes 해요체 | `site/test/spec.test.ts` *the Korean copy* | The case that it writes 합니다체 replaces it (*Scope* item 4) |

Framed 2026-12-17 by the orchestrator, before the commit of the build.
