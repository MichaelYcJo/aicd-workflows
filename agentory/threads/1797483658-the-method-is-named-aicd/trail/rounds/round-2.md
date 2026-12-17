# Review round 2: 1797483658-the-method-is-named-aicd

```iadd
target: 73cfc3c, fixes 3e4c226..73cfc3c
```

This is a verifying round. It reviewed the range `3e4c226..73cfc3c`, which holds four commits: round 1's record at `7eed24d`, the owner's answer to Q1 in `frame/questions.md` at `b8337c8`, the fix of §7 in both languages at `e1aa6e1`, and round 1's close blocks at `73cfc3c`. The range holds no merge of the base. The code the fixes changed is §7 of `spec/aicd.md` and `spec/aicd.ko.md`, and the records they changed are `frame/questions.md` and `changelog.md`. The round read issue #19 through `gh issue view 19 -R MichaelYcJo/iadd-workflows --json body,comments`; the issue holds no comment. Every verdict below was reached at `73cfc3c` in a `git clone --no-local` of the repository, with the site's dependencies installed by `pnpm --dir site install --frozen-lockfile --offline` (exit 0). No `agentory/parity.json` is declared.

Carried from round 1, and not established again: the addresses of the registries and the GitHub API paths that round 1's `## Probes` names, which this round opened again for the two findings' `evidence: executed` lines. This round also carried round 1's stage 1 answers for the parts of the branch the fix diff does not touch. It reached each verdict below on its own.

## Findings

## Confirmations

```iadd
confirms: round-1#1
```
What holds: §7 no longer counts an npm package `aicd` among the uses of the acronym, in either language (`spec/aicd.md:181`, `spec/aicd.ko.md:181`). Both files now say that the npm name `aicd` held no package, and that its one version, published on 2025-06-26, was unpublished the next day. Executed: `npm view aicd name description time.created --json` exited 1 with E404, "Unpublished on 2025-06-27T06:24:58.841Z". The registry's document for `aicd` holds only `time`: created 2025-06-26T14:11:12Z, version `0.2.2` on the same day, and `unpublished` on 2025-06-27 with versions `["0.2.2"]`. The finding's search, `git grep -n -F 'npm' -- spec/ README.md README.ko.md`, prints `spec/aicd.md:153`, `spec/aicd.md:181`, `spec/aicd.ko.md:153` and `spec/aicd.ko.md:181`. Lines 153 are the search for IADD, and lines 181 hold the corrected sentence. The Korean sentence says what the English says. The fact's class is every statement of the npm result that a later step acts on. The specification and the READMEs hold no other such statement, and `changelog.md` names npm only as one of the five places searched. The frame's own copy of the npm result stands in `frame/design.md` *Grounding* and stays a nit, under `## Nits`.

```iadd
confirms: round-1#2
```
What holds: the defect was that the owner would answer Q1 without the trademark policy in front of them. Q1 is now answered, and its Status cell records that the owner weighed the methodology's repository with the trademark policy that round 1's finding 2 names (`frame/questions.md:14`). The owner chose the second option, that AICD stands and §7 says why those uses did not win it. §7 now states that answer in both languages: the policy, and the owner's reason (`spec/aicd.md:181-183`, `spec/aicd.ko.md:181-183`). The round cannot open the owner's own words. It reads the Status cell as the orchestrator's record of them, and that record names the policy. The facts §7 states were opened again. Executed: `gh api repos/rachidsahane/AICD-METHODOLOGY` returned created 2026-09-20T11:33:32Z, 3 stars, 0 forks, owner type `User`, and last push 2026-09-21T15:34:46Z. Its commits list returned 20 commits, authored from 2026-09-20T11:58:15Z to 2026-09-21T15:24:04Z. Its `TRADEMARK.md`, decoded, says that the name AICD and its long form identify that methodology. Its *Not permitted* list holds the two items §7 quotes: calling a modified or derived methodology AICD, and using the name, or a name confusingly close to it, for a product, company, service, account or domain in a way that implies the official methodology. §7's sentences match each of these facts. `changelog.md`'s bullet on §7 names the policy and the owner's reason, as §7 now holds them.

What matched: whether the fixes do what issue #19 asks. Read at `73cfc3c`: §7 still records the search for AI-Certified Development with its date and its five places, as the issue's *Done when* asks. §7 now also states the uses of the acronym, the trademark policy and the owner's reason (`spec/aicd.md:181-183`, `spec/aicd.ko.md:181-183`). The issue says that no other product is named in the reasons for the words weighed. The new paragraph names the methodology only as "the methodology". It does not name the methodology's repository, its author or any product. The word "owner" in §7 is used as the specification already uses it, at `spec/aicd.md:5` and `spec/aicd.md:174`, and as the Korean file writes it, at `spec/aicd.ko.md:5`.

