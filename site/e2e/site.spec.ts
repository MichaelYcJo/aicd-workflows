import { readFileSync } from 'node:fs';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { products } from '../src/content/products';
import { ui, type Phrase } from '../src/i18n/ui';
import type { Lang } from '../src/lib/spec';
import { copies, minWords, sentences } from '../test/copied';

const site = 'https://iadd.akmaios.com';

const pages = [
  { path: '/', lang: 'en', other: '/ko/', otherLang: 'ko', spec: 'aicd.md' },
  { path: '/ko/', lang: 'ko', other: '/', otherLang: 'en', spec: 'aicd.ko.md' },
];

const sourceOf = (file: string) => readFileSync(new URL(`../../spec/${file}`, import.meta.url), 'utf8');

// The method's acronym and name as the specification file's title writes
// them: the text before and after the colon of its one depth-1 heading,
// read from the tree.
function titleOf(file: string): { acronym: string; name: string } {
  const title = /^# ([^:\n]+):([^\n]+)$/m.exec(sourceOf(file));
  expect(title, `the title of spec/${file}`).not.toBeNull();
  return { acronym: title![1].trim(), name: title![2].trim() };
}
const acronymOf = (file: string) => titleOf(file).acronym;

// A line of copy as the page draws its text, the method's name read from
// the specification file's title.
const drawn = (phrase: Phrase, file: string) =>
  phrase
    .map((piece) => {
      if (typeof piece === 'string') return piece;
      if ('method' in piece) return titleOf(file)[piece.method];
      return 'code' in piece ? piece.code : piece.product;
    })
    .join('');

// Every sentence of both specification files, cut by the copied-sentence
// guard's own rule, less a run that holds fewer than its three words once a
// word with no letter or digit is left out. The guard counts as a word the
// dot that stands between the two names of the specification's line of
// language links, and the footer's last line draws the same two names
// around the same dot as the links to the two pages.
const specSentences = [...sentences(sourceOf('aicd.md')), ...sentences(sourceOf('aicd.ko.md'))].filter(
  (s) => s.split(' ').filter((word) => /[\p{L}\p{N}]/u.test(word)).length >= minWords,
);

// A link to a section of the specification file of the page's language.
const specLink = (file: string) => new RegExp(`/spec/${file.replaceAll('.', '\\.')}#.+$`);

// Every element whose box ends past the viewport's right edge, leaving out
// what stands inside a `pre`, which scrolls inside itself.
async function pastRightEdge(page: Page): Promise<string[]> {
  await page.$$eval('details', (all) => all.forEach((d) => ((d as HTMLDetailsElement).open = true)));
  return page.evaluate(() => {
    const edge = document.documentElement.clientWidth;
    return [...document.body.querySelectorAll('*')]
      .filter((el) => !el.parentElement?.closest('pre'))
      .filter((el) => el.getBoundingClientRect().right > edge + 0.5)
      .map((el) => `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}.${el.className} ends at ${Math.round(el.getBoundingClientRect().right)}px`);
  });
}

// One commit: brings its graph into view, which hydrates the island, and
// waits for it.
const stateButtons = (page: Page) => page.locator('#commit .sbtn');
async function showCommit(page: Page) {
  await page.locator('#commit .graph').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('#commit astro-island[ssr]'));
}

// Each paragraph draws the line breaks its string holds. `toHaveText` reads
// a line break as a space, so this reads the text as it is drawn.
async function expectLineBreaks(paragraphs: Locator, text: string[]) {
  expect(await paragraphs.evaluateAll((all) => all.map((p) => (p as HTMLElement).innerText))).toEqual(text);
}

// The parts of a section that the layout's script reveals as each scrolls
// into view.
const revealed = (page: Page) => page.locator('.rv');

