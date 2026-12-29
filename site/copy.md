# How the landing is written

Read this file before you change a line of the landing's copy, in either language. The copy stands in `src/i18n/ui.ts`, one object per language. This file states the one thing the landing says, which sections say it and in what order, what stays in the specification, and the patterns the copy does not use.

## The message

The landing says one thing:

> The agent that writes a change never signs off on it: a separate agent checks it against the issue before the pull request reaches the person.

The hero says it under the method's name, in short, and opens from the reader's situation, that AI writes more code than a person can review line by line. Its second sentence says only that another agent reviews each agent's work. That the separate agent checks the work against the issue is said where How it works names the final check, and that the person gets the pull request after it is shown by the hero's mock and said in How it works. It makes no promise and does not define the method. Every section serves this sentence. A section, a line or a picture that does not serve it leaves the landing, and the specification keeps what it said.

## The copy is written from the specification, and never copied from it

The specification is the source of what the landing says. It is written so that an agent reads each of its sentences one way, and that makes it stiff for a person, whoever writes it. So the landing's copy is written from the specification in plain words for a person on a first visit. The copy neither copies nor renders a sentence of `spec/aicd.md` or `spec/aicd.ko.md`. Where a reader wants the exact rule, the landing links the section of the specification that states it.

`test/no-copied-sentence.test.ts` fails where a text file under `site/` holds a sentence of either specification file, this file included. So this file quotes no sentence of the specification either.

The build may read two things from the specification, and no other:

- **The method's name, from the specification's title.** Every place the landing names the method takes the name from there: the hero's heading, the logo, the page's title, and each line of copy that names it, in either language. No string of `ui.ts` writes the name or its acronym, so a renamed method needs no edit of the copy.
- **The headings the landing links**, so that each link lands on the anchor GitHub draws for its heading.

## The sections, in order

The landing holds these sections in this order, and each says one thing. The navigation above them holds the logo, the language switch, the repository link and the specification button.

| # | Section | What it says | Its picture | Written from | The specification link it carries |
|---|---|---|---|---|---|
| 1 | The hero | Its heading is the method's acronym with the method's name under it, both from the specification's title. Its text says the message, opening from the reader's situation, one sentence to a paragraph. Its primary button reads "Learn more" in English and "더 알아보기" in Korean, and opens the specification. A line under the buttons names the products that run the method. | The pull request mock | §1 | The whole specification file of the page's language, from the primary button, with no anchor |
| 2 | The problem | An agent asked to review its own code reads it with the context it wrote it in, so it holds to what it first decided and passes over the mistakes in it. | The side-by-side of one session against separate sessions | §2 and §3 | §3, *How AICD differs* |
| 3 | How it works | Three steps: the person asks for the work, and is asked up front, at once, what only the person can decide; different agents plan, build and review, each from the notes before it; an agent that took no part makes the final check. | None | §1 *The parts, in order*, §4 and §5 | §4, *The principles*, and §5, *The invariants of every workflow* |
| 4 | The records and the documents | The method separates the place AI reads from the place people read: the agents write what they pass on in `agentory/`, people read `docs/`, and after a release the settle moves the decisions worth keeping to `docs/` and deletes the rest. A note says the folder names are those of `agentic`, because the specification leaves the names and places of the records to each product. It never says that AI does not read the documents, or that people may not read the records. | The two folders side by side, with the settle between them | §4, principle 11, and the rows of §7 on the thread's records and the settle | The heading the row on the settle stands under |
| 5 | What a cleared inspection means at one commit | The final check reads the code as it stands when the work is done, and a change after it turns the check red again, so a passing check is about the code the reader is about to merge. A note says what the result does not promise. | The commit timeline | §5, its invariant on one commit and its sub-section on what a cleared inspection promises, and the names table of §7 | *What a cleared inspection promises*, from the note; and the heading the names row stands under, for the definitions of the states the timeline shows |
| 6 | Your part | The same AI gives different people different results, so the person keeps learning: to say clearly what they want, and to judge whether the result is right. The final decision and the release stay with the person. | None | §2 *What AICD asks of the person*, principle 1 and invariant 7 | *What AICD asks of the person* |
| 7 | The products | Which products run the method, each in one line of what it is and what it does for the reader, and that each product decides its own details. | None | §8 | None |
| 8 | A short FAQ | The few questions a first visit asks, each answered in two or three sentences. | None | The sections each answer restates | None |
| 9 | The footer | The repository, the specification in each language, and each product's repository. | None | None | The whole specification file of each language |

