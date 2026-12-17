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
// method or states a version.
// The Korean object is written as Korean is written, and keeps commands and
// commit hashes as the English object has them. It addresses the reader
// without a pronoun, or as 사람 as the specification does, and never as 당신.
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

// The hero: the message as its heading, in two tones, the text that says
// what the method is, the line under its buttons, and the pull request an
// illustrative run ends in, drawn as one image.
export interface Hero {
  heading: [string, string];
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

// The certified section: its heading and text, the note on what a
// certificate does not promise, whose `link` leads to the specification's
// sub-section on it, the label of the link to the states' definitions, and
// the timeline. The timeline's states, its commits and each state's verdict
// are illustrative and the site's own.
export interface Commit {
  nav: string;
  eyebrow: string;
  heading: string;
  text: string;
  note: { before: string; link: string; after: string };
  specLink: string;
  statesLabel: string;
  // Each state's name and line, in the order the timeline draws them:
  // certified, lapsed, not certified.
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
  note: Phrase;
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
// The timeline's commit pushed after the certified one. Invented.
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
      title: [{ method: 'acronym' }, ': hand over an issue, get back a pull request you don’t have to reread'],
      description:
        'A way of running AI coding agents in which an AI that built none of the change checks it at one commit, and you decide whether to merge.',
    },
    hero: {
      heading: ['Hand over an issue. ', 'Get back a pull request you don’t have to reread.'],
      text: [
        { method: 'acronym' },
        ' (',
        { method: 'name' },
        ') is a way of running AI coding agents. One AI builds the change. A different AI, one that wrote none of it, checks it against the issue and certifies a single commit. You read the result and decide whether to merge.',
      ],
      under: ['Used today in ', { product: 'agentic' }, ', a plugin for Claude Code, and ', { product: 'Owlery' }, ', a desktop app.'],
      card: {
        alt: `A pull request at the end of a run. You answered three questions at the start. Four agents that share no context planned, built, reviewed and checked the change. The check certifies commit ${hash}. The merge button is yours to press.`,
        top: 'pull request #43',
        branch: 'feat/42-add-rate-limit → main',
        title: 'feat: rate-limit the public API per key',
        number: '#43',
        sub: 'Closes #42 · 2 review rounds',
        outsetHead: 'At the start',
        you: 'you',
        outset: 'Answered 3 questions, in one batch',
        outsetAfter: 'no question waited after that',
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
        mine: 'Yours to press.',
      },
    },
    problem: {
      eyebrow: 'The problem',
      heading: 'An agent that reviews its own work agrees with itself.',
      text: 'Coding agents are fast, but someone still reads every pull request they open. Asking the same agent to review its work doesn’t help. It judges the result with the reasoning that produced it, so its own mistake is the one it can’t see.',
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
          title: 'You answer once.',
          text: 'Before any code is written, the agents gather every question only you can answer and ask them together. After that they don’t stop to ask. A smaller call is made, written down with its reason, and you can overturn it later.',
        },
        {
          title: 'One AI builds, and others check.',
          text: 'Separate agents plan, build and review the change. Each starts fresh from the notes the step before it left, so no agent approves its own work. Tests and lint run as ordinary scripts.',
        },
        {
          title: 'A different AI certifies one commit.',
          text: 'An agent that built none of the change checks every note against the issue and the code at a single commit. Its result shows as a check on the pull request.',
        },
      ],
      principlesLink: 'The principles behind the steps',
      invariantsLink: 'The rules every run keeps',
    },
    commit: {
      nav: 'One commit',
      eyebrow: 'One commit',
      heading: 'A certificate covers one commit.',
      text: 'Each certificate names the commit it read. Push another change and it lapses, so a green check always refers to the code in front of you.',
      note: {
        before: 'It doesn’t mean the code has no bugs. Tests catch what they cover, and ',
        link: 'the specification',
        after: ' lists what a certificate leaves out.',
      },
      specLink: 'What each state means in the specification',
      statesLabel: 'The states of a certificate',
      states: [
        { name: 'Certified', line: 'The certificate names the newest commit on the branch.' },
        { name: 'Lapsed', line: 'A change was pushed after the certified commit.' },
        { name: 'Not certified', line: 'The checking agent found a problem and said why.' },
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
          chips: [{ text: 'certified', tone: 'ok' }, { text: 'certified' }, { text: 'not certified', tone: 'warn' }],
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
          title: `certificate · ${hash}`,
          line: 'It covers the commit at the tip of the branch, which is the code you would merge.',
          gate: 'ready to merge',
        },
        {
          title: 'certificate · lapsed',
          line: `${later} changed the code after it, so the work needs a new check.`,
          gate: 'check fails',
        },
        {
          title: 'not certified',
          line: 'The checking agent gave its reason. No pull request opens until a new check certifies the work.',
          gate: 'no pull request',
        },
      ],
    },
    yourPart: {
      nav: 'Your part',
      eyebrow: 'Your part',
      heading: 'You still decide what ships.',
      text: 'Your work moves to the two ends of the run. At the start, you write a clear issue and the project rules the agents follow. At the end, you read the result and merge. If you allow it at the start, the agents can merge into a working branch, and a release always waits for you.',
      specLink: 'What the specification asks of you',
    },
    products: {
      nav: 'Products',
      eyebrow: 'Products',
      heading: 'Use it today.',
      lines: {
        agentic: 'A Claude Code plugin. Hand a session an issue, and it runs the whole process.',
        Owlery: 'A desktop app that runs the agents in the background and shows where each issue stands in an inbox.',
      },
      note: [{ method: 'acronym' }, ' is the method, and each product decides its own details.'],
    },
    faq: {
      nav: 'FAQ',
      eyebrow: 'FAQ',
      heading: 'Questions, answered',
      items: [
        {
          q: ['Do the agents need different models?'],
          a: [
            'No. Each agent starts without the others’ context, and that is what keeps them apart. Running a step on another model adds to it.',
          ],
        },
        {
          q: ['What if an agent makes a wrong call while I’m away?'],
          a: ['Every call is written down with its reason. Change it, and the work follows your answer.'],
        },
        {
          q: ['Is ', { method: 'acronym' }, ' something I install?'],
          a: ['No, it’s a method. You install a product that runs it, such as ', { product: 'agentic' }, ' or ', { product: 'Owlery' }, '.'],
        },
      ],
    },
    footerLine: ['Everything this page says comes from the specification of ', { method: 'acronym' }, ', written in English and in Korean.'],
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
      title: [{ method: 'acronym' }, ': 이슈를 맡기면, 다시 읽지 않아도 되는 PR이 돌아옵니다'],
      description: 'AI 코딩 에이전트를 운영하는 방법입니다. 변경을 만들지 않은 AI가 커밋 하나를 확인하고, 머지할지는 사람이 정합니다.',
    },
    hero: {
      heading: ['이슈를 맡기면, ', '다시 읽지 않아도 되는 PR이 돌아옵니다.'],
      text: [
        { method: 'acronym' },
        '(',
        { method: 'name' },
        ')는 AI 코딩 에이전트를 운영하는 방법입니다. 한 AI가 변경을 만들면, 그 코드를 한 줄도 쓰지 않은 다른 AI가 이슈와 대조해 확인하고 커밋 하나를 인증합니다. 사람은 그 결과를 보고 머지할지 정합니다.',
      ],
      under: ['지금 Claude Code용 플러그인 ', { product: 'agentic' }, '과 데스크톱 앱 ', { product: 'Owlery' }, '에서 쓸 수 있습니다.'],
      card: {
        alt: `작업이 끝나고 열린 PR입니다. 처음에 질문 세 개에 한 번에 답했고, 맥락을 나누지 않는 에이전트 넷이 설계, 구현, 리뷰, 확인을 나눠 맡았습니다. 확인 검사가 커밋 ${hash}를 인증했습니다. 머지 버튼은 사람이 누릅니다.`,
        top: 'pull request #43',
        branch: 'feat/42-add-rate-limit → main',
        title: 'feat: rate-limit the public API per key',
        number: '#43',
        sub: 'Closes #42 · 리뷰 2라운드',
        outsetHead: '시작할 때',
        you: '사람',
        outset: '질문 3개에 한 번에 답함',
        outsetAfter: '그 뒤로 기다린 질문 없음',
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
        mine: '누르는 것은 사람입니다.',
      },
    },
    problem: {
      eyebrow: '문제',
      heading: '자기 작업을 자기가 검토하면, 자기 실수는 보이지 않습니다.',
      text: '코딩 에이전트는 빠르지만, 에이전트가 연 PR은 결국 누군가 다 읽어야 합니다. 같은 에이전트에게 검토를 맡겨도 달라지지 않습니다. 결과를 만든 바로 그 생각으로 결과를 판단하기 때문입니다.',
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
            out: '“문제없어 보입니다. 완료.”',
            outTone: 'bad',
          },
        ],
        footLead: '한도는 초기화되지 않는데,',
        foot: ' 아무도 짚어 내지 않습니다.',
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
        footLead: '가진 것은 코드와 기록뿐입니다.',
        foot: ' 그래서 만든 쪽이 의심하지 않은 초기화 문제를 가장 먼저 찾습니다.',
      },
      gap: ['맥락 공유 없음', '기록', '커밋 하나의 코드'],
    },
    how: {
      nav: '작동 방식',
      eyebrow: '작동 방식',
      heading: '이슈에서 PR까지 세 단계',
      steps: [
        {
          title: '처음에 한 번만 답합니다.',
          text: '코드를 쓰기 전에, 사람만 답할 수 있는 질문을 모아 한 번에 묻습니다. 그 뒤에 생기는 작은 결정은 에이전트가 이유와 함께 적어 두고 진행합니다. 나중에 보고 다르게 정하면 그대로 바뀝니다.',
        },
        {
          title: '만드는 AI와 확인하는 AI가 다릅니다.',
          text: '설계, 구현, 리뷰를 서로 다른 에이전트가 맡습니다. 각자 앞 단계가 남긴 기록만 보고 새로 시작하므로, 어떤 에이전트도 자기 작업을 스스로 통과시키지 못합니다. 테스트와 린트는 평범한 스크립트로 돌립니다.',
        },
        {
          title: '만들지 않은 AI가 커밋 하나를 인증합니다.',
          text: '작업에 참여하지 않은 에이전트가 커밋 하나를 놓고 모든 기록을 이슈와 코드에 대조합니다. 결과는 PR의 검사 항목으로 표시됩니다.',
        },
      ],
      principlesLink: '단계 뒤에 있는 원칙',
      invariantsLink: '어떤 실행도 지키는 규칙',
    },
    commit: {
      nav: '커밋 하나',
      eyebrow: '커밋 하나',
      heading: '인증은 커밋 하나에만 유효합니다.',
      text: '인증에는 확인한 커밋이 적혀 있습니다. 그 뒤로 코드가 바뀌면 인증은 효력을 잃습니다. 그래서 초록색 표시는 언제나 지금 보이는 코드에 대한 것입니다.',
      note: {
        before: '버그가 없다는 뜻은 아닙니다. 테스트는 다루는 범위만 잡아내고, 인증이 다루지 않는 것은 ',
        link: '명세',
        after: '에 따로 적혀 있습니다.',
      },
      specLink: '명세에서 상태마다 뜻 보기',
      statesLabel: '인증의 상태',
      states: [
        { name: '인증됨', line: '브랜치의 가장 새 커밋을 인증했습니다.' },
        { name: '효력 잃음', line: '인증한 커밋 뒤로 코드가 바뀌었습니다.' },
        { name: '인증 안 됨', line: '확인하는 에이전트가 문제를 찾고 까닭을 밝혔습니다.' },
      ],
      branch: 'feat/42-add-rate-limit',
      branchNote: '예시 브랜치',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: '리뷰함' }, { text: '리뷰함' }, { text: '리뷰함' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: '인증함', tone: 'ok' }, { text: '인증함' }, { text: '인증 안 됨', tone: 'warn' }],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: '뒤에 올라옴', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `인증 · ${hash}`,
          line: '브랜치 끝의 커밋, 곧 머지할 코드를 인증한 것입니다.',
          gate: '머지할 수 있음',
        },
        {
          title: '인증 · 효력 잃음',
          line: `${later}이 그 뒤에 코드를 바꿔서, 다시 확인해야 합니다.`,
          gate: '검사 실패',
        },
        {
          title: '인증 안 됨',
          line: '확인하는 에이전트가 까닭을 밝혔습니다. 새 확인이 인증하기 전에는 PR이 열리지 않습니다.',
          gate: 'PR 없음',
        },
      ],
    },
    yourPart: {
      nav: '사람의 몫',
      eyebrow: '사람의 몫',
      heading: '무엇을 내보낼지는 여전히 사람이 정합니다.',
      text: '사람의 일은 작업의 양 끝으로 옮겨 갑니다. 처음에는 분명한 이슈와 에이전트가 따를 프로젝트 규칙을 쓰고, 끝에서는 결과를 읽고 머지합니다. 처음에 허락해 두면 작업용 브랜치까지는 에이전트가 머지할 수 있고, 릴리스는 언제나 사람이 직접 내보냅니다.',
      specLink: '명세에서 사람의 몫 보기',
    },
    products: {
      nav: '제품',
      eyebrow: '제품',
      heading: '지금 써 보기',
      lines: {
        agentic: 'Claude Code용 플러그인입니다. 세션에 이슈를 맡기면 처음부터 끝까지 이 방법대로 진행합니다.',
        Owlery: '에이전트를 백그라운드에서 돌리고, 이슈마다 어디까지 왔는지 받은편지함처럼 보여 주는 데스크톱 앱입니다.',
      },
      note: [{ method: 'acronym' }, '는 방법이고, 세부는 제품마다 정합니다.'],
    },
    faq: {
      nav: '자주 묻는 질문',
      eyebrow: '자주 묻는 질문',
      heading: '궁금할 만한 것들',
      items: [
        {
          q: ['에이전트마다 다른 모델을 써야 하나요?'],
          a: [
            '아닙니다. 에이전트끼리 맥락을 나누지 않고 각자 새로 시작하는 것이 서로를 떼어 놓습니다. 한 단계를 다른 모델로 돌리면 그만큼 더 떨어집니다.',
          ],
        },
        {
          q: ['자리를 비운 사이 에이전트가 잘못 정하면요?'],
          a: ['모든 결정은 이유와 함께 기록됩니다. 다르게 정하면 작업은 그 답을 따릅니다.'],
        },
        {
          q: [{ method: 'acronym' }, '는 설치하는 도구인가요?'],
          a: ['아닙니다. 방법입니다. 설치하는 것은 이 방법으로 돌아가는 제품이고, ', { product: 'agentic' }, '과 ', { product: 'Owlery' }, '가 있습니다.'],
        },
      ],
    },
    footerLine: ['이 페이지의 내용은 모두 ', { method: 'acronym' }, ' 명세에서 왔습니다. 명세는 영어와 한국어로 쓰여 있습니다.'],
    footerSpec: '명세',
    footerProducts: '제품',
    footerRepository: '소스',
    domain: 'iadd.akmaios.com',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundHome: '첫 페이지로 가기',
  },
};

// Where each language's home page is served.
export const homePath: Record<Lang, string> = { en: '/', ko: '/ko/' };
