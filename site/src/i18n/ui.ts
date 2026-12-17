// Every string the site writes itself, one object per language: the labels,
// the own copy around what the page reads from `spec/`, and what the page
// draws as illustration: the hero's pull request, the problem's two panels
// and One commit's graph. A line that says what IADD is or does
// restates the specification as merged into this branch and copies no
// sentence of it. Nor is it a near copy of one: a line that shares two or
// more of a sentence's content words neither keeps them in the sentence's
// clause and word order with no more than two content words changed, nor
// repeats one of its clauses of five words or more. It says the thing in a
// structure of its own. `copy.md` states how the copy is written.
// A line that names the method or a product is a `Phrase`, whose pieces
// name it, so the page fills the method's name from the specification's
// title and each product's link from `products.ts`.
// No string states how many items the specification holds: the page counts
// them and writes the number through `count`. No string names a version.
// The Korean object is written as Korean is written, and keeps record
// names, commands and commit hashes as the English object has them. It
// addresses the reader without a pronoun, or as 사람 as the specification
// does, and never as 당신.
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
  viewOnGithub: string;
  // The outcome line, in two tones, which heads the final call to action.
  headline: [string, string];
  hero: Hero;
  problem: Problem;
  how: How;
  // Your part, after How it works: an own heading in two tones, and a body that says
  // what the person's part becomes: a line beside the heading, each part
  // with its title, and how the part grows.
  yourPart: {
    nav: string;
    eyebrow: string;
    heading: [string, string];
    body: {
      intro: string;
      parts: { title: string; text: string }[];
      grows: { lead: string; text: string };
    };
    specLink: string;
  };
  commit: Commit;
  differs: Head;
  invariants: Counted & { keyChip: string };
  principles: { heading: (n: number) => [string, string]; specLink: string };
  products: Counted & { note: string };
  faq: Faq;
  // The final call to action.
  finalRead: string;
  finalReadNote: string;
  // The footer.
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

// A commit of One commit's illustrative graph. It shows one chip for each of
// the states, in their order, and stands only in the states whose chip is
// not null.
export interface GraphCommit {
  sha: string;
  message: string;
  path: string;
  inspected?: boolean;
  chips: (Chip | null)[];
}

// One commit, the own copy around the states the island reads. The graph,
// its commits and each state's verdict are illustrative.
export interface Commit {
  nav: string;
  eyebrow: string;
  heading: [string, string];
  sub: string;
  specLink: string;
  statesLabel: string;
  branch: string;
  note: string;
  commits: GraphCommit[];
  // Each state's verdict line and what the state allows, in the states'
  // order.
  verdicts: { title: string; line: string; gate: string }[];
}

// A section's own heading, sub-line and link to its section of the
// specification.
export interface Head {
  eyebrow: string;
  heading: [string, string];
  sub: string;
  specLink: string;
}

// The same, for a section whose heading states a number of the
// specification's items: the heading takes that number.
export interface Counted {
  nav: string;
  eyebrow: string;
  heading: (n: number) => [string, string];
  sub: string;
  specLink: string;
}

export interface Faq {
  nav: string;
  eyebrow: string;
  heading: string;
  // The sub-line: `before`, a link to each file of the specification by its
  // language's name, joined by `between`, then `after`.
  sub: { before: string; between: string; after: string };
  // An answer that points to Your part in place of restating it ends in a
  // link to the section: `yourPart.text`, then `yourPart.after`. One that
  // points to the specification's sub-section on what a cleared inspection
  // promises ends in `promises.text`, linked there, then `promises.after`.
  items: {
    q: string;
    a: string;
    yourPart?: { text: string; after: string };
    promises?: { text: string; after: string };
  }[];
}

// The illustrative run's commit. It names no commit of this repository.
const hash = 'b81d07a';
// The commit round 1 read, as invented.
const roundOne = '3f9c2e1';
// One commit's graph: a commit after the inspected one that touches the
// closing records alone, and one that touches code. Both invented.
const closing = 'e02a9c4';
const later = '7d1f3b0';

const sentenceStart = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

const englishNumbers = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// The form a Korean number takes before a counter, as in `두 가지`.
const koreanNumbers = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];