The build finds the heading over each names row the landing links through the row's first cell, and not by its title, in both languages. In the Korean file at commit `b3088b9`, that heading's title belonged to two headings, so a lookup by title could not find it once.

## What stays in the specification

The landing shows none of these. Where the table above gives a link, the landing links the section that holds them.

- The invariants (§5) and the principles (§4), linked from How it works.
- The comparison table and the paragraph before it (§3), linked from the problem.
- The definitions of an inspection's states, linked from the section on one commit.
- The reasons under §2 *Why*, the parties (§6), and the names and the rules they follow (§7).
- What each product's harness, workflow and records are (§8). The products section describes each product in its own words.
- A count of any list of the specification. The landing states no number of invariants, principles or products.

## Each fact is said once

A fact the landing states stands in the text of one section, the section this table gives it, and no other section's text states it again. A name may stand in more than one place, as a product's name stands in the hero's line and in the products section, but a fact about it is stated in one. A picture shows its own section's fact and states no other, with one exception: the hero's pull request mock pictures the whole run the hero's text names, as a reader sees it on a pull request, from the work the reader asked for to the check that passed and the merge left to the reader. The sections below say each step of it in words, and the mock states no fact that no section states.

| Fact | Section |
|---|---|
| An agent that reviews its own work misses its own mistakes | The problem |
| What only the person can answer is asked once, together, before any code is written, and a later call is written down with its reason for the person to overturn | How it works, step 1 |
| Separate agents plan, build and review, each from the notes the step before it left, and none approves its own work | How it works, step 2 |
| An AI that built none of the change checks it at one commit, and its result shows as a check on the pull request | How it works, step 3 |
| AI reads and people read in separate places, and the settle moves the decisions worth keeping from one to the other | The records and the documents |
| The result names one commit, and anything pushed after it turns the check red again | What a cleared inspection means at one commit |
| What a cleared inspection does not promise | What a cleared inspection means at one commit, in its note |
| The person makes the final call on whether to accept the result, and a release always waits for the person | Your part |
| The person keeps learning, because the same AI gives different people different results | Your part |
| Which products run the method, and what each does | The products |
| Whether the agents need different models | The FAQ |

A fact said in several places is one the reader meets again and again until it reads as filler. The copy at commit `b3088b9` said that the release merge is the person's in six sections.

## A coined word appears once, where the reader needs it

A word the method coined, or a word the specification uses in a sense of its own, appears only where a reader needs it to follow a section. It appears there once, and the same sentence says what the thing it names does. Everywhere else the copy uses the plain words: "an agent that reviews the change", not the name of that agent's role. The settle is named in the section on the records and the documents, whose text says what it does, and the picture beside that text labels its arrow with the same word.

The page's word for the result of the last agent's work is a check that passes, or goes red again, or does not pass, in Korean 확인, 통과, 다시 실패 and 체크, in every section and in the hero's mock. The page writes no other word for it, such as a certificate.

## Patterns the copy does not use

Each pattern reads as machine-written. The examples of patterns 1 to 7 are quoted from `src/i18n/ui.ts` as it stood at commit `b3088b9`, and those of patterns 8 and 9 as it stood at commit `beb450b`.

