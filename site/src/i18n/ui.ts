// Every string the site writes itself, one object per language: the labels,
// the copy of each section, the page's title and description, and what the
// page draws as illustration: the hero's pull request, the problem's two
// panels, the two folders and the certified section's timeline. The copy is written from the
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
// The Korean object is written as Korean is written, in 합니다체, and keeps
// commands and commit hashes as the English object has them. It addresses
// the reader without a pronoun, or as 사람 as the specification does, and
// never as 당신. The hero's pull request mock names the reader 나, as the
// reader's own pull request would.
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
  records: Records;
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
// name as the specification's title writes them, a product's name, which the
// page links to the product's repository, or a folder's name, set as code.
export type Piece = string | { method: 'acronym' | 'name' } | { product: ProductName } | { code: string };

// A section's `text` holds one string per paragraph, and a line break (`\n`)
// inside a paragraph is drawn as one (`site.css`, `.sub` and `.steps p`).

// A line of copy, its pieces in order.
export type Phrase = Piece[];

// The hero: the text under its heading, which opens from the reader's
// situation and stands one sentence to a paragraph, the line under its buttons, and the pull request an
// illustrative run ends in, drawn as one image. Its heading is the method's
// name, from the specification's title.
export interface Hero {
  text: Phrase[];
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
  steps: { title: string; text: string[] }[];
  principlesLink: string;
  invariantsLink: string;
}

// One of the two places: its folder's name, and its rows, each a label and
// what it says, in the same order in both places.
export interface Place {
  folder: string;
  rows: { label: string; value: string }[];
}