for (const p of pages) {
  test(`${p.path} declares lang ${p.lang}, its canonical URL and its other language`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}${p.path}`);
    await expect(page.locator(`link[rel="alternate"][hreflang="${p.otherLang}"]`)).toHaveAttribute(
      'href',
      `${site}${p.other}`,
    );
  });

  test(`the language switch on ${p.path} leads to ${p.other}, and marks ${p.path} as current`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator('.lang [aria-current="page"]')).toHaveAttribute('href', p.path);
    await page.locator('[data-lang-switch]').click();
    await expect(page).toHaveURL(p.other);
    await expect(page.locator('html')).toHaveAttribute('lang', p.otherLang);
  });

  for (const width of [320, 390, 480]) {
    test(`nothing on ${p.path} ends past the right edge at ${width}px, with each state selected in turn`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(p.path);
      expect(await pastRightEdge(page)).toEqual([]);
      await showCommit(page);
      const states = await stateButtons(page).count();
      expect(states).toBeGreaterThan(1);
      for (let k = 0; k < states; k++) {
        await stateButtons(page).nth(k).click();
        await expect(stateButtons(page).nth(k)).toHaveAttribute('aria-pressed', 'true');
        expect(await pastRightEdge(page), `state ${k + 1}`).toEqual([]);
      }
    });
  }

  test(`no request from ${p.path} leaves the site's origin`, async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const elsewhere: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol !== 'data:' && url.origin !== origin) elsewhere.push(request.url());
    });
    await page.goto(p.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.evaluate(() => document.fonts.ready.then(() => document.fonts.size));
    await page.waitForLoadState('networkidle');
    // The page draws text in each of its three families, so each was
    // requested, and none of them from elsewhere.
    const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
    expect([...new Set(fonts)].sort()).toEqual(
      expect.arrayContaining(['Geist Mono Variable', 'Geist Variable', 'Pretendard Variable']),
    );
    expect(elsewhere).toEqual([]);
  });

  // The page holds the sections of `copy.md` in its order, the hero, the
  // problem, How it works, the records and the documents, the certified
  // section, Your part, the products and the FAQ, and the footer closes it.
  // Its pictures are the pull request, the side-by-side, the two folders and
  // the timeline, and nothing of the parts the
  // page dropped stands: no stat row, pill or product strip, no station of a
  // diagram, no comparison table, no invariant or principle card and no
  // final call.
  test(`${p.path} holds the sections in the order of copy.md, with their pictures, and none of the parts that went`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const order = await page.locator('main > section[id]').evaluateAll((all) => all.map((s) => s.id));
    expect(order).toEqual(['top', 'problem', 'how', 'records', 'commit', 'your-part', 'products', 'faq']);
    for (const id of order.slice(1)) await expect(page.locator(`#${id} h2`), id).toHaveCount(1);
    // After the skip link and the navigation, the page is its main part and
    // the footer, in that order.
    expect(
      await page.evaluate(() =>
        [...document.body.children].map((el) => el.tagName).filter((tag) => !['A', 'NAV', 'SCRIPT'].includes(tag)),
      ),
    ).toEqual(['MAIN', 'FOOTER']);
    await expect(page.locator('.hero .pr[role="img"]')).toBeVisible();
    await expect(page.locator('#problem .versus > .vs')).toHaveCount(2);
    await expect(page.locator('#problem .versus .ctxbox')).toHaveCount(3);
    await expect(page.locator('#how .steps > li')).toHaveCount(3);
    await expect(page.locator('#records .places > .place')).toHaveCount(2);
    await expect(page.locator('#commit .graph')).toBeVisible();
    for (const gone of [
      '.stats',
      '.stat',
      '.pill',
      '.strip',
      '[role="tab"]',
      '[role="tabpanel"]',
      '#why',
      '#differs',
      'table',
      '#invariants',
      '.inv-grid',
      '.plist',
      '.final',
    ]) {
      await expect(page.locator(gone), gone).toHaveCount(0);
    }
    await expect(page.locator('#problem a.more')).toHaveAttribute('href', specLink(p.spec));
    const links = page.locator('#how a.more');
    await expect(links).toHaveCount(2);
    for (const link of await links.all()) await expect(link).toHaveAttribute('href', specLink(p.spec));
  });

  // The page shows no sentence of either specification file, cut by the
  // copied-sentence guard's rule: not in its text, nor in its title, its
  // description or a label read aloud. The guard reads the source; this case
  // reads what the build made of it.
  test(`${p.path} shows no sentence of the specification`, async ({ page }) => {
    await page.goto(p.path);
    const text = await page.evaluate(() => {
      const body = document.body.cloneNode(true) as HTMLElement;
      body.querySelectorAll('script, style').forEach((el) => el.remove());
      const labels = [...document.querySelectorAll('[aria-label], [alt], [title]')].flatMap((el) =>
        ['aria-label', 'alt', 'title'].map((a) => el.getAttribute(a) ?? ''),
      );
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
      return [document.title, description, ...labels, body.textContent ?? ''].join('\n');
    });
    expect(text).toContain(ui[p.lang as Lang].problem.heading);
    expect(specSentences.length).toBeGreaterThan(100);
    expect(copies([{ path: p.path, text }], specSentences)).toEqual([]);
  });

  // The hero's h1 is the method's acronym with its name under it in the
  // second tone, both as the specification's title writes them, at least the
  // size of the headings of the sections under it and heavier. The hero's
  // text and the logo name the method as the title does too, so no string of
  // the copy holds the name.
  test(`the hero on ${p.path} names the method in its h1, and its text and the logo take the method's name from the title`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const { acronym, name } = titleOf(p.spec);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveAttribute('id', 'hero-heading');
    await expect(h1).toHaveText(acronym + name);
    await expect(h1.locator('.soft')).toHaveText(name);
    await expect(h1.locator('.soft')).toHaveCSS('display', 'block');
    const size = (selector: string) => page.locator(selector).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    const weight = (selector: string) => page.locator(selector).evaluate((el) => Number(getComputedStyle(el).fontWeight));
    for (const other of ['#problem-heading', '#how-heading', '#records-heading', '#commit-heading', '#your-part-heading', '#products-heading', '#faq-heading']) {
      expect(await size('#hero-heading')).toBeGreaterThanOrEqual(await size(other));
      expect(await weight('#hero-heading')).toBeGreaterThan(await weight(other));
    }
    await expect(page.locator('.hero .lede')).toContainText(acronym);
    // The hero's text stands one sentence to a paragraph (`copy.md`, row 1):
    // each phrase of `ui.ts` is its own paragraph of `.lede`, in order.
    const text = ui[p.lang as Lang].hero.text;
    const paragraphs = page.locator('.hero .lede > p');
    await expect(paragraphs).toHaveCount(text.length);
    for (const [i, phrase] of text.entries()) {
      for (const piece of phrase) if (typeof piece === 'string') await expect(paragraphs.nth(i)).toContainText(piece);
    }
    await expect(page.locator('.nav .logo')).toHaveText(acronym);
    await expect(page.locator('.footer .logo')).toHaveText(acronym);
  });

  // The owner's decision of 2026-12-17: the primary button reads "Read the
  // specification" and leads to the specification file of the page's
  // language, with no anchor.
  test(`the hero's primary button on ${p.path} reads the owner's words and leads to the specification of its language`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const button = page.locator('.hero .cta .btn-primary');
    await expect(button).toHaveCount(1);
    await expect(button).toHaveText(p.lang === 'ko' ? '더 알아보기' : 'Learn more');
    await expect(button).toHaveAttribute('href', `https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/${p.spec}`);
  });

  // A heading in two tones balances its lines, so at phone width none of
  // them ends on one word alone.
  test(`every two-tone heading on ${p.path} balances its lines`, async ({ page }) => {
    await page.goto(p.path);
    const headings = page.locator(':is(h1, h2, h3):has(> .soft)');
    expect(await headings.count()).toBeGreaterThan(0);
    const unbalanced = await headings.evaluateAll((all) =>
      all.filter((h) => getComputedStyle(h).textWrapStyle !== 'balance').map((h) => h.id),
    );
    expect(unbalanced).toEqual([]);
  });

  // The certified section says what a certificate covers, and its note what
  // it does not promise, linking the specification's sub-section on it. A
  // second link leads to the definitions of the states, and the timeline's
  // buttons name the states in the site's own words.
  test(`the certified section on ${p.path} says what a certificate covers, and links what it leaves out and the states`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang].commit;
    await expect(page.locator('#commit-heading')).toHaveText(t.heading);
    await expect(page.locator('#commit .commit-head .sub')).toHaveText(t.text);
    await expectLineBreaks(page.locator('#commit .commit-head .sub'), t.text);
    const note = page.locator('#commit .commit-note');
    await expect(note).toHaveText(t.note.before + t.note.link + t.note.after);
    await expect(note.locator('a')).toHaveText(t.note.link);
    await expect(note.locator('a')).toHaveAttribute('href', specLink(p.spec));
    await expect(page.locator('#commit a.more')).toHaveAttribute('href', specLink(p.spec));
    const promises = await note.locator('a').getAttribute('href');
    const states = await page.locator('#commit a.more').getAttribute('href');
    expect(promises).not.toBe(states);
    await showCommit(page);
    const buttons = stateButtons(page);
    await expect(buttons).toHaveCount(t.states.length);
    for (const [k, s] of t.states.entries()) {
      await expect(buttons.nth(k).locator('b')).toHaveText(s.name);
      await expect(buttons.nth(k).locator('.def')).toHaveText(s.line);
    }
  });

  // Your part is a section of its own, at the weight of the other main
  // sections, and links what the specification asks of the person.
  test(`Your part on ${p.path} stands at the weight of the problem, says its text, and links what the specification asks of the person`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang].yourPart;
    await expect(page.locator('.nav-links a[href="#your-part"]')).toHaveText(t.nav);
    await expect(page.locator('#your-part-heading')).toHaveText(t.heading);
    await expect(page.locator('#your-part .sub')).toHaveText(t.text);
    await expectLineBreaks(page.locator('#your-part .sub'), t.text);
    const style = (selector: string) =>
      page.locator(selector).evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.paddingTop, s.paddingBottom, s.fontSize];
      });
    expect(await style('#your-part')).toEqual(await style('#problem'));
    expect(await style('#your-part-heading')).toEqual(await style('#problem-heading'));
    await expect(page.locator('#your-part .more')).toHaveAttribute('href', specLink(p.spec));
  });

  // The problem's text and each step's text stand one paragraph to a string
  // of `ui.ts`, with the line breaks the string holds.
  test(`the problem and the steps on ${p.path} draw their paragraphs and line breaks`, async ({ page }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang];
    await expect(page.locator('#problem .sub')).toHaveText(t.problem.text);
    await expectLineBreaks(page.locator('#problem .sub'), t.problem.text);
    for (const [i, step] of t.how.steps.entries()) {
      const paragraphs = page.locator('#how .steps > li').nth(i).locator('p');
      await expect(paragraphs).toHaveText(step.text);
      await expectLineBreaks(paragraphs, step.text);
    }
  });

  // The records and the documents: its text draws the line breaks its strings
  // hold, its picture shows the folder AI reads, then the settle, then the
  // folder people read, each folder with its rows, and its link leads to the
  // specification.
  test(`the records and the documents on ${p.path} show both folders with the settle between them`, async ({ page }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang].records;
    await expect(page.locator('.nav-links a[href="#records"]')).toHaveText(t.nav);
    await expect(page.locator('#records-heading')).toHaveText(t.heading);
    await expectLineBreaks(page.locator('#records .sub'), t.text.map((phrase) => drawn(phrase, p.spec)));
    const parts = page.locator('#records .places > *');
    await expect(parts).toHaveCount(3);
    for (const [k, place] of [[0, t.ai], [2, t.people]] as const) {
      await expect(parts.nth(k).locator('h3')).toHaveText(place.folder);
      await expect(parts.nth(k).locator('dt')).toHaveText(place.rows.map((row) => row.label));
      await expect(parts.nth(k).locator('dd')).toHaveText(place.rows.map((row) => row.value));
    }
    await expect(parts.nth(1)).toContainText(t.step);
    await expect(page.locator('#records .places-note')).toHaveText(drawn(t.note, p.spec));
    await expect(page.locator('#records .more')).toHaveAttribute('href', specLink(p.spec));
  });

  // The products section names each product of `products.ts`, in its order,
  // linked to its repository, with its own line, and the footer links each
  // too. The FAQ holds each question of the copy, and the footer's line
  // names the method as the title does.
  test(`the products, the FAQ and the footer on ${p.path} hold the copy, and the products' links`, async ({ page }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang];
    const cards = page.locator('#products .prod');
    await expect(cards).toHaveCount(products.length);
    for (const [k, product] of products.entries()) {
      await expect(cards.nth(k).locator('h3 a')).toHaveText(product.name);
      await expect(cards.nth(k).locator('h3 a')).toHaveAttribute('href', product.href);
      await expect(cards.nth(k).locator('p')).toHaveText(t.products.lines[product.name]);
    }
    await expect(page.locator('#products .prod-note')).toHaveText(t.products.note);
    await expect(page.locator('#faq details')).toHaveCount(t.faq.items.length);
    await expect(page.locator('#faq details').first()).toHaveAttribute('open', '');
    const footerProducts = await page.locator('.footer .cols > div:nth-child(3) a').evaluateAll((all) =>
      all.map((a) => [a.textContent, a.getAttribute('href')]),
    );
    expect(footerProducts).toEqual(products.map((product) => [product.name, product.href]));
    await expect(page.locator('.footer .footer-line')).toContainText(acronymOf(p.spec));
  });

  // From the width where the navigation shows its links up to the one where
  // the hero stacks, every label of the navigation keeps to one line and
  // nothing ends past the right edge.
  for (const width of [901, 1000, 1080]) {
    test(`at ${width}px the navigation on ${p.path} keeps each label on one line`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(p.path);
      await expect(page.locator('.nav-links')).toBeVisible();
      const broken = await page
        .locator('.nav-links a, .nav-right > a')
        .evaluateAll((all) => all.filter((a) => a.getClientRects().length > 1).map((a) => a.textContent?.trim()));
      expect(broken).toEqual([]);
      expect(await pastRightEdge(page)).toEqual([]);
    });
  }

  // At phone width the hero's card keeps its title, its sessions in one row,
  // its checks and its merge row, and leaves out its row for the outset. The
  // card draws the mock's lines `ui.ts` gives: its alt text, the outset row,
  // each session's role and what it did and did not do, each check's state
  // and the merge line.
  test(`the hero's card on ${p.path} is shortened at 390px and whole at 1280px, and draws the mock's lines`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 720 });
    await page.goto(p.path);
    const c = ui[p.lang as Lang].hero.card;
    const card = page.locator('.hero .pr');
    await expect(page.getByRole('img', { name: c.alt })).toHaveCount(1);
    await expect(card.locator('.you-row')).toHaveText(`${c.you}${c.outset}${c.outsetAfter}`);
    await expect(card.locator('.chain .who')).toHaveText(c.sessions.map((s) => s.role));
    await expect(card.locator('.chain .did')).toHaveText(c.sessions.map((s) => s.did + s.not));
    await expect(card.locator('.checks .ck .r')).toHaveText(c.checks.map((k) => k.state));
    await expect(card.locator('.merge .mine')).toHaveText(c.mine);
    for (const part of ['.pr-title', '.checks', '.merge .mbtn', '.merge .mine']) await expect(card.locator(part)).toBeVisible();
    const sessions = card.locator('.chain li');
    await expect(sessions).toHaveCount(4);
    const tops = await sessions.evaluateAll((all) => all.map((li) => Math.round(li.getBoundingClientRect().top)));
    expect(new Set(tops).size).toBe(1);
    await expect(card.locator('.seg-outset')).toBeHidden();
    await expect(card.locator('.pr-sub')).toBeHidden();

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(card.locator('.seg-outset')).toBeVisible();
  });

  test(`each state button of One commit on ${p.path} selects its state, alone pressed, and changes the verdict line`, async ({
    page,
  }) => {
    await page.goto(p.path);
    await showCommit(page);
    const buttons = stateButtons(page);
    const verdict = page.locator('#commit .verdict');
    // The verdict line alone is announced.
    await expect(page.locator('#commit [aria-live]')).toHaveCount(1);
    await expect(verdict).toHaveAttribute('aria-live', 'polite');
    const count = await buttons.count();
    expect(count).toBe(3);
    const lines = new Set<string>();
    for (const k of [1, 2, 0]) {
      await buttons.nth(k).click();
      expect(await buttons.evaluateAll((all) => all.map((b) => b.getAttribute('aria-pressed')))).toEqual(
        [0, 1, 2].map((i) => String(i === k)),
      );
      await expect(page.locator('#commit .graph')).toHaveAttribute('data-state', ['cleared', 'lapsed', 'not'][k]);
      lines.add((await verdict.textContent()) ?? '');
    }
    expect(lines.size).toBe(3);
    // By keyboard alone.
    await buttons.nth(0).focus();
    await page.keyboard.press('Tab');
    await expect(buttons.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true');
  });

  // At 900px and below each part drawn in two columns stands in one: each
  // of its pieces starts at the left edge of the one before, and below it.
  test(`at 390px each two-column part of ${p.path} stacks`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(p.path);
    for (const parts of [
      '#problem .versus > *',
      '#problem .pair > .ctxbox',
      '#how .steps > li',
      '#records .places > .place',
      '#commit .commit-head, #commit .states, #commit .graph',
      '#your-part .head > *',
      '#products .prods > li',
      '#faq .faq > *',
    ]) {
      const boxes = await page.locator(parts).evaluateAll((all) => all.map((el) => el.getBoundingClientRect()));
      expect(boxes.length, parts).toBeGreaterThan(1);
      for (const [a, b] of boxes.slice(1).map((box, i) => [boxes[i], box])) {
        expect(Math.round(b.left), parts).toBe(Math.round(a.left));
        expect(b.top, parts).toBeGreaterThanOrEqual(a.bottom - 1);
      }
    }
  });

  test(`the merge button on ${p.path} rings three times and stops`, async ({ page }) => {
    await page.goto(p.path);
    const iterations = await page
      .locator('.hero .merge .mbtn')
      .evaluate((el) => el.getAnimations().map((a) => (a.effect as KeyframeEffect).getComputedTiming().iterations));
    expect(iterations).toEqual([3]);
  });

  test(`by keyboard alone, Tab on ${p.path} reaches the skip link first, then every link and button, each with the focus outline`, async ({
    page,
  }) => {
    // Under reduced motion the hero's card does not enter, so every part of
    // it stands still while the case walks the page.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(p.path);
    const accent = await page.evaluate(() => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--color-accent)';
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await expect(page.locator('.skip-link')).toHaveAttribute('href', '#main');
    await expect(page.locator('main#main')).toHaveCount(1);
    const outlines: string[] = [];
    for (let k = 0; k < 500; k++) {
      const outline = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body || el.dataset.tabbed) return null;
        el.dataset.tabbed = '';
        const s = getComputedStyle(el);
        return `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`;
      });
      if (outline === null) break;
      outlines.push(outline);
      await page.keyboard.press('Tab');
    }
    expect([...new Set(outlines)]).toEqual([`solid 2px ${accent}`]);
    // Every link, button, summary and focusable part shown on the page was
    // reached.
    const missed = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('a[href], button, summary, [tabindex]')]
        .filter((el) => el.tabIndex >= 0 && el.checkVisibility() && !('tabbed' in el.dataset))
        .map((el) => `${el.tagName.toLowerCase()} ${el.textContent?.trim().slice(0, 40)}`),
    );
    expect(missed).toEqual([]);
  });

  test(`the parts of each section on ${p.path} wait hidden below the view, and each is revealed as it scrolls into view`, async ({
    page,
  }) => {
    await page.goto(p.path);
    await expect(page.locator('html')).toHaveClass(/\bjs\b/);
    const count = await revealed(page).count();
    expect(count).toBeGreaterThan(1);
    await expect(revealed(page).last()).toHaveCSS('opacity', '0');
    for (let k = 0; k < count; k++) {
      await revealed(page).nth(k).scrollIntoViewIfNeeded();
      await expect(revealed(page).nth(k)).toHaveCSS('opacity', '1');
      await expect(revealed(page).nth(k)).toHaveCSS('transform', 'none');
    }
  });
}