What matched: whether what worked before still works. Read: the fix diff changes the prose of one paragraph and adds one paragraph after it in each specification file. It adds no heading, so no anchor the landing links moves (`site/src/content/page.ts:17-36`). It adds no spelling of `iadd`: `git diff 3e4c226 73cfc3c -- spec`, filtered to added lines that match `iadd` in any case, printed nothing, so the keep search of `frame/keep-2.txt` meets no new line. Executed: `git grep -n -i -e "no description" -e "trademark" -e "설명이 없는" -e "상표" -e "AICD Bench" -- site` exited 1. So no text file of the site holds the removed sentence or the new ones, which the copied-sentence guard and the built-page case would refuse.

What matched: whether the tests protect the change. The fix diff touches no seam of `skills/verify/SKILL.md` *The narrow command still has to be able to fail*. It is prose, and the programs that read it are the copied-sentence guard (`site/test/no-copied-sentence.test.ts`) and the built-page case of `site/e2e/site.spec.ts:33`. Each reads every sentence of both files at run time, and no case holds the removed sentence by its words, so no break was owed.

## Nits

| What differs | Location |
|---|---|
| Carried from round 1, and not corrected at `73cfc3c`: the search's npm line says "npm holds a package `aicd` with no description, created 2025-06-26". The registry records that version `0.2.2` was unpublished on 2025-06-27, and §7 now says so (`spec/aicd.md:181`). `frame/plan.md` *Judgments of the run* holds no correction row for this line. | `agentory/threads/1797483658-the-method-is-named-aicd/frame/design.md` *Grounding*, the search for the new name |

## Not judged

| What | Location | Who answers |
|---|---|---|
| Whether keeping the name AICD is sound against the trademark policy that §7 now quotes. That is a legal judgment and not a reading of the code. Q1 records that the owner answered with the policy in front of them. | `spec/aicd.md:181-183` | the owner (`frame/questions.md` Q1) |
| Whether §7's new Korean sentences read as the owner would write them. This round read them only for whether they say what the English says. One difference in wording: the English says the two quoted items were "among" what the policy did not permit, and the Korean says only that the policy did not permit them (`spec/aicd.ko.md:181`). Both statements are true. | `spec/aicd.ko.md:181-183` | the owner, at the pull request (`frame/questions.md` Q2) |
| The repository's rename to `aicd-workflows`, the first *Done when* item of issue #19, which `routing.md` reserves to the owner. The fix diff does not touch it. | `agentory/threads/1797483658-the-method-is-named-aicd/routing.md` *Why this way* | the owner (`frame/questions.md` Q4) |
| The full suite, the repository-wide lint and the typecheck at `73cfc3c`. This round did not run them and labels them `unverified`. | `agentory/config.json`, the `Broad gate` key | the orchestrator, by its broad run |

## Probes

| Command | Result |
|---|---|
| `npm view aicd name description time.created --json` | exit 1, E404, "Unpublished on 2025-06-27T06:24:58.841Z" |
| `curl -s <npm registry>/aicd`, `<npm registry>` being the npm registry's address | a document that holds only `time`: created 2025-06-26T14:11:12Z, version `0.2.2` on 2025-06-26, and `unpublished` on 2025-06-27 with versions `["0.2.2"]` |
| `git grep -n -F 'npm' -- spec/ README.md README.ko.md` | `spec/aicd.md:153`, `spec/aicd.md:181`, `spec/aicd.ko.md:153`, `spec/aicd.ko.md:181` |
| `gh api repos/rachidsahane/AICD-METHODOLOGY --jq '.created_at, .description, .stargazers_count, .forks_count, .owner.type, .pushed_at'` | 2026-09-20T11:33:32Z, "A software development methodology for teams whose code is written by AI agents.", 3, 0, `User`, 2026-09-21T15:34:46Z |
| `gh api 'repos/rachidsahane/AICD-METHODOLOGY/commits?per_page=100' --jq 'length, (.[0].commit.author.date), (.[-1].commit.author.date)'` | 20, 2026-09-21T15:24:04Z, 2026-09-20T11:58:15Z |
| `gh api repos/rachidsahane/AICD-METHODOLOGY/contents/TRADEMARK.md --jq .content`, decoded | a trademark policy that says the name AICD and its long form identify that methodology, with a *Not permitted* list of three items, the first two of which §7 quotes |
| `git grep -n -i -e "no description" -e "trademark" -e "설명이 없는" -e "상표" -e "AICD Bench" -- site` | exit 1, no line |
