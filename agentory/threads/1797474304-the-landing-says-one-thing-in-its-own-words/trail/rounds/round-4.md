# Review round 4: 1797474304-the-landing-says-one-thing-in-its-own-words

```iadd
target: ed353e7, fixes 3b5c588..ed353e7
```

This is a verifying round. It reviewed the build pass `ed353e7`, which writes the copy the owner approved, and read the commits before it in the range, which change only the work item's records: `de8c47a`, `fae0946`, `643f74f`, `a0fa630`, `beb450b`, `2c34e8f` and `c4dda3a`. Round 3 closed its one finding `deferred #21`. A deferred close takes no `confirms:`, `reopens:` or `regression:` line, so this round answers no earlier finding. Issue #21 holds the deferred finding, and this record does not write it up again. Each verdict below was reached at `ed353e7`. In the commands this record quotes, `<root>` is the repository's top level in the round's clone, and `<scratch>` is the round's scratch directory.

Facts carried from earlier rounds and not re-established: where the table of sections and the table of facts stand in `site/copy.md`; the seams the phase diffs touched, and the breaks phases 2 and 3 claim for them, which round 1 read; and the first page load of an end-to-end run that timed out in round 1's clone, which stays a row of round 1's `## Not judged`. It did not time out in this round's runs. The round held the build to the frame as the correction row at `c4dda3a` corrects it. It did not judge the copy's taste, which the owner judged in `owner-copy.md`.

## Findings

### 1. The site's README still says the hero's heading is copy in `ui.ts`, and leaves the hero's heading out of the places that take the method's name from the title

```iadd
severity: should
kind: promise not shown
location: `site/README.md:3`, `site/README.md:46`, `site/README.md:60`, `site/src/content/page.ts:1-3`, `site/src/content/page.ts:42-43`
evidence: executed `git grep -n -e 'the logo, the page' -e 'The logo, the page' -e 'each section.s heading' -e 'which the logo shows' -e 'every line of copy that names the method' -- site ':!site/pnpm-lock.yaml'` at `ed353e7`; executed `git show 3b5c588:site/README.md | diff - site/README.md`, which printed nothing; read `site/copy.md:21`, `site/copy.md:30`, `site/src/components/Hero.astro:21-28`, `site/src/i18n/ui.ts:13-14`, `agentory/threads/1797474304-the-landing-says-one-thing-in-its-own-words/frame/plan.md:89`
```

Why it matters: since `ed353e7` the hero's heading is not copy. `Hero.astro:21` takes the acronym and the name from `namePart`, and `Hero.astro:28` writes them as the `h1`. `ui.ts` holds no hero heading any more, and its own header says so (`ui.ts:13-14`). `site/copy.md:21` adds the hero's heading to the places that take the method's name from the title. The README, which the build pass left as it stood, still says the old thing in three sentences:

- `README.md:3` says the method's name from the title is what "the logo, the page's title and every line of copy that names the method take". The hero's heading is not in that list.
- `README.md:46`, the row of *Where to change what* for `src/i18n/ui.ts`, says that file holds "each section's heading and text". The hero is section 1 of `copy.md:30`, and its heading is not in `ui.ts`.
- `README.md:60` says "The logo, the page's title and each line of copy that names the method take its acronym and name from the title". This is the sentence that explains to a person reading a failed build what a broken title reaches.

`frame/design.md` *Scope* item 11 promises that the README's first paragraph, *Where to change what* and *When the specification changes* say what *Scope* items 4 to 7 leave. The correction row at `frame/plan.md:89` makes the hero's heading one of item 4's places: "The hero's heading is the method's acronym with its name under it, both from the specification's title (H3 holds)". The README was right at phase 3, and `ed353e7` made it wrong. A person who wants to change the hero's heading is sent by `README.md:46` to `ui.ts` and finds nothing there. A person renaming the method reads `README.md:3` and `README.md:60` and does not learn that the hero's `h1` changes with the title. Two comments of `page.ts` say the same: its header (`page.ts:1-3`) names only "every line of copy" as the user of the name, and `page.ts:42-43` says the acronym is what "the logo shows".

The search above lists the sentences that name the places of the method's name, in the words they were written in. It matches words, so it is a sample. `copy.md:21` is the sentence that already holds, and the snippet below reaches each other sentence the search printed.