test.describe('under prefers-reduced-motion: reduce', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const p of pages) {
    // What enters is the hero card's parts, and what is revealed is each part
    // the layout's script reveals.
    test(`${p.path} runs no animation, scrolled through, and every part that enters or is revealed stands whole`, async ({
      page,
    }) => {
      await page.goto(p.path);
      await expect(page.locator('html')).toHaveClass(/\bjs\b/);
      const whole = async () => {
        const parts = await page
          .locator('.hero .stage, .rv')
          .evaluateAll((all) => all.map((el) => `${getComputedStyle(el).opacity} ${getComputedStyle(el).transform}`));
        expect(parts.length).toBeGreaterThan(2);
        expect([...new Set(parts)]).toEqual(['1 none']);
      };
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await whole();
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 600) await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await whole();
    });
  }
});

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false });

  for (const p of pages) {
    test(`One commit on ${p.path} shows the first state`, async ({ page }) => {
      await page.goto(p.path);
      expect(
        await page.locator('#commit .sbtn').evaluateAll((all) => all.map((b) => b.getAttribute('aria-pressed'))),
      ).toEqual(['true', 'false', 'false']);
      await expect(page.locator('#commit .graph')).toHaveAttribute('data-state', 'cleared');
      await expect(page.locator('#commit .verdict b')).toBeVisible();
    });

    test(`every part of each section on ${p.path} stands shown`, async ({ page }) => {
      await page.goto(p.path);
      const opacities = await revealed(page).evaluateAll((all) => all.map((el) => getComputedStyle(el).opacity));
      expect(opacities.length).toBeGreaterThan(1);
      expect([...new Set(opacities)]).toEqual(['1']);
    });
  }
});
