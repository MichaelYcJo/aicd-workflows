# Closing memo: 1797483658-the-method-is-named-aicd

## Not verified

| Item | Who must answer |
|---|---|
| closed The site's links to the specification on GitHub, `https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/aicd.md` and `spec/aicd.ko.md` with their anchors, open the file. No run of phase 1 requested them: `linkinator` requests no external URL, and the cases compare the links' text. On 2026-12-17, `git ls-tree --name-only origin/main spec/` at `b3088b9` printed `spec/iadd.ko.md` and `spec/iadd.md` and no `spec/aicd.md`, so a run before this work reaches `main` cannot open them. | Answered before the merge by the readings `frame/plan.md` *Phases* row 1's *Verified by* cell names: on 2026-12-17 the built site held 23 links to the specification on GitHub, every one to `blob/main/spec/aicd.md` or `blob/main/spec/aicd.ko.md` (executed: `grep -rho` over `site/dist`); GitHub served both files at the branch `docs/19-the-name-iadd-reads-as-odd` with status 200 (executed: `curl -s -o /dev/null -w '%{http_code}'`); and the cases of `site/test/spec.test.ts` hold each anchor against the heading in those files, and `site/e2e/site.spec.ts` holds each link's `href`. The merge puts the same files at the same paths on `main`. |
| closed The review round applies this promise first: §1's paragraph on *certified* and §7's records in `spec/aicd.md` and `spec/aicd.ko.md` state what issue #19 *Done when* and *How it was chosen* ask. Phase 2's searches show that each line stands at its place, and no run reads what a line means. | Answered by the proofer in `trail/rounds/round-1.md` *Confirmations*, which reads §1 and §7 of both files against issue #19 *Done when* and *How it was chosen* at `3e4c226` and finds each stated, and in `trail/rounds/round-2.md`, which confirms §7 after its fix at `e1aa6e1`. |
| The Korean line in `README.ko.md` and in §1 of `spec/aicd.ko.md`, §1's Korean paragraph on *certified* and §7's Korean records read as the owner would write them. No run reads whether Korean reads as written by a person. | the owner, at the pull request, as `frame/questions.md` Q2 states |

## Not done

nothing
