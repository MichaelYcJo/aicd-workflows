# Review round 1: 1797483658-the-method-is-named-aicd

```iadd
target: 3e4c226 against feat/20-the-landing-says-one-thing-in-its-own-words
```

This round reviewed the range `399a0d7..3e4c226`, which is the branch against #20's branch at `399a0d7`. The merge `3ec0e33` counted only for its resolution, which was clean. It read issue #19 through `gh issue view 19 -R MichaelYcJo/iadd-workflows --json title,body,comments`. This is the first round, so no fact was carried from an earlier record. Every verdict below was reached at `3e4c226` in a `git clone --no-local` of the repository, with the site's dependencies installed by `pnpm --dir site install --frozen-lockfile --offline` (exit 0). No `agentory/parity.json` is declared.

The search the specification records was run by the framer (`frame/design.md` *Grounding*, the search for the new name), and the build copied it into §7. This round opened the registries that the search names. Two of the search's statements do not hold up against what those registries return now, and the findings below locate each one where a reader acts on it.

## Findings

### 1. §7 says an npm package `aicd` exists, but the npm registry holds no package under that name

```iadd
severity: should
kind: unforeseen defect
location: `spec/aicd.md:181`, `spec/aicd.ko.md:181`
evidence: executed `npm view aicd` (E404, "Unpublished on 2025-06-27T06:24:58.841Z"); `curl -s <npm registry>/aicd`, `<npm registry>` being the npm registry's address, which returned only `time.created` 2025-06-26, version `0.2.2` and `time.unpublished` 2025-06-27; `git grep -n -F 'npm' -- spec/ README.md README.ko.md`, which printed `spec/aicd.md:153`, `spec/aicd.md:181`, `spec/aicd.ko.md:153` and `spec/aicd.ko.md:181`
```

Why it matters: §7's sentence on the search of 2026-12-17 lists "an npm package `aicd` with no description" among the uses of the acronym in the field (`spec/aicd.md:181`), and the Korean file says the same as "설명이 없는 npm 패키지 `aicd`" (`spec/aicd.ko.md:181`). The framer's account claimed that npm holds a package `aicd` with no description, created 2025-06-26 (`frame/design.md` *Grounding*). The registry does not support that. Its document for `aicd` holds no version and no description. It records one version, `0.2.2`, published on 2025-06-26 and unpublished on 2025-06-27, and `npm view aicd` answers E404 with "Unpublished". So no npm package used the acronym on 2026-12-17. The specification is the method's source document. A reader who weighs the name, as the owner does under `frame/questions.md` Q1, takes from this sentence one more use of the acronym in the field than the search found.

The search on the fact's words printed four lines. Lines 153 in both files are the search for IADD and do not name `aicd`. The snippet covers line 181 of both files. A search on the words is a sample (contract rules 12 and 19), and no other statement of the npm result stands in `spec/` or the READMEs. `frame/design.md` *Grounding* states the same and is listed under `## Nits`.

```markdown
<!-- spec/aicd.md:181, from "The acronym AICD was in use in the field:" to the end of the paragraph -->
The acronym AICD was in use in the field: a methodology published on GitHub on 2026-09-20 as "AICD: Artificial Intelligence Centered Development", a PyPI project `aicd` described as a CLI AI agent for code and documentation, and an arXiv benchmark, AICD Bench, for detecting AI-generated code. The npm name `aicd` held no package: its one version, published on 2025-06-26, was unpublished the next day.

<!-- spec/aicd.ko.md:181, from "약어 AICD는 이 분야에서 이미 쓰이고 있었습니다." to the end of the paragraph -->
약어 AICD는 이 분야에서 이미 쓰이고 있었습니다. 2026-09-20에 GitHub에 올라온 방법론 "AICD: Artificial Intelligence Centered Development", 코드와 문서를 다루는 CLI AI 에이전트라고 소개한 PyPI 프로젝트 `aicd`, 그리고 AI가 만든 코드를 가려내는 arXiv 벤치마크 AICD Bench가 있었습니다. npm의 `aicd`라는 이름에는 패키지가 없었습니다. 2025-06-26에 올라온 버전 하나가 다음 날 내려갔습니다.
```

