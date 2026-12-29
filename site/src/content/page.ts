// What ties the landing to the specification, and nothing else of it: the
// method's name, which the hero's heading, the logo and every line of copy
// that names the method take from the specification's title (`namePart`,
// `spans`), and the heading of each section the landing links (`linkTo`).
// The headings, and the first cell of each row whose heading the landing
// links, stand here and nowhere else in the site's source. A renamed heading fails the build, naming it,
// until the text here is changed to match. So does a names row whose first
// cell changed, and a title whose acronym and name disagree.
import { ui, type Phrase } from '../i18n/ui';
import { findSection, rowOf, specHref, specOf, titleOf, type Lang, type Spec, type Title } from '../lib/spec';
import { productOf } from './products';

type Text = Record<Lang, string>;

// The heading of each section the landing links, in each language, and the
// section of the page that carries the link (`copy.md`).
export const headings = {
  // The problem.
  differs: { en: 'How AICD differs', ko: 'AICD는 무엇이 다른가' },
  // How it works.
  principles: { en: 'The principles', ko: '원칙' },
  // How it works.
  invariants: { en: 'The invariants of every workflow', ko: '모든 workflow의 불변식' },
  // The certified section's note.
  promises: { en: 'What a cleared inspection promises', ko: '합격한 검수가 약속하는 것' },
  // Your part.
  asks: { en: 'What AICD asks of the person', ko: 'AICD가 사람에게 바라는 것' },
} satisfies Record<string, Text>;

// The first cell of a row, found in any table of the file, whose heading
// the landing links. The Korean heading over the names table matches two
// headings by title, so the link finds it by the row.
export const rows = {
  // The certified section: the definitions of the states its timeline
  // shows, in the names table.
  states: { en: 'cleared, lapsed, not cleared', ko: '합격, 효력을 잃음, 합격 아님' },
  // The records and the documents: the definition of the settle, in the
  // same table.
  settle: { en: 'the settle', ko: 'settle' },
} satisfies Record<string, Text>;

// A section of the specification the landing links.
export type Link = keyof typeof headings | keyof typeof rows;

// The method's name as the specification's title writes it: its acronym,
// which the logo and the hero's heading show, and its name, which the hero's
// heading shows under the acronym, the same words in both languages.
export function namePart(lang: Lang, spec: Spec = specOf(lang)): Title {
  return titleOf(spec);
}

// A piece of a line of copy, as the page draws it: its text, and the link
// it carries where it names a product, or whether it is set as code.
export interface Span {
  text: string;
  href?: string;
  code?: boolean;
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
    if ('code' in piece) return { text: piece.code, code: true };
    const { name, href } = productOf(piece.product);
    return { text: name, href };
  });
}

// A line of copy as plain text, for a `<title>` or a meta tag.
export function textOf(lang: Lang, phrase: Phrase, spec: Spec = specOf(lang)): string {
  return spans(lang, phrase, spec)
    .map((s) => s.text)
    .join('');
}

// The link to a section of the specification the landing links, in the
// file of the page's language, at the anchor GitHub draws for its heading.
export function linkTo(lang: Lang, part: Link, spec: Spec = specOf(lang)): string {
  if (part in rows) return specHref(lang, rowOf(spec, rows[part as keyof typeof rows][lang]).anchor);
  return specHref(lang, findSection(spec, headings[part as keyof typeof headings][lang]).anchor);
}

// The page's `<title>`, which names the method as the title does, and its
// description, both the site's own copy.
export function meta(lang: Lang, spec: Spec = specOf(lang)): { title: string; description: string } {
  const { title, description } = ui[lang].meta;
  return { title: textOf(lang, title, spec), description };
}