```md
<!-- site/README.md:3, the clause on the method's name -->
the method's name, from each file's title, which the hero's heading, the logo, the page's title and every line of copy that names the method take;

<!-- site/README.md:46, the first cell's opening -->
| the words the site writes itself: the navigation, each section's heading and text, the hero's heading excepted, which is the method's name from the title, the hero's buttons, ...

<!-- site/README.md:60, its second sentence -->
The hero's heading, the logo, the page's title and each line of copy that names the method take its acronym and name from the title, so the error names the file and, for the initials, both spellings.
```

```ts
// site/src/content/page.ts:1-3
// What ties the landing to the specification, and nothing else of it: the
// method's name, which the hero's heading, the logo and every line of copy
// that names the method take from the specification's title (`namePart`,
// `spans`), and the heading of each section the landing links (`linkTo`).

// site/src/content/page.ts:42-43
// The method's name as the specification's title writes it: its acronym,
// which the logo and the hero's heading show, and its name, which the hero's
// heading shows under the acronym, the same words in both languages.
```

```iadd
verdict: fixed ff46f55
answer: Took the round's snippet. `site/README.md` now names the hero's heading among the places that take the method's name from the title, in its first paragraph and in its account of a broken title, and its row for `src/i18n/ui.ts` excepts the hero's heading as the method's name from the title. The `page.ts` comments are fixed the same way: the header names the hero's heading, the logo and every line of copy, with `namePart` and `spans`, and the comment over `namePart` says the logo and the hero's heading show the acronym and the hero's heading shows the name under it. The class was listed by `git grep -n -i -e logo -e "method's name" -e 'method’s name' -- site`, excluding the lockfile and `public`, and each sentence it printed that lists the name's places was read. That reading found one more, the README's row for `src/content/page.ts`, which said only how a line of copy takes the name; it now names the hero's heading, the logo and a line of copy. The remaining sentences either name the hero's heading already (`site/copy.md:21`, `site/src/i18n/ui.ts:13`) or name no place (`site/src/lib/spec.ts:2`, `site/copy.md:103`, `site/test/spec.test.ts:206`). The search matches words, so the list is a sample, and the sentences it did not reach are those that list the places without "logo" or "method's name". The evidence command, rerun at ff46f55, prints `site/README.md:3`, `:46` and `:60`, each naming the hero's heading now, and `site/copy.md:21`, which already did. The unit, check, build, link and end-to-end runs passed at ff46f55. The fix changes prose and comments alone, so no case was owed and none was added.
```

## Confirmations

What matched: whether the change does what the issue asks. Issue #20 leaves the copy to the owner's look at the pull request, and the owner answered `frame/questions.md` Q1 with the copy `owner-copy.md` holds. Each line that file gives stands word for word in `site/src/i18n/ui.ts`, in both languages. The method's acronym is filled from the title where the draft writes AICD, and the apostrophes are set as the page's other lines set them. A script compared each sentence of `owner-copy.md` with `ui.ts`, with the acronym's pieces joined. It found every sentence except the two notes that the link splits, and those were read as `note.before`, `note.link` and `note.after` (`ui.ts:345-349`, `ui.ts:560-564`). The pull request mock keeps its lines, as `owner-copy.md` *Hero* says. The sections keep their order, since `Home.astro` is not in the diff. This was executed and read.

What matched: whether what worked before still works. The `h1` now writes the acronym and a block `span` with no space between them, so its `textContent` reads "IADDIndependent AI-Driven Development". A probe read Chrome's accessibility tree on `/` and `/ko/`, and the heading's name there is "IADD Independent AI-Driven Development", with the space (`## Probes`). The page's title is the acronym, a colon and the name. `test/copied.ts:41-56` cuts sentences from paragraphs and table cells only, so the title's heading is no sentence the copied-sentence guard looks for. The Products note is now a plain string and no longer names the method. Its case compares it with `ui.ts`. Every Korean string outside the hero's mock ends in 해요체: `grep -n "니다\|니까\|습니"` over `ui.ts` printed only the mock's alt text and its merge line (`ui.ts:462`, `ui.ts:485`). No other file under `site/src` writes Korean copy. This was executed and read.

What matched: whether the tests protect the change. The build pass changes two wirings: `Hero.astro` now takes the `h1` from `namePart`, and `Products.astro` renders `note` as a string and no longer through `Phrase`. Each was broken in the clone, and the end-to-end module failed on the case that names it, in both languages (`## Probes`). The new case on 해요체 failed when one Korean line of Your part was put back into 합니다체. The build pass recorded no `seen red` claim for it, so this round showed it red. This was executed.

