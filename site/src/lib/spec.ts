// Reads the specification at build time for what ties the landing to it:
// the method's name in the title, and the headings the landing links, each
// with the anchor GitHub draws for it. The landing shows no sentence of
// either file. The two files are imported relative to this module, so a
// build that cannot see `../spec/` fails with the path named.
import type { Heading, Root, RootContent, TableCell } from 'mdast';
import GithubSlugger from 'github-slugger';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import enSource from '../../../spec/aicd.md?raw';
import koSource from '../../../spec/aicd.ko.md?raw';

export type Lang = 'en' | 'ko';

export const langs: readonly Lang[] = ['en', 'ko'];

const repository = 'https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/';
const fileOf: Record<Lang, string> = { en: 'aicd.md', ko: 'aicd.ko.md' };

const leadingNumber = /^(\d+(?:\.\d+)*)\.?\s+/;

interface HeadingEntry {
  index: number;
  depth: Heading['depth'];
  title: string;
  number: string | null;
  anchor: string;
}

export interface Found {
  title: string;
  number: string | null;
  anchor: string;
  nodes: RootContent[];
}

export interface Section extends Found {
  href: string;
}

export interface Spec {
  file: string;
  tree: Root;
  headings: HeadingEntry[];
  anchors: Set<string>;
}

export function parseSpec(source: string, file: string): Spec {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(source) as Root;
  const slugger = new GithubSlugger();
  const headings: HeadingEntry[] = [];
  tree.children.forEach((node, index) => {
    if (node.type !== 'heading') return;
    const text = toString(node);
    const match = leadingNumber.exec(text);
    headings.push({
      index,
      depth: node.depth,
      title: match ? text.slice(match[0].length) : text,
      number: match ? match[1] : null,
      anchor: slugger.slug(text),
    });
  });
  // One slugger runs over every heading in order, as GitHub's does, so a
  // repeated heading gets the numbered anchor GitHub gives it.
  const anchors = new Set(headings.map((h) => h.anchor));

  return { file, tree, headings, anchors };
}

export function findSection(spec: Spec, key: string): Found {
  const matches = spec.headings.filter((h) => h.title === key);
  if (matches.length !== 1) {
    throw new Error(
      `${spec.file}: the heading "${key}" matched ${matches.length} headings, and exactly one must match`,
    );
  }
  const [heading] = matches;
  const next = spec.headings.find((h) => h.index > heading.index && h.depth <= heading.depth);
  const end = next ? next.index : spec.tree.children.length;
  return {
    title: heading.title,
    number: heading.number,
    anchor: heading.anchor,
    nodes: spec.tree.children.slice(heading.index + 1, end),
  };
}

const specs: Record<Lang, Spec> = {
  en: parseSpec(enSource, `spec/${fileOf.en}`),
  ko: parseSpec(koSource, `spec/${fileOf.ko}`),
};

// The parsed file of a language, for a reader that takes a `Spec`.
export function specOf(lang: Lang): Spec {
  return specs[lang];
}

export interface TitleWord {
  // The letters the word gives to the acronym, and the rest of it: every
  // letter of a word of two or more capitals, and the first letter of any
  // other word.
  letters: string;
  rest: string;
  // The space or hyphen that follows the word, empty after the last.
  sep: string;
}

export interface Title {
  // The text before the title's first colon.
  acronym: string;
  // The text after it.
  name: string;
  // The name split at each space and hyphen. Joining each word's three
  // parts gives the name.
  words: TitleWord[];
}

// A word of two or more letters that are all capitals.
const allCapitals = /^\p{Lu}{2,}$/u;

// The file's one depth-1 heading, cut at its first colon. The letters the
// name's words give must spell the text before the colon, so a renamed
// method fails the build until the title's acronym and name agree again.
// A word gives its first letter, except a word of two or more letters that
// are all capitals, which gives every letter, as `AI` does in
// `AI-Certified Development`.
export function titleOf(spec: Spec): Title {
  const titles = spec.headings.filter((h) => h.depth === 1);
  if (titles.length !== 1) {
    throw new Error(`${spec.file}: the file holds ${titles.length} depth-1 headings, and exactly one is needed`);
  }
  const text = titles[0].title.replace(/\s+/g, ' ').trim();
  const colon = text.indexOf(':');
  if (colon < 0) throw new Error(`${spec.file}: the title “${text}” holds no colon`);
  const acronym = text.slice(0, colon).trim();
  const name = text.slice(colon + 1).trim();
  if (!acronym || !name) {
    throw new Error(`${spec.file}: the title “${text}” is not cut into an acronym and a name at its colon`);
  }
  const words = [...name.matchAll(/([^ -]+)([ -]?)/g)].map(([, word, sep]) => {
    const letters = allCapitals.test(word) ? word : [...word][0];
    return { letters, rest: word.slice(letters.length), sep };
  });
  const initials = words.map((w) => w.letters).join('');
  if (initials !== acronym) {
    throw new Error(`${spec.file}: the initials “${initials}” of the title’s name do not spell its acronym “${acronym}”`);
  }
  return { acronym, name, words };
}

export interface Row {
  cells: TableCell[];
  // The anchor of the heading the row's table stands under.
  anchor: string;
}

// The one row, of any table in the file, whose first cell's text is
// `firstCell`. A heading cannot find the names table in Korean, where its
// heading matches another, so the row is found by its own first cell.
export function rowOf(spec: Spec, firstCell: string): Row {
  const found: Row[] = [];
  spec.tree.children.forEach((node, index) => {
    if (node.type !== 'table') return;
    const heading = spec.headings.filter((h) => h.index < index).at(-1);
    for (const row of node.children.slice(1)) {
      if (row.children[0] && plain([row.children[0]]) === firstCell) {
        found.push({ cells: row.children, anchor: heading?.anchor ?? '' });
      }
    }
  });
  if (found.length !== 1) {
    throw new Error(`${spec.file}: the row "${firstCell}" matched ${found.length} rows, and exactly one must match`);
  }
  return found[0];
}

export function specHref(lang: Lang, anchor?: string): string {
  return `${repository}${fileOf[lang]}${anchor ? `#${anchor}` : ''}`;
}

export function section(lang: Lang, key: string): Section {
  const found = findSection(specs[lang], key);
  return { ...found, href: specHref(lang, found.anchor) };
}

export function anchors(lang: Lang): Set<string> {
  return specs[lang].anchors;
}

// The text of nodes with every mark removed.
export function plain(nodes: readonly RootContent[]): string {
  return nodes.map((n) => toString(n)).join(' ').replace(/\s+/g, ' ').trim();
}
