// Every string the site writes itself, one object per language: the labels,
// the copy of each section, the page's title and description, and what the
// page draws as illustration: the hero's pull request, the problem's two
// panels and the certified section's timeline. The copy is written from the
// specification by `copy.md`, and copies no sentence of it. Nor is it a near
// copy of one: a line that shares two or more of a sentence's content words
// neither keeps them in the sentence's clause and word order with no more
// than two content words changed, nor repeats one of its clauses of five
// words or more. It says the thing in a structure of its own.
// A line that names the method or a product is a `Phrase`, whose pieces
// name it, so the page fills the method's name from the specification's
// title and each product's link from `products.ts`. No string names the
// method or states a version. The hero's heading is the method's name, which
// `Hero.astro` takes from the title, so it stands nowhere here.
// The Korean object is written as Korean is written, in 해요체, and keeps
// commands and commit hashes as the English object has them. It addresses
// the reader without a pronoun, or as 사람 as the specification does, and
// never as 당신. The hero's pull request mock keeps its own lines, which
// issue #21 decides.
import type { ProductName } from '../content/products';
import type { Lang } from '../lib/spec';

// One agent of the hero's card: its role, what it did, what it did not, and
// its label.
export interface Session {
  role: string;
  did: string;
  not: string;
  id: string;
}

export interface Strings {
  languageName: string;
  languageShort: string;
  skipToContent: string;
  primaryNav: string;
  switchLanguage: string;
  github: string;
  issues: string;
  readSpecShort: string;
  readSpec: string;
  // The page's `<title>`, which names the method, and its description.
  meta: { title: Phrase; description: string };
  hero: Hero;
  problem: Problem;
  how: How;
  commit: Commit;
  yourPart: YourPart;
  products: Products;
  faq: Faq;
  // The footer: the line under its logo, and its columns' headings.
  footerLine: Phrase;
  footerSpec: string;
  footerProducts: string;
  footerRepository: string;
  domain: string;
  notFoundTitle: string;
  notFoundHome: string;
}

// A piece of a line of copy: words of its own, the method's acronym or its
// name as the specification's title writes them, or a product's name, which
// the page links to the product's repository.
export type Piece = string | { method: 'acronym' | 'name' } | { product: ProductName };

// A line of copy, its pieces in order.
export type Phrase = Piece[];

// The hero: the text under its heading, which opens from the reader's
// situation, the line under its buttons, and the pull request an
// illustrative run ends in, drawn as one image. Its heading is the method's
// name, from the specification's title.
export interface Hero {
  text: Phrase;
  under: Phrase;
  card: {
    alt: string;
    top: string;
    branch: string;
    title: string;
    number: string;
    sub: string;
    outsetHead: string;
    you: string;
    outset: string;
    outsetAfter: string;
    sessionsHead: string;
    sessions: Session[];
    checksHead: string;
    checks: { name: string; state: string; key?: boolean }[];
    merge: string;
    mine: string;
  };
}

// How it works: its heading, the three steps, each its title and its text,
// and the labels of its links to the principles and to the invariants.
export interface How {
  nav: string;
  eyebrow: string;
  heading: string;
  steps: { title: string; text: string }[];
  principlesLink: string;
  invariantsLink: string;
}

// A line of one of the problem's boxes: text, with a piece set as code where it has
// one, and drawn brighter where it is the step the box ends on.
export interface BoxItem {
  before: string;
  code?: string;
  after?: string;
  hot?: boolean;
}

// One of the problem's boxes of context: its caption, its lines, and what it ends in.
export interface Box {
  cap: string[];
  items: BoxItem[];
  out: string;
  outTone: 'ok' | 'warn' | 'bad';
}

// One of the problem's two panels: its title, its chip, and the line under it.
export interface VersusPanel {
  title: string;
  chip: string;
  boxes: Box[];
  footLead: string;
  foot: string;
}

// The problem: its heading, its text, the label of its link to *How IADD
// differs*, and its two panels, which set one agent that reviews its own
// work beside a second agent that reviews it. The panels are illustrative.
export interface Problem {
  eyebrow: string;
  heading: string;
  text: string;
  specLink: string;
  one: VersusPanel;
  many: VersusPanel;
  // What stands between the many panel's two boxes, from top to bottom; the
  // middle one is drawn with an arrow after it.
  gap: [string, string, string];
}