`site/copy.md:94` says the case on 해요체 holds "that no line ends in a 합니다체 ending". The case's pattern is `/니다(?=[.\s”]|$)/` (`site/test/spec.test.ts:318`), which misses a 합니다체 question such as "설치합니까?". No *Scope* item or acceptance row states the 해요체 fact, so by `skills/code-review/SKILL.md` *The record* this gap is named here and not as a finding.

The comments that call the one-commit section "the certified section" (`Commit.astro:2`, `OneCommit.tsx:1`, `page.ts:24`) use the section's name from `frame/design.md` *Scope* item 2. They describe nothing the page shows, so they are no finding.

## Nits

| What differs | Location |
|---|---|

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether the lines the builder wrote that `owner-copy.md` does not give read as a person would write them, in both languages. These are the page's title and description, the footer's line, the timeline's states, chips and verdicts, the products' heading and note, the FAQ's heading, and the Korean panels of the problem. `gaps.md` *Not verified* lists each of them. | `site/src/i18n/ui.ts` | the owner, at the pull request (`frame/questions.md` Q1) |
| Whether the mock's lines that issue #21 does not name still serve the page. `ed353e7` changed the page's word for the result from "certificate" to "check", and the mock alone still says "certified at" and "certifies", and "인증" (`ui.ts:247`, `ui.ts:267`, `ui.ts:462`, `ui.ts:482`). `copy.md:11` now says the hero "makes no promise", and the mock's merge line reads "Nothing to reread." and "다시 읽지 않아도 됩니다." (`ui.ts:270`, `ui.ts:485`). `owner-copy.md` *Hero* keeps every line of the mock for issue #21. The body of #21 names only the sessions row and the alt text, and it describes the hero's text as one agent that "certifies", which `ed353e7` changed. Whether #21 should carry these lines is the orchestrator's question, since it wrote #21. | `site/src/i18n/ui.ts:247-270`, `site/src/i18n/ui.ts:462-485`, issue #21 | the orchestrator; the owner, by issue #21 |
| The broad gate. The round ran its breaks and one probe, and no suite whole. The suite is `unverified` at `ed353e7`. | `agentory/config.json` `Broad gate` | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
| `pnpm --dir site install --frozen-lockfile --offline`, then `pnpm --dir site run build`, in the round's clone | both exit 0; the clone's own dependencies, since the worktree's `node_modules/.bin` names the worktree's path |
| `PROBE_OUT=<scratch>/probe-h1.txt pnpm exec playwright test e2e/test_tmp_round4.spec.ts`, from `<root>/site`, a probe that reads the `h1`'s name from Chrome's accessibility tree through the DevTools protocol | exit 0; on `/` and `/ko/` Chrome names the heading "IADD Independent AI-Driven Development"; `innerText` reads "IADD", a line break and the name; `textContent` reads "IADDIndependent AI-Driven Development" |
| Break A: `Hero.astro:28` edited to write `{name}` before the `span` and `{acronym}` inside it, then `pnpm run build` and `pnpm exec playwright test e2e/site.spec.ts`, from `<root>/site`; restored after the run | exit 1; 2 failed, 50 passed; the failing case was "the hero on / names the method in its h1, …", on `/` and on `/ko/`, at `toHaveText`: expected "IADDIndependent AI-Driven Development", received "Independent AI-Driven DevelopmentIADD" |
| Break B: `Products.astro:44` edited to render `{t.heading}` in place of `{t.note}`, then `pnpm run build` and `pnpm exec playwright test e2e/site.spec.ts`, from `<root>/site`; restored after the run | exit 1; 2 failed, 50 passed; the failing case was "the products, the FAQ and the footer on / hold the copy, …", on `/` and on `/ko/`, at `#products .prod-note`: expected "Each product decides the details for itself." and "자세한 방식은 제품마다 스스로 정해요.", received the section's heading |
| Break C: the Korean Your part text at `ui.ts:617` edited to end "내보냅니다." in place of "내보내요.", then `pnpm exec vitest run test/spec.test.ts`, from `<root>/site`; restored after the run | exit 1; 1 failed, 59 passed; the failing case was "the Korean copy > writes in 해요체, with no 합니다체 ending outside the hero's mock" |
