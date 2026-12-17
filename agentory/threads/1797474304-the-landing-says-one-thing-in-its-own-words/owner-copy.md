# The copy the owner approved on 2026-12-17

The owner read the rebuilt landing (PR #22) and said the hero's heading and the opening of its text read as AI-written: the promise headline "Hand over an issue. Get back a pull request you don't have to reread." / "이슈를 맡기면, 다시 읽지 않아도 되는 PR이 돌아옵니다." and the dictionary opening "IADD (Independent AI-Driven Development) is a way of …". The owner asked for both pages to be rewritten after studying human-written sites. Method sites (12factor, semver, Conventional Commits) use the name as the heading, one plain line under it, and open the body from the reader's problem; they make no promise. Korean reads most natural in short 해요체 with the subject left out. The owner approved the draft below ("하고 로컬 페이지에 띄워놔").

Where the draft writes AICD, the page writes the acronym and the name the specification's title gives (H3); the title still reads IADD until #19 merges.

## Hero
- Heading: the method's acronym, and under it the method's name, both from the title.
- EN text: Coding agents write code faster than anyone can review it. In AICD, the agent that writes a change never signs off on it. A separate agent checks it against the issue before the pull request reaches you.
- KO text: 코딩 에이전트가 코드를 쓰는 속도를 사람이 리뷰로 따라가기는 어려워요. AICD에서는 코드를 쓴 에이전트가 자기 코드를 통과시키지 않아요. 따로 떨어진 에이전트가 이슈와 맞춰 본 다음에야 PR이 사람에게 와요.
- The pull request mock's own lines stay as they stand; issue #21 decides them.

## The problem
- EN heading: Agents are bad at reviewing their own work.
- EN text: Ask the agent that wrote the code to review it, and it reads the code with the same assumptions it wrote it with. The bug it didn't think of while writing is the one it won't think of while reviewing.
- KO heading: 에이전트는 자기 코드를 잘 못 봐요.
- KO text: 코드를 쓴 에이전트에게 리뷰를 시키면, 쓸 때 했던 생각 그대로 다시 읽어요. 쓰면서 놓친 버그는 읽으면서도 놓쳐요.

## How it works
EN:
1. You write the issue. — Write it the way you'd write it for a colleague. Anything only you can decide, the agents ask up front, all at once. Smaller calls they make themselves, with a note you can change later.
2. Different agents plan, build and review. — Each starts fresh with only the notes the step before it left, so none of them reviews its own work.
3. An agent that took no part checks the last commit. — It reads the issue, the notes and the code, and the result shows up as a check on the pull request.
KO:
1. 이슈를 써요. — 동료에게 부탁하듯 적으면 돼요. 사람만 정할 수 있는 건 시작하기 전에 한꺼번에 물어보고, 작은 결정은 에이전트가 직접 내리고 이유를 남겨요. 나중에 보고 바꾸면 돼요.
2. 설계, 구현, 리뷰를 서로 다른 에이전트가 해요. — 각자 앞 단계가 남긴 기록만 들고 새로 시작해서, 자기가 만든 걸 자기가 리뷰하는 일이 없어요.
3. 작업에 안 낀 에이전트가 마지막 커밋을 확인해요. — 이슈와 기록, 코드를 맞춰 보고, 결과는 PR의 체크로 떠요.

## One commit
- EN heading: The check is for one commit.
- EN text: The result names the commit it checked. If anything is pushed after that, the check goes red again, so a green check is always about the code you're about to merge.
- EN note: It doesn't mean there are no bugs: tests only catch what they test, and the specification lists what the check doesn't cover. ("the specification" is the link.)
- KO heading: 확인은 커밋 하나에 대한 거예요.
- KO text: 결과에는 확인한 커밋이 적혀 있어요. 그 뒤에 커밋이 하나라도 올라오면 다시 빨간불이 돼요. 그래서 초록불은 늘 지금 머지하려는 코드에 대한 거예요.
- KO note: 버그가 없다는 뜻은 아니에요. 테스트는 테스트한 것만 잡고, 확인이 다루지 않는 범위는 명세에 적혀 있어요. ("명세" is the link.)

## Your part
- EN heading: You still merge.
- EN text: You write the issue and the project's rules at the start, and read the result and merge at the end. Releases always wait for you.
- KO heading: 머지는 사람이 해요.
- KO text: 처음에 이슈와 프로젝트 규칙을 쓰고, 끝에 결과를 보고 머지해요. 릴리스는 늘 사람이 내보내요.

## Products
- EN agentic: A Claude Code plugin. Give a session an issue and it runs every step.
- EN Owlery: A desktop app. It runs the agents in the background and shows how far each issue has got in an inbox.
- KO agentic: Claude Code에 설치하는 플러그인이에요. 세션에 이슈를 주면 단계를 끝까지 밟아요.
- KO Owlery: 데스크톱 앱이에요. 에이전트를 뒤에서 돌리고, 이슈마다 어디까지 왔는지 받은편지함처럼 보여 줘요.

## FAQ
- EN: Do the agents need different models? — No. Starting each agent without the others' context is what keeps them apart. A different model on a step helps, but you don't need one.
- EN: Do I install AICD? — No, it's a set of rules. You install a product that follows them.
- KO: 에이전트마다 모델을 달리 써야 하나요? — 아니요. 서로 맥락 없이 새로 시작하는 것만으로 충분히 떨어져요. 단계마다 모델을 바꾸면 더 좋긴 해요.
- KO: AICD를 설치하나요? — 아니요, 규칙이에요. 설치하는 건 이 규칙대로 돌아가는 제품이에요.

## Not in the draft
The page's title and description, the footer's line, the section eyebrows and headings the draft does not give, the timeline's lines and the products' and the FAQ's section headings are rewritten in the same voice, by `site/copy.md` as this change leaves it. The Korean page is written in 해요체.

## Added by the owner after the build at ed353e7: Your part says the person keeps learning

The owner asked that Your part keep what the page before #20 said and the specification's *What IADD asks of the person* holds: handing work over well asks the person to keep learning. Round 1 had removed the old heading as an inverted pair, and the point went with it. Your part now reads:

- EN heading: Handing work over well is a skill too.
- EN text: Handing work over doesn't leave you with nothing to do. You still write the issue and the project's rules at the start, and read the result and merge at the end. The agents' work is only as good as what you give them, so it pays to keep learning: writing clearer issues, shaping rules the agents can follow, and reading what a run left behind well enough to decide a merge. Releases always wait for you.
- KO heading: 잘 맡기는 것도 실력이에요.
- KO text: 일을 맡긴다고 사람이 할 일이 없어지지는 않아요. 처음에 이슈와 프로젝트 규칙을 쓰고, 끝에 결과를 보고 머지하는 건 여전히 사람이에요. 에이전트가 내놓는 결과는 사람이 건넨 것만큼 좋아져요. 그래서 이슈를 더 분명하게 쓰는 법, 에이전트가 따를 수 있게 규칙을 다듬는 법, 실행이 남긴 기록을 읽고 머지를 판단하는 눈을 계속 익혀야 해요. 릴리스는 늘 사람이 내보내요.

## The hero's pull request mock, rewritten in this pull request

The owner found the mock's lines awkward too ("요청 하나, 평범한 말로") and asked for everything to be fixed in this pull request ("그냥 다 고쳐"), so issue #21 is folded into it. The orchestrator settles #21's question by narrowing the rule: the hero's mock pictures the whole run the hero's text names, as a reader sees it on a pull request, and the sections below say each step in words. The mock's lines are rewritten in the page's voice, with the page's word for the result, a check that passes, in place of certify:

| Line | EN | KO |
|---|---|---|
| sub | Closes #42 · 2 review rounds | Closes #42 · 리뷰 2번 |
| outsetHead | At the start | 시작할 때 |
| you | you | 나 |
| outset | Wrote issue #42 | 이슈 #42 작성 |
| outsetAfter | answered 2 questions up front | 시작 전에 질문 2개에 답함 |
| sessionsHead | Four agents, each starting fresh | 에이전트 4개, 각자 새로 시작 |
| plan | Planned the change · wrote no code | 변경 설계 · 코드는 안 씀 |
| build | Wrote the code · reviewed none of it | 코드 작성 · 리뷰는 안 함 |
| review | Reviewed the diff twice · changed no code | diff 리뷰 2번 · 코드는 안 고침 |
| check | Checked the last commit · took no part in the work | 마지막 커밋 확인 · 작업엔 안 낌 |
| roles | plan, build, review, check | 설계, 구현, 리뷰, 확인 |
| checks | tests & build: passed at the commit; independent check: passed at the commit | 테스트·빌드: 커밋에서 통과; 독립 확인: 커밋에서 통과 |
| merge line | Ready for you to merge. | 머지만 남았어요. |
| alt | A pull request at the end of a run. Four agents, each starting fresh, planned, built, reviewed and checked issue #42, and the last check passed at commit <hash>. | 작업이 끝난 PR이에요. 에이전트 4개가 각자 새로 시작해서 이슈 #42를 설계, 구현, 리뷰, 확인했고, 마지막 확인은 커밋 <hash>에서 통과했어요. |