1. **A clipped slogan of three beats.** "Issue in. PR out. No session checks its own step." Write one whole sentence that says what happens.
2. **The "not X, it's Y" turn.** "The fix isn’t a smarter model. It’s a second session that never saw the first one’s reasoning." Others at the same commit: "A method, not a tool.", "An AI has the last word. Just not the one that wrote the code.", "Nothing stops. One kind of action waits.", and "No “it passed last week”." Say what the thing is. Name what it is not only where the reader already believes that.
3. **An inverted pair.** "AI takes what it does better. You get better at handing it over." Say the point once, in the order a reader thinks it.
4. **A row of numbers styled as metrics that measure nothing.** The hero's stat row: "0 self-approvals", "1 batch of questions", "1 commit per inspection", and the count of invariants beside them. A number stands on the page only where it measures something the reader can check.
5. **A coined word with no explanation.** The hero's card named framer, crafter, proofer and inspector, and said nothing of what each does. Elsewhere the copy wrote "The thread’s records", "the closing records only", "commits + claims", "the tree @" a hash, "checks each agent’s hand-back" and "its own harness" with no explanation. The section above gives the rule.
6. **An edge case a first visit does not need.** "pushing to a branch you merge", and "an integration branch you named up front". The specification states each such case, and the landing leaves it there.
7. **The specification's way of describing a product.** "Each picks its own harness, workflow and records, and writes them down in its own documents." The products' harness cells in the table of §8 of the specification, which the landing rendered under each product, read the same way. Describe a product as its user would: what it is, and what it does for them.
8. **A promise headline of the form "do X, and get back Y".** The hero's heading: "Hand over an issue. Get back a pull request you don’t have to reread.", and "이슈를 맡기면, 다시 읽지 않아도 되는 PR이 돌아옵니다." A heading names the thing, as the hero's heading names the method, and the text says what happens.
9. **A text that opens by defining the method.** The hero's text opened "IADD (Independent AI-Driven Development) is a way of running AI coding agents.", and "IADD(Independent AI-Driven Development)는 AI 코딩 에이전트를 운영하는 방법입니다." Open from the reader's situation, and let the method come in where it changes that situation.
10. **The voice of a product page.** The Korean page at commit `f6ca9ee` wrote 해요체 in every line ("어려워요", "통과시키지 않아요", "잘 맡기는 것도 실력이에요"), and the English page addressed the reader with contractions in most lines ("Write it the way you’d write it for a colleague."). Write in the register of a method page, as the two sections on each edition state.
11. **A sentence that keeps the structure of an English one.** The Korean page at commit `9bec865` ended every line in 합니다체 and still read as translated: an inanimate subject doing a person's act ("사람의 리뷰가 따라가기는", "PR이 사람에게 갑니다", "가진 것은 코드와 기록뿐입니다"), a passive ("그 결과는 PR의 체크로 표시됩니다"), a connector or noun carried from English ("따라서", "곧" for "which is", "~에 대한 것입니다" for "refers to", "사람이 건넨 것만큼만 좋아집니다" for "only as good as"), and a clause whose subject changes halfway ("사람만 정할 수 있는 것은 … 묻고, 작은 결정은 에이전트가 …"). The English page had a fronted object ("So a bug it missed while writing, it misses again in review.") and a step written in passives ("Questions only the person can answer are asked up front"). The cases hold endings and headings, and cannot tell whether a sentence reads as its language's writer would put it. Whoever writes or reviews the copy reads every changed sentence aloud for these, and gives an act a person or an agent as its subject, in the active voice.

## A sentence holds one point, and a text breaks where the point changes

A sentence that strings several acts together ("묻고, 내리고, 기록해 둡니다") is split, one act to a sentence. A section's text is a list of paragraphs in `ui.ts`, one string each, and each paragraph holds one point in one or two sentences. In the Korean page each sentence of a paragraph starts its own line, written as `\n` in the string, and `site.css` draws the break. The English page breaks between paragraphs only.

## The English edition's register

