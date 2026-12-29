import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import enSource from '../../spec/aicd.md?raw';
import koSource from '../../spec/aicd.ko.md?raw';
import { anchors, findSection, parseSpec, plain, rowOf, section, specHref, specOf, titleOf, type Lang } from '../src/lib/spec';
import { headings, linkTo, meta, namePart, rows, spans, type Link } from '../src/content/page';
import { products } from '../src/content/products';
import { ui, type Phrase } from '../src/i18n/ui';

const sources: Record<Lang, string> = { en: enSource, ko: koSource };
const files: Record<Lang, string> = { en: 'spec/aicd.md', ko: 'spec/aicd.ko.md' };
const langs: Lang[] = ['en', 'ko'];
const base = 'https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/';

// The source with the heading line that reads `heading` rewritten by `change`.
function withHeading(source: string, heading: string, change: (line: string) => string): string {
  const pattern = new RegExp(`^#+ (?:\\d+(?:\\.\\d+)*\\.? )?${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm');
  const changed = source.replace(pattern, change);
  expect(changed).not.toBe(source);
  return changed;
}

// Every string a value holds, at any depth.
function stringsOf(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(stringsOf);
  if (value && typeof value === 'object') return Object.values(value).flatMap(stringsOf);
  return [];
}

describe('a link finds its heading', () => {
  for (const lang of langs) {
    for (const [part, heading] of Object.entries(headings)) {
      it(`${part} resolves "${heading[lang]}" exactly once in the ${lang} file`, () => {
        const found = section(lang, heading[lang]);
        expect(found.title).toBe(heading[lang]);
        expect(anchors(lang).has(found.anchor)).toBe(true);
        expect(found.href).toBe(specHref(lang, found.anchor));
      });
    }
  }

  it('still resolves a heading whose number moved', () => {
    // The heading is read as the specification holds it, so the fixture
    // names no number the specification may move.
    const heading = headings.invariants.en;
    const held = findSection(parseSpec(enSource, 'spec/aicd.md'), heading);
    expect(held.number).toMatch(/^\d+$/);
    const number = String(Number(held.number) + 1);
    const moved = withHeading(enSource, heading, (line) => line.replace(`${held.number}.`, `${number}.`));
    const spec = parseSpec(moved, 'spec/aicd.md');
    const anchor = `${number}-${heading.toLowerCase().replaceAll(' ', '-')}`;
    expect(findSection(spec, heading).number).toBe(number);
    expect(linkTo('en', 'invariants', spec)).toBe(`${base}aicd.md#${anchor}`);
  });

  it('throws on a renamed heading, naming the file and the heading', () => {
    const heading = headings.asks.en;
    const renamed = withHeading(enSource, heading, (line) => `${line} again`);
    expect(() => linkTo('en', 'asks', parseSpec(renamed, 'spec/aicd.md'))).toThrow(
      `spec/aicd.md: the heading "${heading}" matched 0 headings, and exactly one must match`,
    );
  });

  it('throws on a heading that matches twice, naming the count', () => {
    const heading = headings.principles.ko;
    const twice = `${koSource}\n\n## 9. ${heading}\n`;
    expect(() => linkTo('ko', 'principles', parseSpec(twice, 'spec/aicd.ko.md'))).toThrow(
      `spec/aicd.ko.md: the heading "${heading}" matched 2 headings, and exactly one must match`,
    );
  });

  it('takes the nodes up to the next heading of the same or a higher level', () => {
    const spec = parseSpec('# T\n\n## 1. A\n\nOne.\n\n### B\n\nTwo.\n\n## 2. C\n\nThree.\n', 'spec/aicd.md');
    const a = findSection(spec, 'A').nodes;
    expect(a.map((n) => n.type)).toEqual(['paragraph', 'heading', 'paragraph']);
    expect(findSection(spec, 'B').nodes.map((n) => plain([n]))).toEqual(['Two.']);
  });

  it('gives a sub-heading no number', () => {
    const spec = parseSpec('# T\n\n## 1. A\n\n### B\n', 'spec/aicd.md');
    expect(findSection(spec, 'A').number).toBe('1');
    expect(findSection(spec, 'B').number).toBeNull();
  });
});

