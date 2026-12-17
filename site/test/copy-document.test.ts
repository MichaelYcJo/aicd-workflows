// The document that says how the landing's copy is written, `copy.md`, and
// the README's link to it, which a person who changes the copy follows first.
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Link, Paragraph, Root } from 'mdast';
import { toString } from 'mdast-util-to-string';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { describe, expect, it } from 'vitest';

const site = fileURLToPath(new URL('..', import.meta.url));
const document = join(site, 'copy.md');

// Each paragraph of the README that holds a link to `copy.md`, with the
// link's target read relative to the README's directory.
function paragraphsLinkingTheDocument(readme: string): string[] {
  const tree = unified().use(remarkParse).parse(readme) as Root;
  const found: string[] = [];
  visit(tree, 'paragraph', (paragraph: Paragraph) => {
    let links = false;
    visit(paragraph, 'link', (link: Link) => {
      if (!/^[a-z]+:/i.test(link.url) && resolve(site, link.url.split('#')[0]) === document) links = true;
    });
    if (links) found.push(toString(paragraph));
  });
  return found;
}

describe('the copy document', () => {
  it('is linked from the README, in a sentence that says to read it first, and stands at the link', () => {
    const readme = readFileSync(join(site, 'README.md'), 'utf8');
    const paragraphs = paragraphsLinkingTheDocument(readme);
    expect(paragraphs).toHaveLength(1);
    expect(paragraphs[0]).toMatch(/changes the landing's copy reads copy\.md first/);
    expect(existsSync(document)).toBe(true);
    expect(readFileSync(document, 'utf8')).toMatch(/^# How the landing is written\n/);
  });
});
