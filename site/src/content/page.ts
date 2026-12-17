// What each part of the page reads from the specification. The heading
// each part reads, and the first cell of the row One commit reads, stand
// here and nowhere else in the site's source. A renamed heading fails the
// build, naming it, until the text here is changed to match. So does a part
// whose pick keeps nothing, naming the part, and a names row whose first
// cell changed. A line of copy that names the method takes the name from
// the specification's title here (`spans`).
import type { Paragraph, Table } from 'mdast';
import type { Phrase } from '../i18n/ui';
import {
  findSection,
  itemsOf,
  plain,
  productsOf,
  rowOf,
  specHref,
  specOf,
  statesOf,
  tableOf,
  titleOf,
  type Item,
  type Title,
  type Lang,
  type Product,
  type Section,
  type Spec,
  type State,
} from '../lib/spec';
import { productOf } from './products';

type Text = Record<Lang, string>;

// The heading each part reads, in each language.
export const headings = {
  // The footer, and the page's title and description.
  line: { en: 'What IADD is', ko: 'IADD란' },
  // How it works links it, and the invariants section reads it.
  invariants: { en: 'The invariants of every workflow', ko: '모든 workflow의 불변식' },
  // The products section, the final call to action and the footer.
  products: { en: 'Products', ko: '제품' },
  // Your part: the sub-section it restates in own copy and links.
  asks: { en: 'What IADD asks of the person', ko: 'IADD가 사람에게 바라는 것' },
  // The problem links it, and How IADD differs reads its table and the
  // paragraph before it.
  differs: { en: 'How IADD differs', ko: 'IADD는 무엇이 다른가' },
  // The FAQ: the answer on what a cleared inspection means links it.
  promises: { en: 'What a cleared inspection promises', ko: '합격한 검수가 약속하는 것' },
  // How it works links it, and the principles section reads it.
  principles: { en: 'The principles', ko: '원칙' },
} satisfies Record<string, Text>;

// The first cell of a row a part reads, found in any table of the file.
export const rows = {
  // One commit: the three states of an inspection, in the names table.
  states: { en: 'cleared, lapsed, not cleared', ko: '합격, 효력을 잃음, 합격 아님' },
} satisfies Record<string, Text>;

function located(spec: Spec, lang: Lang, heading: string): Section {
  const found = findSection(spec, heading);
  return { ...found, href: specHref(lang, found.anchor) };
}

// A part's pick, refused where it keeps nothing.
function kept<T>(spec: Spec, part: string, heading: string, picked: T[]): T[] {
  if (picked.length === 0) {
    throw new Error(`${spec.file}: the part "${part}" keeps no node of the section "${heading}"`);
  }
  return picked;
}

export interface LinePart {
  section: Section;
  // The first paragraph, as the footer shows it and the meta description.
  text: string;
  // The bold lead, without its full stop, as the page's title.
  lead: string;
}

// The first paragraph of *What IADD is*, the line the footer, and the
// page's title and description read.
export function linePart(lang: Lang, spec: Spec = specOf(lang)): LinePart {
  const heading = headings.line[lang];
  const section = located(spec, lang, heading);
  const [paragraph] = kept(
    spec,
    'line',
    heading,
    section.nodes.filter((n): n is Paragraph => n.type === 'paragraph').slice(0, 1),
  );
  const strong = paragraph.children.find((n) => n.type === 'strong');
  const text = plain([paragraph]);
  return {
    section,
    text,
    lead: (strong ? plain([strong]) : text).replace(/\.$/, ''),
  };
}

// The method's name as the specification's title writes it: its acronym,
// which the logo shows, and its name, the same words in both languages.
export function namePart(lang: Lang, spec: Spec = specOf(lang)): Title {
  return titleOf(spec);
}

// A piece of a line of copy, as the page draws it: its text, and the link
// it carries where it names a product.
export interface Span {
  text: string;
  href?: string;
}