// The records and the documents: the heading, the text, the label of its
// link to the definition of the settle, and its picture, which sets the
// folder AI reads beside the folder people read, with the step that leads
// from one to the other between them. The folders are those `agentic` uses,
// and the note under them says so.
export interface Records {
  nav: string;
  eyebrow: string;
  heading: string;
  text: Phrase[];
  specLink: string;
  ai: Place;
  step: string;
  people: Place;
  note: Phrase;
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

// The problem: its heading, its text, the label of its link to *How AICD
// differs*, and its two panels, which set one agent that reviews its own
// work beside a second agent that reviews it. The panels are illustrative.
export interface Problem {
  eyebrow: string;
  heading: string;
  text: string[];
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
  text: string[];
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
  text: string[];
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
    readSpecShort: 'Learn more',
    readSpec: 'Learn more',
    meta: {
      title: [{ method: 'acronym' }, ': ', { method: 'name' }],
      description:
        'AI writes more code than a person can review line by line. Another agent reviews each agent’s work.',
    },
    hero: {
      text: [
        ['AI writes more code than a person can review line by line.'],
        ['In ', { method: 'acronym' }, ', another agent reviews each agent’s work.'],
      ],
      under: ['Used today in ', { product: 'agentic' }, ' and ', { product: 'Owlery' }, '.'],
      card: {
        alt: `A pull request at the end of a run. Four agents, each starting fresh, planned, built, reviewed and checked issue #42, and the last check passed at commit ${hash}.`,
        top: 'pull request #43',
        branch: 'feat/42-add-rate-limit → main',
        title: 'feat: rate-limit the public API per key',
        number: '#43',
        sub: 'Closes #42 · 2 review rounds',
        outsetHead: 'At the start',
        you: 'you',
        outset: 'Asked for the change',
        outsetAfter: 'answered 2 questions up front',
        sessionsHead: 'Four agents, each starting fresh',
        sessions: [
          { role: 'plan', did: 'Planned the change', not: 'wrote no code', id: 'agent 1' },
          { role: 'build', did: 'Wrote the code', not: 'reviewed none of it', id: 'agent 2' },
          { role: 'review', did: 'Reviewed the diff twice', not: 'changed no code', id: 'agent 3' },
          { role: 'check', did: 'Checked the last commit', not: 'took no part in the work', id: 'agent 4' },
        ],
        checksHead: 'Checks',
        checks: [
          { name: 'tests & build', state: `passed at ${hash}` },
          { name: 'independent check', state: `passed at ${hash}`, key: true },
        ],
        merge: 'Merge pull request',
        mine: 'Ready to merge.',
      },
    },
    problem: {
      eyebrow: 'The problem',
      heading: 'Agents are poor reviewers of their own work.',
      text: [
        'An agent reviews its own code with the context it wrote it in. It holds to what it first decided, and passes over the mistakes in it.',
      ],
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
        footLead: 'It sees only the code and the notes,',
        foot: ' so it finds the reset the builder missed.',
      },
      gap: ['no shared context', 'notes', 'the code at one commit'],
    },
    how: {
      nav: 'How it works',
      eyebrow: 'How it works',
      heading: 'From issue to pull request in three steps.',
      steps: [
        {
          title: 'The person asks for the work.',
          text: [
            'Ask as you would ask a colleague. Before they start, the agents ask in one batch what only the person can decide.',
            'They make the smaller decisions themselves and record why. The person can change any of them later.',
          ],
        },
        {
          title: 'Separate agents plan, build and review.',
          text: [
            'Each starts fresh from the previous step’s notes. No agent reviews its own work.',
          ],
        },
        {
          title: 'An agent that took no part makes the final check.',
          text: [
            'It checks the code against the issue and the notes. The result shows as a check on the pull request.',
          ],
        },
      ],
      principlesLink: 'The principles behind the steps',
      invariantsLink: 'The rules every run keeps',
    },
    records: {
      nav: 'Records',
      eyebrow: 'Records and docs',
      heading: 'Records for AI, documents for people.',
      text: [
        [{ method: 'acronym' }, ' separates the place AI reads from the place people read.'],
        [
          'While they work, the agents write what they pass on to each other in ',
          { code: 'agentory/' },
          '. People read the finished documents in ',
          { code: 'docs/' },
          '.',
        ],
        [
          'After a release, a step called settle clears the records. Decisions worth keeping move to ',
          { code: 'docs/' },
          ', and the rest is deleted.',
        ],
      ],
      specLink: 'More on the settle',
      ai: {
        folder: 'agentory/',
        rows: [
          { label: 'Read by', value: 'AI' },
          { label: 'Holds', value: 'The design, build notes, review findings and the final check' },
          { label: 'Kept', value: 'Until the settle' },
        ],
      },
      step: 'settle',
      people: {
        folder: 'docs/',
        rows: [
          { label: 'Read by', value: 'People' },
          { label: 'Holds', value: 'The rules and decisions in force now' },
          { label: 'Kept', value: 'For good' },
        ],
      },
      note: ['These are the folder names ', { product: 'agentic' }, ' uses. Other products may use different ones.'],
    },
    commit: {
      nav: 'What a check covers',
      eyebrow: 'What a check covers',
      heading: 'A check covers only the code it checked.',
      text: [
        'The final check reads the code as it stands when the work is done. If the code changes after that, the check turns red again.',
        'A passing check means the code about to be merged was checked.',
      ],
      note: {
        before: 'A passing check does not mean no bugs. Untested code can still hide them, and ',
        link: 'the specification',
        after: ' lists what the check does not cover.',
      },
      specLink: 'What each state means',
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
          line: 'It checked the commit at the tip of the branch, which is the code about to be merged.',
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
      heading: 'Using AI well is a skill.',
      text: [
        'The same AI gives different people different results. To steer it where they want, the person has to keep learning.',
        'The person has to say clearly what they want, and judge whether the result is right.',
        'The final decision and the release always stay with the person.',
      ],
      specLink: 'More on the person’s part',
    },
    products: {
      nav: 'Products',
      eyebrow: 'Products',
      heading: 'Where it is used',
      lines: {
        agentic: 'A Claude Code plugin. Give a session an issue and it runs every step.',
        Owlery: 'A desktop app. It runs the agents in the background and shows each issue’s progress in an inbox.',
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
            'No. What keeps the agents apart is that each starts without the others’ context. A different model on a step helps, but is not required.',
          ],
        },
        {
          q: ['Do I install ', { method: 'acronym' }, '?'],
          a: ['No. It is a methodology, and what gets installed is a product that follows it.'],
        },
      ],
    },
    footerLine: ['Everything on this page comes from the specification of ', { method: 'acronym' }, ', written in English and in Korean.'],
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
    readSpecShort: '더 알아보기',
    readSpec: '더 알아보기',
    meta: {
      title: [{ method: 'acronym' }, ': ', { method: 'name' }],
      description: 'AI가 쓰는 코드를 사람이 하나하나 리뷰하기는 어렵습니다. 에이전트의 결과물은 다른 에이전트가 검토합니다.',
    },
    hero: {
      text: [
        ['AI가 쓰는 코드를 사람이 하나하나 리뷰하기는 어렵습니다.'],
        [{ method: 'acronym' }, '에서는 에이전트의 결과물을 다른 에이전트가 검토합니다.'],
      ],
      under: ['현재 ', { product: 'agentic' }, '과 ', { product: 'Owlery' }, '에서 사용할 수 있습니다.'],
      card: {
        alt: `작업이 끝난 PR입니다. 각자 새로 시작한 에이전트 4개가 이슈 #42를 설계, 구현, 리뷰, 확인했고, 마지막 확인은 커밋 ${hash}에서 통과했습니다.`,
        top: 'pull request #43',
        branch: 'feat/42-add-rate-limit → main',
        title: 'feat: rate-limit the public API per key',
        number: '#43',
        sub: 'Closes #42 · 리뷰 2번',
        outsetHead: '시작할 때',
        you: '나',
        outset: '작업 요청',
        outsetAfter: '시작 전에 질문 2개에 답함',
        sessionsHead: '에이전트 4개, 각자 새로 시작',
        sessions: [
          { role: '설계', did: '변경 설계', not: '코드는 안 씀', id: '에이전트 1' },
          { role: '구현', did: '코드 작성', not: '리뷰는 안 함', id: '에이전트 2' },
          { role: '리뷰', did: 'diff 리뷰 2번', not: '코드는 안 고침', id: '에이전트 3' },
          { role: '확인', did: '마지막 커밋 확인', not: '작업엔 안 낌', id: '에이전트 4' },
        ],
        checksHead: '체크',
        checks: [
          { name: '테스트·빌드', state: `${hash}에서 통과` },
          { name: '독립 확인', state: `${hash}에서 통과`, key: true },
        ],
        merge: 'Merge pull request',
        mine: '머지만 남음',
      },
    },
    problem: {
      eyebrow: '문제',
      heading: '스스로 하는 리뷰의 한계',
      text: [
        'AI는 자신의 코드를 리뷰할 때 이미 사용한 컨텍스트를 기반으로 판단하려 합니다.\n처음 정한 것을 관성적으로 따라가고, 그 안의 실수는 그냥 지나칩니다.',
      ],
      specLink: '다른 방식과 무엇이 다른지 자세히 보기',
      one: {
        title: '같은 에이전트가 검토',
        chip: '스스로 통과',
        boxes: [
          {
            cap: ['컨텍스트 하나', '코드를 쓴 쪽'],
            items: [
              { before: '키를 ', code: 'rl:{apiKey}', after: '로 정함' },
              { before: 'rate-limit.ts를 씀' },
              { before: '줄마다 왜 그렇게 썼는지 기억함' },
              { before: '자기 결과를 다시 읽음…', hot: true },
            ],
            out: '“문제없어 보임. 완료.”',
            outTone: 'bad',
          },
        ],
        footLead: '한도가 리셋되지 않는데도',
        foot: ' 아무도 못 찾습니다.',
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
            out: '지적 1: 한도가 리셋되지 않음',
            outTone: 'warn',
          },
        ],
        footLead: '코드와 기록만 보기 때문에',
        foot: ' 만든 쪽이 놓친 리셋 문제를 찾아냅니다.',
      },
      gap: ['컨텍스트 공유 없음', '기록', '커밋 하나의 코드'],
    },
    how: {
      nav: '작동 방식',
      eyebrow: '작동 방식',
      heading: '이슈에서 PR까지 세 단계',
      steps: [
        {
          title: '사람이 작업을 요청합니다.',
          text: [
            '동료에게 부탁하듯 적으면 됩니다.\n사람이 정해야 할 것은 에이전트가 시작 전에 한 번에 묻습니다.',
            '작은 결정은 에이전트가 내리고 이유를 남깁니다.\n마음에 들지 않으면 나중에 바꿀 수 있습니다.',
          ],
        },
        {
          title: '설계, 구현, 리뷰를 서로 다른 에이전트가 맡습니다.',
          text: [
            '각자 앞 단계의 기록만 받아 새로 시작합니다.\n자기 작업을 스스로 리뷰하는 일은 없습니다.',
          ],
        },
        {
          title: '작업에 참여하지 않은 에이전트가 최종 확인합니다.',
          text: [
            '코드가 이슈와 기록에 맞는지 봅니다.\n결과는 PR의 체크로 남깁니다.',
          ],
        },
      ],
      principlesLink: '단계 뒤에 있는 원칙',
      invariantsLink: '어떤 실행도 지키는 규칙',
    },
    records: {
      nav: '기록과 문서',
      eyebrow: '기록과 문서',
      heading: 'AI가 읽는 기록, 사람이 읽는 문서',
      text: [
        [{ method: 'acronym' }, '는 AI가 읽는 곳과 사람이 읽는 곳을 나눠서 개발합니다.'],
        [
          'AI는 작업하면서 주고받는 내용을 ',
          { code: 'agentory/' },
          '에 적습니다.\n사람은 ',
          { code: 'docs/' },
          '에 정리된 문서를 봅니다.',
        ],
        ['릴리스가 끝나면 settle로 기록을 정리합니다.\n남길 결정은 ', { code: 'docs/' }, '로 옮기고, 나머지는 지웁니다.'],
      ],
      specLink: 'settle 자세히 보기',
      ai: {
        folder: 'agentory/',
        rows: [
          { label: '읽는 쪽', value: 'AI' },
          { label: '담는 것', value: '설계, 구현 메모, 리뷰 지적, 최종 확인' },
          { label: '남는 기간', value: 'settle 때까지' },
        ],
      },
      step: 'settle',
      people: {
        folder: 'docs/',
        rows: [
          { label: '읽는 쪽', value: '사람' },
          { label: '담는 것', value: '지금 지키는 규칙과 결정' },
          { label: '남는 기간', value: '계속' },
        ],
      },
      note: [{ product: 'agentic' }, ' 기준 폴더 이름입니다. 제품마다 다를 수 있습니다.'],
    },
    commit: {
      nav: '체크의 범위',
      eyebrow: '체크의 범위',
      heading: '확인한 코드에만 유효한 체크',
      text: [
        '마지막 확인은 작업이 모두 끝난 코드를 봅니다.\n그 뒤에 코드가 바뀌면 체크는 실패로 돌아갑니다.',
        '체크가 통과라면 지금 머지할 코드를 확인했다는 뜻입니다.',
      ],
      note: {
        before: '체크를 통과했다고 버그가 없는 것은 아닙니다. 테스트가 없는 곳의 버그는 잡지 못합니다. 확인하지 않는 범위는 ',
        link: '스펙',
        after: '에 적어 두었습니다.',
      },
      specLink: '상태별 의미 자세히 보기',
      statesLabel: '확인의 상태',
      states: [
        { name: '통과', line: '브랜치의 가장 최근 커밋을 확인했습니다.' },
        { name: '다시 실패', line: '확인한 커밋 뒤로 커밋이 올라왔습니다.' },
        { name: '통과 못 함', line: '확인하는 에이전트가 문제를 찾고 이유를 남겼습니다.' },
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
          line: '지금 머지할 브랜치의 마지막 커밋을 확인했습니다.',
          gate: '머지할 수 있음',
        },
        {
          title: '확인 · 다시 실패',
          line: `${later}이 그 뒤에 올라와서 다시 확인해야 합니다.`,
          gate: '체크 실패',
        },
        {
          title: '확인 · 통과 못 함',
          line: '확인하는 에이전트가 이유를 남겼습니다. 새 확인을 통과하기 전에는 PR이 열리지 않습니다.',
          gate: 'PR 없음',
        },
      ],
    },
    yourPart: {
      nav: '사람의 몫',
      eyebrow: '사람의 몫',
      heading: 'AI를 쓰는 사람의 실력',
      text: [
        '같은 AI를 써도 사용자에 따라 결과는 달라집니다.\nAI를 원하는 방향으로 이끌려면 사용자도 계속 공부해야 합니다.',
        '무엇을 원하는지 분명히 설명할 수 있어야 합니다.\n결과가 맞는지도 스스로 판단할 수 있어야 합니다.',
        '최종 결정과 릴리스는 언제나 사람이 합니다.',
      ],
      specLink: '사람의 몫 자세히 보기',
    },
    products: {
      nav: '제품',
      eyebrow: '제품',
      heading: '활용 사례',
      lines: {
        agentic: 'Claude Code에 설치하는 플러그인입니다. 세션에 이슈를 맡기면 모든 단계를 끝까지 진행합니다.',
        Owlery: '데스크톱 앱입니다. 에이전트를 백그라운드에서 실행하고, 이슈별 진행 상황을 인박스로 보여 줍니다.',
      },
      note: '세부 방식은 각 제품이 정합니다.',
    },
    faq: {
      nav: '자주 묻는 질문',
      eyebrow: '자주 묻는 질문',
      heading: '궁금한 점',
      items: [
        {
          q: ['에이전트마다 다른 모델을 써야 하나요?'],
          a: ['아닙니다. 서로의 컨텍스트 없이 새로 시작하는 것으로 충분합니다. 다른 모델을 쓰면 더 좋지만 필수는 아닙니다.'],
        },
        {
          q: [{ method: 'acronym' }, '를 설치하나요?'],
          a: ['아닙니다. ', { method: 'acronym' }, '는 방법론이고, 설치하는 것은 이 방법론을 따르는 제품입니다.'],
        },
      ],
    },
    footerLine: ['이 페이지의 내용은 모두 ', { method: 'acronym' }, ' 스펙을 바탕으로 합니다. 스펙은 영어와 한국어로 읽을 수 있습니다.'],
    footerSpec: '스펙',
    footerProducts: '제품',
    footerRepository: '소스',
    domain: 'iadd.akmaios.com',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundHome: '첫 페이지로 가기',
  },
};

// Where each language's home page is served.
export const homePath: Record<Lang, string> = { en: '/', ko: '/ko/' };