```iadd
verdict: fixed e1aa6e1
answer: Applied the round's paste-ready fix after reading it against frame/design.md Scope item 5 and the registry: `npm view aicd` exited 1 and the registry's document for `aicd` holds only `time`, created 2025-06-26 with version 0.2.2 and unpublished on 2025-06-27, so both files now drop the npm package from the uses and say that the npm name `aicd` held no package, its one version published on 2025-06-26 and unpublished the next day; e1aa6e1 writes the same sentence beside the trademark policy of finding 2, so the paragraph at spec/aicd.md:181 and spec/aicd.ko.md:181 holds both. The evidence command `git grep -n -F 'npm' -- spec/ README.md README.ko.md`, run again at e1aa6e1, prints spec/aicd.md:153, spec/aicd.md:181, spec/aicd.ko.md:153 and spec/aicd.ko.md:181: lines 153 are the search for IADD, which names no `aicd`, and lines 181 are the corrected sentence. frame/design.md Grounding still states the npm package; that line is the frame's and the round's Nit, not this pass's to write. Phase 2's Verified by commands at e1aa6e1: `pnpm --dir site run check`, `test`, `build`, `linkcheck` and `test:e2e` in Google Chrome each exited 0, the keep search against frame/keep-2.txt, the path search and the README link search each exited 0, and the searches for the line, for section 1's two links and for 2026-12-17 each printed their lines; agentory/config.json declares no Fast checks key, so no run over the tree was made for it.
```

### 2. Q1 asks the owner whether AICD stands, but it leaves out that the AICD methodology claims the name in a trademark policy

```iadd
severity: should
kind: acted-on record
location: `agentory/threads/1797483658-the-method-is-named-aicd/frame/questions.md:14`
evidence: executed `gh api repos/rachidsahane/AICD-METHODOLOGY --jq '.created_at, .description, .stargazers_count'` (2026-09-20, "A software development methodology for teams whose code is written by AI agents.", 3); `gh search code "Artificial Intelligence Centered Development" --limit 5 --json repository,path`, which listed `TRADEMARK.md` of that repository; `gh api repos/rachidsahane/AICD-METHODOLOGY/contents/TRADEMARK.md --jq .content`, decoded and read to its *Not permitted* list
```

Why it matters: Q1 is the question whose answer settles whether the name stays. The owner answers it, and its default is that AICD stands while §7 records the uses with no verdict on them. The row describes the GitHub use as a methodology published on 2026-09-20 and asks "whether a draft methodology and a small tool have won the abbreviation". That repository also holds a `TRADEMARK.md`. It says that "The name AICD, and its long form Artificial Intelligence Centered Development, identify this methodology". Its *Not permitted* list includes "Calling a modified or derived methodology AICD" and "Using the name, or a name confusingly close to it, as the name of a product, company, service, account or domain in a way that implies your offering is the official methodology". That repository is a development methodology for code that AI agents write, which is the same field as this method's. The row leaves this out, so an owner who answers Q1 from the row answers it without the one fact that most bears on whether the name stays. Under the row's default, the merge then goes ahead on that answer. The issue's test asks whether a meaning has won the abbreviation, and the policy does not settle that test. Whether the policy matters to the choice is the owner's judgment, and the row has to put the policy in front of the owner.

```markdown
<!-- frame/questions.md:14, the Question cell of Q1: insert after "(`frame/design.md` *Grounding*, the search for the new name)." -->
The methodology's repository also holds a `TRADEMARK.md`, read on 2026-12-17 with `gh api repos/rachidsahane/AICD-METHODOLOGY/contents/TRADEMARK.md`. It states that the name AICD and its long form identify that methodology. Among what it does not permit, it lists calling a modified or derived methodology AICD, and using the name, or a name confusingly close to it, as the name of a product, company, service, account or domain in a way that implies the offering is the official methodology.
```