// A line of copy with each piece filled: the method's acronym or name from
// the specification's title, and a product's name with its repository from
// `products.ts`. A renamed method reaches every such line with no edit of
// `ui.ts`, and a title whose acronym and name disagree fails the build in
// `titleOf`.
export function spans(lang: Lang, phrase: Phrase, spec: Spec = specOf(lang)): Span[] {
  const title = titleOf(spec);
  return phrase.map((piece) => {
    if (typeof piece === 'string') return { text: piece };
    if ('method' in piece) return { text: title[piece.method] };
    const { name, href } = productOf(piece.product);
    return { text: name, href };
  });
}

// The link to the section of the specification a heading of `headings`
// names, in the file of the page's language, at the anchor GitHub draws for
// it.
export function linkTo(lang: Lang, part: keyof typeof headings, spec: Spec = specOf(lang)): string {
  return located(spec, lang, headings[part][lang]).href;
}

export interface ListPart {
  section: Section;
  items: Item[];
}

// The items of a section's ordered list, each with its lead and the first
// sentence after it. An item that holds no sentence after its lead fails
// the build, naming the part and the item.
function listPart(lang: Lang, spec: Spec, part: 'invariants' | 'principles'): ListPart {
  const section = located(spec, lang, headings[part][lang]);
  const items = itemsOf(section.nodes, spec.file);
  for (const item of items) {
    if (item.first.length === 0) {
      throw new Error(`${spec.file}: item ${item.n} of the part "${part}" holds no sentence after its lead`);
    }
  }
  return { section, items };
}

// The invariants, each its lead and its first sentence.
export function invariantsPart(lang: Lang, spec: Spec = specOf(lang)): ListPart {
  return listPart(lang, spec, 'invariants');
}

// The principles, each its lead and its first sentence.
export function principlesPart(lang: Lang, spec: Spec = specOf(lang)): ListPart {
  return listPart(lang, spec, 'principles');
}

// Your part: the sub-section of *Why* on what IADD asks of the person,
// which the section links. The section's text is own copy, so the part
// reads the heading for the link's anchor alone.
export function asksPart(lang: Lang, spec: Spec = specOf(lang)): { section: Section } {
  return { section: located(spec, lang, headings.asks[lang]) };
}

// The FAQ: the sub-section of the invariants on what a cleared inspection
// promises, which one answer links in place of listing what it leaves out.
export function promisesPart(lang: Lang, spec: Spec = specOf(lang)): { section: Section } {
  return { section: located(spec, lang, headings.promises[lang]) };
}

export interface DiffersPart {
  section: Section;
  table: Table;
  // The paragraphs that stand before the table.
  note: Paragraph[];
}

// *How IADD differs*: its table, and the paragraph before it.
export function differsPart(lang: Lang, spec: Spec = specOf(lang)): DiffersPart {
  const heading = headings.differs[lang];
  const section = located(spec, lang, heading);
  const { table } = tableOf(section.nodes, spec.file);
  const before = section.nodes.slice(0, section.nodes.indexOf(table));
  const note = kept(
    spec,
    'differs',
    heading,
    before.filter((n): n is Paragraph => n.type === 'paragraph'),
  );
  return { section, table, note };
}

export interface StatesPart {
  // The link to the heading the names table stands under.
  href: string;
  states: State[];
}

// One commit: the three states of an inspection, read from the names row
// whose first cell `rows.states` names, in that row's order.
export function statesPart(lang: Lang, spec: Spec = specOf(lang)): StatesPart {
  const row = rowOf(spec, rows.states[lang]);
  const cell = row.cells[1];
  if (!cell) throw new Error(`${spec.file}: the row "${rows.states[lang]}" holds no cell after its first`);
  return { href: specHref(lang, row.anchor), states: statesOf(cell, spec.file) };
}

export interface ProductsPart {
  section: Section;
  products: Product[];
}

// The rows of *Products*' table.
export function productsPart(lang: Lang, spec: Spec = specOf(lang)): ProductsPart {
  const heading = headings.products[lang];
  const section = located(spec, lang, heading);
  return { section, products: kept(spec, 'products', heading, productsOf(section.nodes, spec.file)) };
}

// The page's `<title>` is the line's bold lead, and its description the
// whole first paragraph, both as plain text.
export function meta(lang: Lang): { title: string; description: string } {
  const { lead, text } = linePart(lang);
  return { title: lead, description: text };
}