export interface Chip {
  text: string;
  tone?: 'ok' | 'warn' | 'bad';
}

// A commit of the timeline's illustrative branch. It shows one chip for
// each of the states, in their order, and stands only in the states whose
// chip is not null.
export interface GraphCommit {
  sha: string;
  message: string;
  path: string;
  inspected?: boolean;
  chips: (Chip | null)[];
}

// The certified section: its heading and text, the note on what the check
// does not promise, whose `link` leads to the specification's sub-section on
// it, the label of the link to the states' definitions, and the timeline.
// The timeline's states, its commits and each state's verdict are
// illustrative and the site's own.
export interface Commit {
  nav: string;
  eyebrow: string;
  heading: string;
  text: string;
  note: { before: string; link: string; after: string };
  specLink: string;
  statesLabel: string;
  // Each state's name and line, in the order the timeline draws them:
  // passed, red again, not passed.
  states: { name: string; line: string }[];
  branch: string;
  branchNote: string;
  commits: GraphCommit[];
  // Each state's verdict line and what the state allows, in the states'
  // order.
  verdicts: { title: string; line: string; gate: string }[];
}

// Your part: its heading, its text, and the label of its link to what the
// specification asks of the person.
export interface YourPart {
  nav: string;
  eyebrow: string;
  heading: string;
  text: string;
  specLink: string;
}

// The products: the heading, each product's line, and the line under them.
export interface Products {
  nav: string;
  eyebrow: string;
  heading: string;
  lines: Record<ProductName, string>;
  note: string;
}

// The FAQ: its heading and each question with its answer. The first answer
// stands open.
export interface Faq {
  nav: string;
  eyebrow: string;
  heading: string;
  items: { q: Phrase; a: Phrase }[];
}

// The illustrative run's commit. It names no commit of this repository.
const hash = 'b81d07a';
// The commit round 1 read, as invented.
const roundOne = '3f9c2e1';
// The timeline's commit pushed after the checked one. Invented.
const later = '7d1f3b0';