```iadd
verdict: fixed b8337c8
answer: The orchestrator answered Q1 at b8337c8 with the owner's answer, AICD stands and section 7 says why those uses did not win it, its Status cell holding the owner's reason and the facts read, so the owner answered with the trademark policy in front of them. Section 7 now states that answer in both languages, in e1aa6e1: the uses the search found, the methodology repository's trademark policy among them, which claims the name AICD and its long form and does not permit calling a modified or derived methodology AICD or using the name, or a name confusingly close to it, in a way that implies the official methodology; and the owner's reason that the methodology had not won the abbreviation, its repository on 2026-12-17 being a personal one with 3 stars and no fork whose commits ran from 2026-09-20 to 2026-09-21 and stopped, with no judgment beyond that reason and none on the PyPI project or the arXiv benchmark (spec/aicd.md:181-183, spec/aicd.ko.md:181-183). Those facts were read again by `gh api repos/rachidsahane/AICD-METHODOLOGY` (3 stars, 0 forks, owner type User), its commits list (20 commits, 2026-09-20T11:58:15Z to 2026-09-21T15:26:27Z) and its TRADEMARK.md, decoded. changelog.md's bullet on section 7 names the policy and the owner's reason. trail/phases/phase-2.md, under Choices taken from left to the build rows, says that section 7 states the uses with no verdict on them, as Q1's default asked; that was true at 5d65c37 and stays as it reads, and HEAD's section 7 holds the owner's reason in its place. The Question cell of Q1 does not hold the round's paste-ready sentence on the policy; the Status cell names the policy and cites this round, and the cell is the orchestrator's to write.
location: `agentory/threads/1797483658-the-method-is-named-aicd/frame/questions.md:14`
```

## Confirmations

What matched: whether the change does what issue #19 asks, apart from the two statements of the search above. Read against each *Done when* item at `3e4c226`. Both READMEs and both specification files name the method AICD, AI-Certified Development, and give the line, in Korean in the Korean files, beside the tagline (`README.md:5`, `README.ko.md:5`, `spec/aicd.md:9`, `spec/aicd.ko.md:9`). §1's paragraph on *certified* replaces the one on *Independent*. It links *What a cleared inspection promises*, keeps the sentence on capitals naming AICD, and adds the sentence on identifiers (`spec/aicd.md:13`, `spec/aicd.ko.md:13`). §7 *Names set aside* gains `#### The former name, and how AICD was chosen` in both files, with IADD as the former name, the test for an abbreviation, each abbreviation and each word of the issue with its reason, and the dated search (`spec/aicd.md:155-181`, `spec/aicd.ko.md:155-181`). The files are renamed, and every import, path and link that named them follows: executed, the keep search `git grep --no-color --no-line-number -P '(?i)iadd' -- . ':!agentory/threads' | LC_ALL=C sort | diff - agentory/threads/1797483658-the-method-is-named-aicd/frame/keep-2.txt` exited 0, `git ls-files -- '*iadd*' ':!agentory/threads'` printed nothing, and the probe of every in-file anchor and relative link below passed. The site takes the name from the title in the hero, the logo, the page's title and the copy (`site/src/components/Logo.astro:14`, `site/src/components/Hero.astro:21`, `site/src/content/page.ts:45`). `page.ts` declares the renamed headings, the package is `aicd-site`, and the title check passes `AICD: AI-Certified Development` (`site/src/lib/spec.ts:122-152`). The README links `iadd-workflows.pages.dev`, which answered 200 on 2026-12-17 while `iadd.akmaios.com` and `aicd-workflows.pages.dev` gave no answer, so the README links the address that is live.

What matched: whether what worked before still works. Read: only `site/test/spec.test.ts` reads the `words` field of `titleOf`'s result. `namePart`, the hero and the logo read `acronym` and `name`, which the change leaves as they were (`site/src/content/page.ts:45-47`, `site/src/components/Hero.astro:21`). The failure message of the letters' check keeps its form (`site/src/lib/spec.ts:149`). Executed: the lockfile holds no package name, and `pnpm --dir site install --frozen-lockfile --offline` exited 0 after the package's rename. Every remaining spelling of `iadd` outside `agentory/threads/` is a line of a kind that `frame/keep-2.txt` keeps.