describe('the anchors are the specification’s own', () => {
  for (const lang of langs) {
    it(`every in-file link of the ${lang} file names an anchor the reader computes`, () => {
      const targets = [...sources[lang].matchAll(/\]\(#([^)\s]+)\)/g)].map((m) => m[1]);
      expect(targets.length).toBeGreaterThan(0);
      const known = anchors(lang);
      expect(targets.filter((t) => !known.has(t))).toEqual([]);
    });
  }

  it('numbers a repeated heading’s anchor by its order in the file, as GitHub does', () => {
    const spec = parseSpec('# T\n\n## Notes\n\n### Notes\n\n## Other\n', 'spec/aicd.md');
    expect([...spec.anchors]).toEqual(['t', 'notes', 'notes-1', 'other']);
  });

  it('builds the href to the file of the page’s language', () => {
    expect(specHref('en')).toBe(`${base}aicd.md`);
    expect(specHref('ko', '1-aicd란')).toBe(`${base}aicd.ko.md#1-aicd란`);
  });
});

describe('the title', () => {
  const fixture = (source: string) => parseSpec(source, 'spec/aicd.md');

  it('cuts the one depth-1 heading at its first colon and splits the name at each space and hyphen', () => {
    const title = titleOf(fixture('# AICD: AI-Certified Development\n\n## P\n'));
    expect(title.acronym).toBe('AICD');
    expect(title.name).toBe('AI-Certified Development');
    expect(title.words).toEqual([
      { letters: 'AI', rest: '', sep: '-' },
      { letters: 'C', rest: 'ertified', sep: ' ' },
      { letters: 'D', rest: 'evelopment', sep: '' },
    ]);
    expect(title.words.map((w) => w.letters + w.rest + w.sep).join('')).toBe(title.name);
  });

  it('reads every letter of a word of two or more capitals, and the first letter of any other word', () => {
    expect(titleOf(fixture('# ABCD: Another BC Discipline\n')).acronym).toBe('ABCD');
    // A word that holds a lower-case letter gives its first letter alone,
    // wherever its capitals stand.
    expect(titleOf(fixture('# GW: GitHub Workflow\n')).acronym).toBe('GW');
    expect(titleOf(fixture('# MPS: Many PCs Sold\n')).acronym).toBe('MPS');
    expect(titleOf(fixture('# AiS: An iOS Store\n')).acronym).toBe('AiS');
  });

  it('throws where the file holds no depth-1 heading, or more than one, naming the file', () => {
    expect(() => titleOf(fixture('## P\n'))).toThrow('spec/aicd.md: the file holds 0 depth-1 headings, and exactly one is needed');
    expect(() => titleOf(fixture('# A: Aa\n\n# B: Bb\n'))).toThrow(
      'spec/aicd.md: the file holds 2 depth-1 headings, and exactly one is needed',
    );
  });

  it('throws where the title holds no colon, or nothing on one side of it', () => {
    expect(() => titleOf(fixture('# AICD AI-Certified Development\n'))).toThrow(
      'spec/aicd.md: the title “AICD AI-Certified Development” holds no colon',
    );
    expect(() => titleOf(fixture('# AICD:\n'))).toThrow('spec/aicd.md: the title “AICD:” is not cut into an acronym and a name at its colon');
  });

  it('throws where the letters of the name do not spell the text before the colon, naming both spellings', () => {
    expect(() => titleOf(fixture('# AICD: AI-Certified Delivery Pipeline\n'))).toThrow(
      'spec/aicd.md: the initials “AICDP” of the title’s name do not spell its acronym “AICD”',
    );
    // A word of capitals gives every letter, never its first alone.
    expect(() => titleOf(fixture('# ACD: AI-Certified Development\n'))).toThrow(
      'spec/aicd.md: the initials “AICD” of the title’s name do not spell its acronym “ACD”',
    );
    // The method's former name reads IAIDD by this rule.
    expect(() => titleOf(fixture('# ABCD: Independent AI-Driven Development\n'))).toThrow(
      'spec/aicd.md: the initials “IAIDD” of the title’s name do not spell its acronym “ABCD”',
    );
  });

  for (const lang of langs) {
    it(`reads the ${lang} title through the name part, in English`, () => {
      const { name, words, acronym } = namePart(lang);
      expect(acronym).toBe('AICD');
      expect(name).toBe('AI-Certified Development');
      expect(words.map((w) => w.letters).join('')).toBe(acronym);
    });
  }
});

describe('the method’s name and the products in a line of copy', () => {
  const line: Phrase = ['Read ', { method: 'acronym' }, ' (', { method: 'name' }, '), run by ', { product: 'Owlery' }, '.'];

  for (const lang of langs) {
    it(`fills the ${lang} line with the acronym and the name of the title, and links each product`, () => {
      const { acronym, name } = titleOf(specOf(lang));
      expect(spans(lang, line)).toEqual([
        { text: 'Read ' },
        { text: acronym },
        { text: ' (' },
        { text: name },
        { text: '), run by ' },
        { text: 'Owlery', href: 'https://github.com/MichaelYcJo/owlery' },
        { text: '.' },
      ]);
    });
  }

  it('takes a renamed method from the title, with no edit of the line', () => {
    const renamed = parseSpec(enSource.replace(/^# .*$/m, '# ABCD: Another Bright Coding Discipline'), 'spec/aicd.md');
    expect(spans('en', line, renamed).slice(1, 4).map((s) => s.text)).toEqual(['ABCD', ' (', 'Another Bright Coding Discipline']);
  });

  it('fails a line where the title’s letters do not spell its acronym, naming both spellings', () => {
    const wrong = parseSpec(enSource.replace(/^# .*$/m, '# ABCD: AI-Certified Development'), 'spec/aicd.md');
    expect(() => spans('en', line, wrong)).toThrow(
      'spec/aicd.md: the initials “AICD” of the title’s name do not spell its acronym “ABCD”',
    );
  });

  for (const lang of langs) {
    it(`names each product once in the ${lang} hero’s line under the buttons, linked to its repository`, () => {
      const named = spans(lang, ui[lang].hero.under).filter((s) => s.href);
      expect(named).toEqual(products.map((p) => ({ text: p.name, href: p.href })));
    });

    it(`names the method in the ${lang} hero’s text by the title’s acronym`, () => {
      const pieces = ui[lang].hero.text.flat().filter((p) => typeof p !== 'string');
      expect(pieces).toEqual([{ method: 'acronym' }]);
    });

    // H3 of the frame: a renamed title renames the method everywhere on the
    // landing with no edit of `ui.ts`, because no string there writes it.
    it(`writes the method’s acronym and name in no ${lang} string of the copy`, () => {
      const { acronym, name } = titleOf(specOf(lang));
      const strings = stringsOf(ui[lang]);
      expect(strings.length).toBeGreaterThan(50);
      expect(strings.filter((s) => s.includes(acronym) || s.includes(name))).toEqual([]);
    });

    // H3 of the frame for the markup: the logo, and any other part a page
    // draws, takes the name from the title, so no line of a component, a
    // layout or a page writes it outside a comment. A comment in those files
    // opens its line with `//`, `/*` or `*`.
    it(`writes the method’s ${lang} acronym and name in no line of the markup`, () => {
      const { acronym, name } = titleOf(specOf(lang));
      const src = fileURLToPath(new URL('../src/', import.meta.url));
      const filesOf = (dir: string): string[] =>
        readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? filesOf(join(dir, e.name)) : /\.(astro|tsx|ts)$/.test(e.name) ? [join(dir, e.name)] : [],
        );
      const files = ['components', 'layouts', 'pages'].flatMap((d) => filesOf(join(src, d)));
      expect(files.some((f) => f.endsWith('Logo.astro'))).toBe(true);
      const hits = files.flatMap((f) =>
        readFileSync(f, 'utf8')
          .split('\n')
          .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line))
          .filter((line) => line.includes(acronym) || line.includes(name))
          .map((line) => `${f}: ${line.trim()}`),
      );
      expect(hits).toEqual([]);
    });

    it(`fills the ${lang} page’s title from the specification’s title, and gives the description as the copy writes it`, () => {
      const { acronym, name } = titleOf(specOf(lang));
      const { title, description } = meta(lang);
      expect(title).toBe(`${acronym}: ${name}`);
      expect(description).toBe(ui[lang].meta.description);
      const renamed = parseSpec(sources[lang].replace(/^# .*$/m, '# ABCD: Another Bright Coding Discipline'), files[lang]);
      expect(meta(lang, renamed).title).toBe('ABCD: Another Bright Coding Discipline');
    });
  }
});

describe('the links the landing carries', () => {
  const parts = [...Object.keys(headings), ...Object.keys(rows)] as Link[];

  for (const lang of langs) {
    for (const part of parts) {
      it(`links ${part} in the ${lang} file at the anchor of its heading`, () => {
        const anchor =
          part in rows
            ? rowOf(specOf(lang), rows[part as keyof typeof rows][lang]).anchor
            : section(lang, headings[part as keyof typeof headings][lang]).anchor;
        expect(anchors(lang).has(anchor)).toBe(true);
        expect(linkTo(lang, part)).toBe(`${base}${files[lang].replace('spec/', '')}#${anchor}`);
      });
    }
  }

  it('links the states’ definitions at the heading over the names table, found by the row', () => {
    expect(linkTo('en', 'states')).toBe(`${base}aicd.md#the-names`);
    expect(linkTo('ko', 'states')).toBe(`${base}aicd.ko.md#이름`);
  });

  for (const lang of langs) {
    it(`fails the ${lang} link to the states where the names row’s first cell changes`, () => {
      const changed = sources[lang].replace(`| ${rows.states[lang]} |`, `| ${rows.states[lang]}, more |`);
      expect(changed).not.toBe(sources[lang]);
      expect(() => linkTo(lang, 'states', parseSpec(changed, files[lang]))).toThrow(
        `${files[lang]}: the row "${rows.states[lang]}" matched 0 rows, and exactly one must match`,
      );
    });
  }
});

describe('the names row', () => {
  const table = (rows: string) => `# T\n\n## 7. N\n\n### The names\n\n| Name | Meaning |\n|---|---|\n${rows}\n`;

  it('finds the one row of any table whose first cell reads the text, and the anchor of the heading it stands under', () => {
    const spec = parseSpec(table('| a, b | x |\n| a | *One*: the first |'), 'spec/aicd.md');
    const row = rowOf(spec, 'a');
    expect(row.cells.map((c) => plain([{ type: 'paragraph', children: c.children }]))).toEqual(['a', 'One: the first']);
    expect(row.anchor).toBe('the-names');
  });

  it('throws where the row matches other than once, naming the file, the row and the count', () => {
    const spec = parseSpec(table('| a | x |\n| a | y |'), 'spec/aicd.md');
    expect(() => rowOf(spec, 'a')).toThrow('spec/aicd.md: the row "a" matched 2 rows, and exactly one must match');
    expect(() => rowOf(spec, 'b')).toThrow('spec/aicd.md: the row "b" matched 0 rows, and exactly one must match');
    // A header is not a row.
    expect(() => rowOf(spec, 'Name')).toThrow('spec/aicd.md: the row "Name" matched 0 rows, and exactly one must match');
  });
});

describe('the timeline', () => {
  for (const lang of langs) {
    it(`gives each ${lang} state its own verdict, and each commit of the graph a chip or none for each state`, () => {
      const copy = ui[lang].commit;
      expect(copy.states).toHaveLength(3);
      expect(copy.verdicts).toHaveLength(copy.states.length);
      for (const c of copy.commits) expect(c.chips).toHaveLength(copy.states.length);
    });
  }
});

describe('the English copy', () => {
  // The English page writes plain declaratives with no contraction, as method
  // pages do (`copy.md`). The case refuses the contractions of not, are, have, will, would and am, and a pronoun's 's (it, that, there, what, here, where, how, who, he, she, let);
  // a possessive such as "the person’s" passes.
  it('uses no contraction', () => {
    const strings = stringsOf(ui.en);
    expect(strings.length).toBeGreaterThan(100);
    expect(strings.filter((s) => /\w[’'](t|re|ve|ll|d|m)\b|\b(it|that|there|what|here|where|how|who|he|she|let)[’']s\b/i.test(s))).toEqual([]);
  });
});

describe('the Korean copy', () => {
  // The Korean page addresses the reader without a pronoun, or as 사람, as
  // the specification writes, and never as 당신 (`copy.md`).
  it('addresses the reader without 당신', () => {
    const strings = stringsOf(ui.ko);
    expect(strings.length).toBeGreaterThan(100);
    expect(strings.filter((s) => s.includes('당신'))).toEqual([]);
  });

  // The Korean page is written in 합니다체, as method pages in Korean are
  // (`copy.md`), so no sentence of it ends in a 해요체 ending; a question may
  // end in -나요, and a label inside a picture may be a noun phrase.
  // A section's heading is a noun phrase or a short question, as method pages
  // in Korean head their sections, so none ends in a full stop.
  it('heads each section with a noun phrase or a question', () => {
    const k = ui.ko;
    const headings = [k.problem.heading, k.how.heading, k.records.heading, k.commit.heading, k.yourPart.heading, k.products.heading, k.faq.heading];
    expect(headings.filter((h) => /[.다요]$/.test(h))).toEqual([]);
  });

  it('writes in 합니다체, with no 해요체 ending, the hero’s mock included', () => {
    const strings = stringsOf(ui.ko);
    expect(stringsOf(ui.ko.hero.card).every((s) => strings.includes(s))).toBe(true);
    expect(strings.filter((s) => /(?<!나)요(?=[.,?!\s”')]|$)/.test(s))).toEqual([]);
    expect(strings.filter((s) => /니다(?=[.\s”]|$)/.test(s)).length).toBeGreaterThan(20);
  });
});