// A number of the specification's items, as the language writes it in a
// phrase: a word where the language has one, and a numeral beyond.
export function count(lang: Lang, n: number): string {
  const words = lang === 'en' ? englishNumbers : koreanNumbers;
  return words[n] || String(n);
}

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
    viewOnGithub: 'View on GitHub',
    headline: ['Hand it over. ', 'Separate AI sessions take it to a PR.'],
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
    yourPart: {
      nav: 'Your part',
      eyebrow: 'Your part',
      heading: ['AI takes what it does better. ', 'You get better at handing it over.'],
      body: {
        intro: 'Handing the work over doesn’t shrink your part. It moves to two places: what every session starts from, and the release merge, which no session makes for you.',
        parts: [
          { title: 'The issue', text: 'What you want and why, written for a session that has none of your context.' },
          { title: 'The answers up front', text: 'One batch, one sitting. What you settle there, no session has to guess at later.' },
          {
            title: 'The source documents',
            text: 'Your policy and your rules. Every call in the run rests on them, so the sharper they are, the better each run lands.',
          },
          { title: 'The merge', text: 'The records and the inspection are in front of you, and whether it merges is your call. You can let a run merge a cleared pull request into an integration branch you named up front, but a release only ships when you merge it yourself.' },
        ],
        grows: {
          lead: 'It grows with what you learn.',
          text: 'A sharper issue, guidance a session can act on, a closer read of what a run left behind: each one is learned. Keep learning, and what you hand over comes back better.',
        },
      },
      specLink: 'What the specification asks of you',
    },
    commit: {
      nav: 'One commit',
      eyebrow: 'One commit',
      heading: ['Cleared at one commit. ', 'Push code past it, and the verdict lapses.'],
      sub: 'No “it passed last week”. Every inspection carries the hash of the commit it read, and whoever opens the pull request sees whether it still stands.',
      specLink: 'The states in the specification',
      statesLabel: 'The states of an inspection',
      branch: 'feat/42-add-rate-limit',
      note: 'an illustrative branch',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: 'round 1' }, { text: 'round 1' }, { text: 'round 1' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: 'inspected', tone: 'ok' }, { text: 'inspected' }, { text: 'withheld', tone: 'warn' }],
        },
        {
          sha: closing,
          message: 'chore: close the thread',
          path: 'the closing records only',
          chips: [{ text: 'does not lapse it' }, { text: 'does not lapse it' }, null],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: 'touches code', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `inspection · cleared @ ${hash}`,
          line: 'The commit after it touched the closing records alone.',
          gate: 'you may merge',
        },
        {
          title: 'inspection · lapsed',
          line: `${later} touched a path outside the closing records, so the work needs a new inspection.`,
          gate: 'check fails',
        },
        {
          title: 'inspection · not cleared',
          line: 'The inspector withheld it and gave its reason. The work opens no pull request until a new inspection clears it.',
          gate: 'no pull request',
        },
      ],
    },
    differs: {
      eyebrow: 'How IADD differs',
      heading: ['An AI has the last word. ', 'Just not the one that wrote the code.'],
      sub: 'In the methods compared here, the last call lands on you, or on the agent that wrote the code. IADD gives it to a session that took no part in the build. Releases still go out only when you merge.',
      specLink: 'The comparison in the specification',
    },
    invariants: {
      nav: 'Invariants',
      eyebrow: 'The invariants',
      heading: (n) => [`${sentenceStart(count('en', n))} things no IADD workflow `, 'gets to skip.'],
      sub: 'Break one and it isn’t IADD. Everything else is the product’s call.',
      specLink: 'The invariants in the specification',
      keyChip: 'held by a mechanism',
    },
    principles: {
      heading: (n) => [`${sentenceStart(count('en', n))} principles `, 'behind them'],
      specLink: 'Read them in full',
    },
    products: {
      nav: 'Products',
      eyebrow: 'Products',
      heading: (n) => ['A method, not a tool. ', `${sentenceStart(count('en', n))} ${n === 1 ? 'product puts' : 'products put'} it to work.`],
      sub: 'Each picks its own harness, workflow and records, and writes them down in its own documents.',
      specLink: 'The products in the specification',
      note: 'Beyond the invariants, each product decides for itself what to adopt, and an edit to the specification obliges none of them to follow.',
    },
    faq: {
      nav: 'FAQ',
      eyebrow: 'FAQ',
      heading: 'Questions, answered',
      sub: { before: 'The specification is one document. Read it in full, in ', between: ' or ', after: '.' },
      items: [
        {
          q: 'Does “independent” mean no one is watching?',
          a: 'No. Think of an independent audit: the party that judges is not the party that did the work. You can look in on the run whenever you like and redirect it. Your word goes into the records, and the run follows it.',
        },
        {
          q: 'Do the sessions need different models?',
          a: 'No. Each session starts fresh from the records, so what keeps it independent is the context it does not share, not the model it runs. Sending a step to another model adds that model’s independence on top.',
        },
        {
          q: 'What if the AI makes the wrong call while I’m away?',
          a: 'Every call it makes is on record: the question, the choice, the reason. Answer differently and the choice is undone, and the work follows your answer. Redoing a wrong default costs less than stalling the work until you reply.',
        },
        {
          q: 'If an AI gives the final verdict, what is left for me?',
          a: 'What’s left is the merge into a release. No session makes it for you. More in ',
          yourPart: { text: 'Your part', after: '.' },
        },
        {
          q: 'Does a cleared inspection mean the work has no bugs?',
          a: 'No. It means a session that did none of the work checked every record against the code at one commit and found nothing that contradicts it, and the declared checks passed there. What it leaves out is listed in ',
          promises: { text: 'the specification', after: '.' },
        },
        {
          q: 'Can the inspector fix what it finds?',
          a: 'No. Whoever reviews or inspects leaves the tree as it found it and adds only its record. What the inspector hands back is a verdict: the work cleared, or a reason or an open question that keeps it from being cleared.',
        },
        {
          q: 'Is IADD a tool I install?',
          a: 'No, IADD is the method. What you install is a product built on it, and each product defines its own workflow and records. The ones running today are listed above.',
        },
      ],
    },
    finalRead: 'Read the method',
    finalReadNote: 'one document',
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
    viewOnGithub: 'GitHub에서 보기',
    headline: ['이슈를 맡기면, ', '서로 독립된 AI가 PR까지 완주합니다.'],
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
    yourPart: {
      nav: '사람의 몫',
      eyebrow: '사람의 몫',
      heading: ['AI에게는 더 잘하는 일을, ', '사람은 더 잘 맡기는 법을.'],
      body: {
        intro: '일을 맡긴다고 사람의 몫이 줄지는 않습니다. 그 몫은 두 곳으로 옮겨 갑니다. 하나는 모든 세션이 출발점으로 삼는 것이고, 다른 하나는 릴리스로 나가는 머지입니다. 이 결정은 어떤 세션도 대신 내리지 않습니다.',
        parts: [
          { title: '이슈', text: '무엇을 왜 원하는지, 사람의 맥락을 전혀 모르는 세션이 읽어도 알 수 있게 적습니다.' },
          { title: '처음의 답', text: '질문은 한 번에 모아서 한자리에서 답합니다. 여기서 정해 둔 것은 뒤에 오는 어느 세션도 짐작하지 않아도 됩니다.' },
          {
            title: '원천 문서',
            text: '실행 안의 판단은 모두 정책과 규칙 위에서 내려집니다. 그 문서를 단단하게 써 둘수록 모든 실행이 나아집니다.',
          },
          { title: '머지', text: '기록과 검수가 눈앞에 놓여 있고, 머지할지 말지는 사람이 정합니다. 처음에 정해 둔 통합 브랜치라면 검수가 합격한 PR을 실행이 머지하게 맡길 수 있지만, 릴리스로 나가는 머지는 사람이 직접 누릅니다.' },
        ],
        grows: {
          lead: '이 몫은 배우는 만큼 넓어집니다.',
          text: '더 또렷한 이슈, 세션이 그대로 따를 수 있는 가이드, 실행이 남긴 것을 정확히 읽어 내는 눈. 모두 배워서 얻는 것입니다. 배우기를 멈추지 않으면, 맡긴 일은 더 나아져서 돌아옵니다.',
        },
      },
      specLink: '명세에서 사람의 몫 보기',
    },
    commit: {
      nav: '커밋 하나',
      eyebrow: '커밋 하나',
      heading: ['합격은 그 커밋까지만. ', '코드가 더 올라오면 효력을 잃습니다.'],
      sub: '“지난주엔 통과했는데”는 없습니다. 검수에는 읽은 커밋이 적혀 있고, 지금도 유효한지는 PR을 여는 누구나 확인할 수 있습니다.',
      specLink: '명세에서 상태 보기',
      statesLabel: '검수의 상태',
      branch: 'feat/42-add-rate-limit',
      note: '예시 브랜치',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: '라운드 1' }, { text: '라운드 1' }, { text: '라운드 1' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: '검수함', tone: 'ok' }, { text: '검수함' }, { text: '보류함', tone: 'warn' }],
        },
        {
          sha: closing,
          message: 'chore: close the thread',
          path: '마감 기록만',
          chips: [{ text: '효력을 잃지 않음' }, { text: '효력을 잃지 않음' }, null],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: '코드를 건드림', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `검수 · 합격 @ ${hash}`,
          line: '그 뒤의 커밋은 마감 기록만 건드렸습니다.',
          gate: '머지할 수 있음',
        },
        {
          title: '검수 · 효력을 잃음',
          line: `${later}이 마감 기록 밖의 경로를 건드려서, 작업을 다시 검수해야 합니다.`,
          gate: '검사 실패',
        },
        {
          title: '검수 · 합격 아님',
          line: '검수자가 까닭을 밝혀 보류했습니다. PR은 열리지 않습니다.',
          gate: 'PR 없음',
        },
      ],
    },
    differs: {
      eyebrow: '무엇이 다른가',
      heading: ['최종 판정도 AI가 합니다. ', '단, 코드를 쓴 그 AI는 아닙니다.'],
      sub: '아래 비교한 방법들은 마지막 판단을 사람에게 넘기거나 코드를 쓴 에이전트에게 맡깁니다. IADD에서는 만드는 데 끼지 않은 세션이 판정하고, 릴리스로 나가는 머지는 여전히 사람이 쥡니다.',
      specLink: '명세에서 비교 보기',
    },
    invariants: {
      nav: '불변식',
      eyebrow: '불변식',
      heading: (n) => ['IADD라고 부르려면 ', `이 ${count('ko', n)} 가지는 지켜야 합니다.`],
      sub: '하나라도 빠지면 IADD가 아닙니다. 그 밖의 선택은 모두 제품에 달려 있습니다.',
      specLink: '명세에서 불변식 보기',
      keyChip: '메커니즘이 지킴',
    },
    principles: {
      heading: (n) => ['그 밑에는 ', `원칙 ${count('ko', n)} 가지가 있습니다`],
      specLink: '전문 읽기',
    },
    products: {
      nav: '제품',
      eyebrow: '제품',
      heading: (n) => ['도구가 아니라 방법입니다. ', `지금은 그 위에서 제품 ${count('ko', n)} 가지가 돌아갑니다.`],
      sub: '제품마다 harness와 workflow, 기록을 스스로 고르고, 자기 문서에 적어 둡니다.',
      specLink: '명세에서 제품 보기',
      note: '불변식 말고는 무엇을 가져갈지 제품마다 스스로 정합니다. 명세가 바뀌어도 제품이 그에 맞춰 바뀌어야 하는 것은 아닙니다.',
    },
    faq: {
      nav: '자주 묻는 질문',
      eyebrow: '자주 묻는 질문',
      heading: '궁금할 만한 것들',
      sub: { before: '명세는 문서 하나에 모두 담겨 있습니다. ', between: ' 또는 ', after: '로 읽어 보세요.' },
      items: [
        {
          q: '“독립”이라는 말은 AI가 혼자 움직인다는 뜻인가요?',
          a: '아닙니다. 독립 감사를 떠올리면 됩니다. 판단하는 쪽이 작업한 쪽과 다르다는 뜻입니다. 진행 중인 작업은 언제든 들여다보고 방향을 바꿀 수 있습니다. 그때 한 말은 기록에 남고, 작업은 그 말을 따릅니다.',
        },
        {
          q: '세션마다 다른 모델을 써야 하나요?',
          a: '아닙니다. 세션마다 기록에서 새로 시작하므로, 독립을 만드는 것은 모델이 아니라 나누지 않는 맥락입니다. 한 단계를 다른 모델로 돌리면, 모델이 다르다는 점이 독립에 더해집니다.',
        },
        {
          q: '자리를 비운 사이 AI가 잘못 정하면 어떻게 되나요?',
          a: '질문과 고른 답, 그 이유가 기록에 남습니다. 다르게 답하면 그 결정은 되돌아가고, 작업은 새 답을 따릅니다. 틀린 기본값을 바로잡는 비용이 답을 기다리며 작업을 세워 두는 비용보다 적습니다.',
        },
        {
          q: '마지막 판정을 AI가 내린다면, 사람에게는 무엇이 남나요?',
          a: '릴리스로 나가는 머지가 남습니다. 이 머지는 어떤 세션도 대신하지 않습니다. 나머지는 ',
          yourPart: { text: '사람의 몫', after: '에서 볼 수 있습니다.' },
        },
        {
          q: '검수가 합격이면 버그가 없다는 뜻인가요?',
          a: '아닙니다. 작업에 손대지 않은 세션이 한 커밋에서 모든 기록을 코드와 맞춰 보았는데 어긋나는 데가 없었고, 선언한 검사도 그 커밋에서 통과했다는 뜻입니다. 약속하지 않는 것은 ',
          promises: { text: '명세', after: '에 따로 적혀 있습니다.' },
        },
        {
          q: '검수자가 찾은 것을 직접 고칠 수 있나요?',
          a: '아닙니다. 리뷰하거나 검수하는 쪽은 트리를 그대로 두고 자기 기록만 더합니다. 검수자가 내놓는 것은 판정 하나입니다. 합격이거나, 합격을 막는 까닭이나 아직 답이 없는 질문입니다.',
        },
        {
          q: 'IADD는 설치하는 도구인가요?',
          a: '아닙니다. IADD는 방법입니다. 설치하는 것은 그 위에 만든 제품이고, 제품마다 자기 workflow와 기록을 정합니다. 지금 쓸 수 있는 제품은 위에 있습니다.',
        },
      ],
    },
    finalRead: '방법 읽기',
    finalReadNote: '문서 하나',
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