What matched: whether the tests protect the change. The seams the diff touches are listed from the diff. (1) The heading strings of `site/src/content/page.ts`, which must match the renamed headings of the specification. A break of the Korean `differs` heading back to `IADD는 무엇이 다른가` failed two cases of `site/test/spec.test.ts` (row 2 of `## Probes`). (2) The title check's narrowed reading of a word with a lower-case letter. The build's mutant 7 holds it, as do the cases "cuts the one depth-1 heading" and "reads every letter of a word of two or more capitals" (`trail/phases/phase-1.md`, read as a claim; the mutants' replaced text is the branch itself). (3) The renamed specification paths, which the *Names or places only* row covers with the existing cases at the new paths and the census above. The new case "reads every letter of a word of two or more capitals, and the first letter of any other word" covers a reading that no other case of its group covers: the inner capitals of `GitHub`, `PCs` and `iOS`, which kill the build's mutant 6.

## Nits

| What differs | Location |
|---|---|
| The search's npm line says "npm holds a package `aicd` with no description, created 2025-06-26". The registry records that version `0.2.2` was unpublished on 2025-06-27, so on 2026-12-17 npm held no package `aicd`. The specification's copy of this line is finding 1. | `agentory/threads/1797483658-the-method-is-named-aicd/frame/design.md` *Grounding*, the search for the new name |

## Not judged

| What | Location | Who answers |
|---|---|---|
| The repository's rename to `aicd-workflows`, the first *Done when* item of issue #19. `routing.md` reserves the rename to the owner, and the diff does not hold it. | `agentory/threads/1797483658-the-method-is-named-aicd/routing.md` *Why this way* | the owner (`frame/questions.md` Q4) |
| Whether the Korean line, §1's Korean paragraph and §7's Korean records read as the owner would write them. This round read them only for whether they say what the English says and what the issue asks. | `spec/aicd.ko.md:9`, `spec/aicd.ko.md:13`, `spec/aicd.ko.md:155-181`, `README.ko.md:5` | the owner, at the pull request (`frame/questions.md` Q2) |
| Whether the uses of the acronym that the search found, the trademark policy of finding 2 among them, have won the abbreviation by the issue's test, and so whether AICD stands. | `spec/aicd.md:161`, `spec/aicd.md:181` | the owner (`frame/questions.md` Q1) |
| The full suite, the repository-wide lint and the typecheck at `3e4c226`, which this round did not run and labels `unverified`. | `agentory/config.json`, the `Broad gate` key | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
| `pnpm exec vitest run test/test_tmp_anchors.test.ts` from `site/`, a probe that checked each `](#anchor)` link of `spec/aicd.md` and `spec/aicd.ko.md` against `parseSpec(...).anchors`, and that each relative `.md` link of both READMEs and both specification files names a file that exists | exit 0, 6 cases passed: every in-file anchor resolves, the new `#what-a-cleared-inspection-promises`, `#1-what-aicd-is`, `#합격한-검수가-약속하는-것` and `#1-aicd란` among them, and every relative link opens a file. The probe file was removed after the run. |
| A break of `site/src/content/page.ts`: the Korean `differs` heading set to `IADD는 무엇이 다른가`, then `pnpm exec vitest run test/spec.test.ts` from `site/`, then the file restored | exit 1: "differs resolves "IADD는 무엇이 다른가" exactly once in the ko file" and "links differs in the ko file at the anchor of its heading" failed, 2 failed and 59 passed |
| `npm view aicd name description time.created --json` | E404, "Unpublished on 2025-06-27T06:24:58.841Z" |
| `curl -s <npm registry>/aicd`, `<npm registry>` being the npm registry's address | a document that holds only `time`: created 2025-06-26, version `0.2.2` on 2025-06-26, and `unpublished` on 2025-06-27 with versions `["0.2.2"]` |
| `curl -s <PyPI>/pypi/aicd/json`, `<PyPI>` being PyPI's address, read for `info.name` and `info.summary` | `aicd`, "CLI AI Agent for code and documentation" |
| `curl -s '<arXiv API>/api/query?search_query=ti:AICD&max_results=5'`, `<arXiv API>` being arXiv's export address | "AICD Bench: A Challenging Benchmark for AI-Generated Code Detection", published 2026-02-02 |
| `gh api repos/rachidsahane/AICD-METHODOLOGY --jq '.created_at, .description, .stargazers_count'` | 2026-09-20T11:33:32Z, "A software development methodology for teams whose code is written by AI agents.", 3 |
| `gh api repos/rachidsahane/AICD-METHODOLOGY/contents/TRADEMARK.md --jq .content`, decoded | a trademark policy that claims the name AICD and its long form for that methodology, with the *Not permitted* items quoted in finding 2 |
| `curl -s -o /dev/null -w '%{http_code}'` on the site's three candidate addresses | `iadd-workflows.pages.dev` 200; `iadd.akmaios.com` and `aicd-workflows.pages.dev` gave no answer (000) |