export const ui: Record<Lang, Strings> = {
  en: {
    languageName: 'English',
    languageShort: 'EN',
    skipToContent: 'Skip to content',
    primaryNav: 'Site',
    switchLanguage: 'Language',
    github: 'GitHub',
    issues: 'Issues',
    readSpecShort: 'Read the spec',
    readSpec: 'Read the specification',
    meta: {
      title: [{ method: 'acronym' }, ': ', { method: 'name' }],
      description:
        'Coding agents write code faster than anyone can review it. Here the agent that writes a change never signs off on it: a separate agent checks it against the issue first.',
    },
    hero: {
      text: [
        'Coding agents write code faster than anyone can review it. In ',
        { method: 'acronym' },
        ', the agent that writes a change never signs off on it. A separate agent checks it against the issue before the pull request reaches you.',
      ],
      under: ['Used today in ', { product: 'agentic' }, ' and ', { product: 'Owlery' }, '.'],
      card: {
        alt: `A pull request at the end of a run. You handed over issue #42. Four agents that share no context planned, built, reviewed and checked the change. The check certifies commit ${hash}.`,
        top: 'pull request #43',
        branch: 'feat/42-add-rate-limit → main',
        title: 'feat: rate-limit the public API per key',
        number: '#43',
        sub: 'Closes #42 · 2 review rounds',
        outsetHead: 'At the start',
        you: 'you',
        outset: 'Handed over issue #42',
        outsetAfter: 'one request, in plain words',
        sessionsHead: 'Four agents, no shared context',
        sessions: [
          { role: 'plans', did: 'Planned the change', not: 'built none of it', id: 'agent 1' },
          { role: 'builds', did: 'Built to the plan', not: 'approved none of it', id: 'agent 2' },
          { role: 'reviews', did: 'Reviewed the diff, 2 rounds', not: 'edited none of it', id: 'agent 3' },
          { role: 'certifies', did: 'Checked one commit', not: 'built none of it', id: 'agent 4' },
        ],
        checksHead: 'Checks',
        checks: [
          { name: 'test & build', state: `passed at ${hash}` },
          { name: 'independent check', state: `certified at ${hash}`, key: true },
        ],
        merge: 'Merge pull request',
        mine: 'Nothing to reread.',
      },
    },
    problem: {
      eyebrow: 'The problem',
      heading: 'Agents are bad at reviewing their own work.',
      text: 'Ask the agent that wrote the code to review it, and it reads the code with the same assumptions it wrote it with. The bug it didn’t think of while writing is the one it won’t think of while reviewing.',
      specLink: 'How this differs from other ways of working',
      one: {
        title: 'The same agent reviews',
        chip: 'approves itself',
        boxes: [
          {
            cap: ['one context', 'it wrote the code'],
            items: [
              { before: 'chose the key ', code: 'rl:{apiKey}' },
              { before: 'wrote rate-limit.ts' },
              { before: 'remembers why it wrote each line' },
              { before: 'rereads its own result…', hot: true },
            ],
            out: '“Looks good. Done.”',
            outTone: 'bad',
          },
        ],
        footLead: 'The rate limit never resets,',
        foot: ' and nothing flags it.',
      },
      many: {
        title: 'A second agent reviews',
        chip: 'checked by another',
        boxes: [
          {
            cap: ['builds'],
            items: [{ before: 'chose the key ', code: 'rl:{apiKey}' }, { before: 'wrote rate-limit.ts' }],
            out: 'hands over the code and its notes',
            outTone: 'ok',
          },
          {
            cap: ['reviews'],
            items: [{ before: 'reads the issue, the code and the notes' }, { before: 'never saw why the first agent chose' }],
            out: 'Finding 1: the limit never resets.',
            outTone: 'warn',
          },
        ],
        footLead: 'It has only the code and the notes.',
        foot: ' So the reset the first agent never questioned is the first thing it finds.',
      },
      gap: ['no shared context', 'notes', 'the code at one commit'],
    },
    how: {
      nav: 'How it works',
      eyebrow: 'How it works',
      heading: 'From issue to pull request in three steps.',
      steps: [
        {
          title: 'You write the issue.',
          text: 'Write it the way you’d write it for a colleague. Anything only you can decide, the agents ask up front, all at once. Smaller calls they make themselves, with a note you can change later.',
        },
        {
          title: 'Different agents plan, build and review.',
          text: 'Each starts fresh with only the notes the step before it left, so none of them reviews its own work.',
        },
        {
          title: 'An agent that took no part checks the last commit.',
          text: 'It reads the issue, the notes and the code, and the result shows up as a check on the pull request.',
        },
      ],
      principlesLink: 'The principles behind the steps',
      invariantsLink: 'The rules every run keeps',
    },
    commit: {
      nav: 'One commit',
      eyebrow: 'One commit',
      heading: 'The check is for one commit.',
      text: 'The result names the commit it checked. If anything is pushed after that, the check goes red again, so a green check is always about the code you’re about to merge.',
      note: {
        before: 'It doesn’t mean there are no bugs: tests only catch what they test, and ',
        link: 'the specification',
        after: ' lists what the check doesn’t cover.',
      },
      specLink: 'What each state means in the specification',
      statesLabel: 'The states of the check',
      states: [
        { name: 'Green', line: 'The check names the newest commit on the branch.' },
        { name: 'Red again', line: 'Something was pushed after the checked commit.' },
        { name: 'Not passed', line: 'The checking agent found a problem and said why.' },
      ],
      branch: 'feat/42-add-rate-limit',
      branchNote: 'an illustrative branch',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: 'reviewed' }, { text: 'reviewed' }, { text: 'reviewed' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: 'checked', tone: 'ok' }, { text: 'checked' }, { text: 'not passed', tone: 'warn' }],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: 'pushed after', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `check · passed at ${hash}`,
          line: 'It checked the commit at the tip of the branch, the code you’re about to merge.',
          gate: 'ready to merge',
        },
        {
          title: 'check · red again',
          line: `${later} was pushed after it, so the work needs a new check.`,
          gate: 'check fails',
        },
        {
          title: 'check · not passed',
          line: 'The checking agent left its reason. No pull request opens until a new check passes.',
          gate: 'no pull request',
        },
      ],
    },
    yourPart: {
      nav: 'Your part',
      eyebrow: 'Your part',
      heading: 'Handing work over well is a skill too.',
      text: 'Handing work over doesn’t leave you with nothing to do. You still write the issue and the project’s rules at the start, and read the result and merge at the end. The agents’ work is only as good as what you give them, so it pays to keep learning: writing clearer issues, shaping rules the agents can follow, and reading what a run left behind well enough to decide a merge. Releases always wait for you.',
      specLink: 'What the specification asks of you',
    },
    products: {
      nav: 'Products',
      eyebrow: 'Products',
      heading: 'Where you can use it',
      lines: {
        agentic: 'A Claude Code plugin. Give a session an issue and it runs every step.',
        Owlery: 'A desktop app. It runs the agents in the background and shows how far each issue has got in an inbox.',
      },
      note: 'Each product decides the details for itself.',
    },
    faq: {
      nav: 'FAQ',
      eyebrow: 'FAQ',
      heading: 'Common questions',
      items: [
        {
          q: ['Do the agents need different models?'],
          a: [
            'No. Starting each agent without the others’ context is what keeps them apart. A different model on a step helps, but you don’t need one.',
          ],
        },
        {
          q: ['Do I install ', { method: 'acronym' }, '?'],
          a: ['No, it’s a set of rules. You install a product that follows them.'],
        },
      ],
    },
    footerLine: ['Everything on this page comes from the specification of ', { method: 'acronym' }, ', which you can read in English or in Korean.'],
    footerSpec: 'Specification',
    footerProducts: 'Products',
    footerRepository: 'Source',
    domain: 'iadd.akmaios.com',
    notFoundTitle: 'Page not found',
    notFoundHome: 'Go to the home page',
  },
  ko: {
    languageName: '한국어',
    languageShort: '한국어',
    skipToContent: '본문으로 건너뛰기',
    primaryNav: '사이트',
    switchLanguage: '언어',
    github: 'GitHub',
    issues: '이슈',
    readSpecShort: '명세 읽기',
    readSpec: '명세 읽기',
    meta: {
      title: [{ method: 'acronym' }, ': ', { method: 'name' }],
      description: '코드를 쓴 에이전트는 자기 코드를 통과시키지 않아요. 따로 떨어진 에이전트가 이슈와 맞춰 본 다음에야 PR이 사람에게 와요.',
    },
    hero: {
      text: [
        '코딩 에이전트가 코드를 쓰는 속도를 사람이 리뷰로 따라가기는 어려워요. ',
        { method: 'acronym' },
        '에서는 코드를 쓴 에이전트가 자기 코드를 통과시키지 않아요. 따로 떨어진 에이전트가 이슈와 맞춰 본 다음에야 PR이 사람에게 와요.',
      ],
      under: ['지금 ', { product: 'agentic' }, '과 ', { product: 'Owlery' }, '에서 쓸 수 있어요.'],
      card: {
        alt: `작업이 끝나고 열린 PR입니다. 사람은 이슈 #42를 맡겼고, 맥락을 나누지 않는 에이전트 넷이 설계, 구현, 리뷰, 확인을 나눠 맡았습니다. 확인 검사가 커밋 ${hash}를 인증했습니다.`,
        top: 'pull request #43',
        branch: 'feat/42-add-rate-limit → main',
        title: 'feat: rate-limit the public API per key',
        number: '#43',
        sub: 'Closes #42 · 리뷰 2라운드',
        outsetHead: '시작할 때',
        you: '사람',
        outset: '이슈 #42를 맡김',
        outsetAfter: '요청 하나, 평범한 말로',
        sessionsHead: '에이전트 넷, 맥락은 각자',
        sessions: [
          { role: '설계', did: '변경을 설계함', not: '구현은 안 함', id: '에이전트 1' },
          { role: '구현', did: '설계대로 구현함', not: '통과시킨 것 없음', id: '에이전트 2' },
          { role: '리뷰', did: 'diff 리뷰 2라운드', not: '코드는 안 고침', id: '에이전트 3' },
          { role: '인증', did: '커밋 하나를 확인함', not: '만든 코드 없음', id: '에이전트 4' },
        ],
        checksHead: '검사',
        checks: [
          { name: 'test & build', state: `${hash}에서 통과` },
          { name: '독립 확인', state: `${hash}에서 인증`, key: true },
        ],
        merge: 'Merge pull request',
        mine: '다시 읽지 않아도 됩니다.',
      },
    },
    problem: {
      eyebrow: '문제',
      heading: '에이전트는 자기 코드를 잘 못 봐요.',
      text: '코드를 쓴 에이전트에게 리뷰를 시키면, 쓸 때 했던 생각 그대로 다시 읽어요. 쓰면서 놓친 버그는 읽으면서도 놓쳐요.',
      specLink: '다른 방식과 무엇이 다른지 명세에서 보기',
      one: {
        title: '같은 에이전트가 검토',
        chip: '스스로 통과',
        boxes: [
          {
            cap: ['맥락 하나', '코드를 쓴 쪽'],
            items: [
              { before: '키를 ', code: 'rl:{apiKey}', after: '로 정함' },
              { before: 'rate-limit.ts를 씀' },
              { before: '줄마다 왜 그렇게 썼는지 기억함' },
              { before: '자기 결과를 다시 읽음…', hot: true },
            ],
            out: '“괜찮아 보여요. 끝.”',
            outTone: 'bad',
          },
        ],
        footLead: '한도는 초기화되지 않는데,',
        foot: ' 아무도 짚어 내지 못해요.',
      },
      many: {
        title: '다른 에이전트가 검토',
        chip: '다른 쪽이 확인',
        boxes: [
          {
            cap: ['만드는 쪽'],
            items: [{ before: '키를 ', code: 'rl:{apiKey}', after: '로 정함' }, { before: 'rate-limit.ts를 씀' }],
            out: '코드와 기록을 넘김',
            outTone: 'ok',
          },
          {
            cap: ['검토하는 쪽'],
            items: [{ before: '이슈와 코드, 기록을 읽음' }, { before: '앞 에이전트가 왜 그렇게 했는지는 모름' }],
            out: '발견 1: 한도가 초기화되지 않음',
            outTone: 'warn',
          },
        ],
        footLead: '가진 건 코드와 기록뿐이에요.',
        foot: ' 그래서 만든 쪽이 의심하지 않은 초기화 문제를 제일 먼저 찾아요.',
      },
      gap: ['맥락 공유 없음', '기록', '커밋 하나의 코드'],
    },
    how: {
      nav: '작동 방식',
      eyebrow: '작동 방식',
      heading: '이슈에서 PR까지 세 단계',
      steps: [
        {
          title: '이슈를 써요.',
          text: '동료에게 부탁하듯 적으면 돼요. 사람만 정할 수 있는 건 시작하기 전에 한꺼번에 물어보고, 작은 결정은 에이전트가 직접 내리고 이유를 남겨요. 나중에 보고 바꾸면 돼요.',
        },
        {
          title: '설계, 구현, 리뷰를 서로 다른 에이전트가 해요.',
          text: '각자 앞 단계가 남긴 기록만 들고 새로 시작해서, 자기가 만든 걸 자기가 리뷰하는 일이 없어요.',
        },
        {
          title: '작업에 안 낀 에이전트가 마지막 커밋을 확인해요.',
          text: '이슈와 기록, 코드를 맞춰 보고, 결과는 PR의 체크로 떠요.',
        },
      ],
      principlesLink: '단계 뒤에 있는 원칙',
      invariantsLink: '어떤 실행도 지키는 규칙',
    },
    commit: {
      nav: '커밋 하나',
      eyebrow: '커밋 하나',
      heading: '확인은 커밋 하나에 대한 거예요.',
      text: '결과에는 확인한 커밋이 적혀 있어요. 그 뒤에 커밋이 하나라도 올라오면 다시 빨간불이 돼요. 그래서 초록불은 늘 지금 머지하려는 코드에 대한 거예요.',
      note: {
        before: '버그가 없다는 뜻은 아니에요. 테스트는 테스트한 것만 잡고, 확인이 다루지 않는 범위는 ',
        link: '명세',
        after: '에 적혀 있어요.',
      },
      specLink: '명세에서 상태마다 뜻 보기',
      statesLabel: '확인의 상태',
      states: [
        { name: '초록불', line: '브랜치의 가장 최근 커밋을 확인했어요.' },
        { name: '다시 빨간불', line: '확인한 커밋 뒤로 커밋이 올라왔어요.' },
        { name: '통과 못 함', line: '확인하는 에이전트가 문제를 찾고 이유를 남겼어요.' },
      ],
      branch: 'feat/42-add-rate-limit',
      branchNote: '예시 브랜치',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: '리뷰 끝' }, { text: '리뷰 끝' }, { text: '리뷰 끝' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: '확인 끝', tone: 'ok' }, { text: '확인 끝' }, { text: '통과 못 함', tone: 'warn' }],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: '나중에 올라옴', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `확인 · ${hash}에서 통과`,
          line: '브랜치 끝의 커밋, 곧 지금 머지하려는 코드를 확인했어요.',
          gate: '머지할 수 있음',
        },
        {
          title: '확인 · 다시 빨간불',
          line: `${later}이 그 뒤에 올라와서, 다시 확인해야 해요.`,
          gate: '체크 실패',
        },
        {
          title: '확인 · 통과 못 함',
          line: '확인하는 에이전트가 이유를 남겼어요. 새 확인을 통과하기 전에는 PR이 열리지 않아요.',
          gate: 'PR 없음',
        },
      ],
    },
    yourPart: {
      nav: '사람의 몫',
      eyebrow: '사람의 몫',
      heading: '잘 맡기는 것도 실력이에요.',
      text: '일을 맡긴다고 사람이 할 일이 없어지지는 않아요. 처음에 이슈와 프로젝트 규칙을 쓰고, 끝에 결과를 보고 머지하는 건 여전히 사람이에요. 에이전트가 내놓는 결과는 사람이 건넨 것만큼 좋아져요. 그래서 이슈를 더 분명하게 쓰는 법, 에이전트가 따를 수 있게 규칙을 다듬는 법, 실행이 남긴 기록을 읽고 머지를 판단하는 눈을 계속 익혀야 해요. 릴리스는 늘 사람이 내보내요.',
      specLink: '명세에서 사람의 몫 보기',
    },
    products: {
      nav: '제품',
      eyebrow: '제품',
      heading: '지금 쓸 수 있는 곳',
      lines: {
        agentic: 'Claude Code에 설치하는 플러그인이에요. 세션에 이슈를 주면 단계를 끝까지 밟아요.',
        Owlery: '데스크톱 앱이에요. 에이전트를 뒤에서 돌리고, 이슈마다 어디까지 왔는지 받은편지함처럼 보여 줘요.',
      },
      note: '자세한 방식은 제품마다 스스로 정해요.',
    },
    faq: {
      nav: '자주 묻는 질문',
      eyebrow: '자주 묻는 질문',
      heading: '많이 묻는 것들',
      items: [
        {
          q: ['에이전트마다 모델을 달리 써야 하나요?'],
          a: ['아니요. 서로 맥락 없이 새로 시작하는 것만으로 충분히 떨어져요. 단계마다 모델을 바꾸면 더 좋긴 해요.'],
        },
        {
          q: [{ method: 'acronym' }, '를 설치하나요?'],
          a: ['아니요, 규칙이에요. 설치하는 건 이 규칙대로 돌아가는 제품이에요.'],
        },
      ],
    },
    footerLine: ['이 페이지에 적힌 건 모두 ', { method: 'acronym' }, ' 명세에서 왔어요. 명세는 영어로도, 한국어로도 읽을 수 있어요.'],
    footerSpec: '명세',
    footerProducts: '제품',
    footerRepository: '소스',
    domain: 'iadd.akmaios.com',
    notFoundTitle: '페이지를 찾을 수 없어요',
    notFoundHome: '첫 페이지로 가기',
  },
};

// Where each language's home page is served.
export const homePath: Record<Lang, string> = { en: '/', ko: '/ko/' };