The English page writes plain declaratives, as method pages do. It addresses the reader as "you" only where a sentence is about what the reader does, and names the reader "the person" where it states what the method gives the person to do. It uses no contraction in its text. `test/spec.test.ts` *the English copy* refuses the contractions of not, are, have, will, would and am, and a pronoun's 's (it, that, there, what, here, where, how, who, he, she, let), and lets a possessive pass; a contraction outside that list is the reader's to catch.

## The Korean edition is written, not translated

The Korean page is written for Korean readers, from the specification and this file. It is not a translation of the English page. The two pages say the same message, in the same sections, with the same facts in each, and each language writes its own sentences.

- Take the meaning of an English line and leave its structure. A Korean line is written as a Korean writer would put the point.
- Address the reader without a pronoun, or as 사람, or as 사용자 where the sentence is about using the AI, and never as 당신. `test/spec.test.ts` *the Korean copy* holds that. The hero's mock labels the reader's own row 나, as the reader's own pull request would show it.
- Write in 합니다체 throughout, as method pages in Korean write: the Korean introduction of AI-DLC writes 합니다체, 12factor and semver write 한다체, and Conventional Commits writes 합니다체 with 해요체 only in its FAQ (read 2026-12-17). 해요체 is the voice of a product page, and on a method page it reads as AI-written. A question may end in -나요. A section's heading is a noun phrase or a short question, as the Korean introduction of AI-DLC heads its sections, and the cases hold that none ends in a full stop or a sentence ending. A line inside a picture may be a noun phrase, as a pull request page writes its rows. `test/spec.test.ts` *the Korean copy* holds that no line ends in a 해요체 ending, the hero's pull request mock included.
- Use the word Korean developers use for a development term, not its dictionary translation: 스펙 and not 명세, 컨텍스트 and not 맥락, 리셋 and not 초기화, 인박스 and not 받은편지함, 체크 for a pull request's checks. A dictionary word such as 명세 or 맥락 reads as translated. Conventional Commits' Korean edition calls itself 스펙.
- Write such a word in Hangul inside a sentence. Keep a word in Latin letters only where it is a name the reader sees or types, such as a product's name. Say any term a developer would not know where it first appears.
- The Korean copy at commit `b3088b9` held lines that read as translated: "이 모든 것을 받치는 규칙 하나" in the hero, "검수가 묶이는 커밋" in the stat row, and "AI에게는 더 잘하는 일을, 사람은 더 잘 맡기는 법을." as the heading of Your part. It also left terms such as "thread의 기록" unexplained.
- A particle after the method's name, such as 는, 가 or 를, is written for the name of the day, because the name comes from the specification's title. Whoever changes the method's name in the title rereads each Korean line that holds the name, and changes a particle where the new name ends in another sound.

## How a change to the specification reaches the landing

A change to the specification reaches the landing in one of two ways.

**A change to what the build reads fails the build.** The build reads the method's name from the title, finds each heading the landing links by its text, and finds the heading over each names row it links by the row's first cell. The build fails, with a message that names the specification file and what it missed, where one of these holds:

- a heading the landing links is renamed, or a second heading takes its title;
- the first cell of a names row the landing links changes, or a second row reads the same;
- the title is no longer the acronym, a colon and the name, with the name's initials spelling the acronym.

`src/content/page.ts` then changes to match, and the copy does not. Cloudflare Pages keeps serving the last deployment until a build passes. A title that renames the method, with its acronym and its name agreeing, renames it everywhere on the landing with no edit of the copy.

**A change of meaning fails nothing.** A sentence the specification rewrites, such as one on who merges, changes no line of the landing, and no build or test notices. Whoever changes the specification rereads, in the same pull request, each section of the landing written from the changed part, by the *Written from* column of the table of sections. They reread it against this file, and rewrite its lines in both languages. A product the specification adds reaches the landing only when that person adds it to `src/content/products.ts` and writes its line in `ui.ts`.
