import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { ui } from '../src/i18n/ui';
import type { Lang } from '../src/lib/spec';

const site = 'https://iadd.akmaios.com';

const pages = [
  { path: '/', lang: 'en', other: '/ko/', otherLang: 'ko', spec: 'iadd.md' },
  { path: '/ko/', lang: 'ko', other: '/', otherLang: 'en', spec: 'iadd.ko.md' },
];

// The method's acronym as the specification file's title writes it: the
// text before the colon of its one depth-1 heading, read from the tree.
function acronymOf(file: string): string {
  const source = readFileSync(new URL(`../../spec/${file}`, import.meta.url), 'utf8');
  const title = /^# ([^:\n]+):/m.exec(source);
  expect(title, `the title of spec/${file}`).not.toBeNull();
  return title![1].trim();
}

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

  // The top of the page is the hero, the problem and How it works, in that
  // order. The hero draws the pull request and the problem the side-by-side,
  // and nothing of the parts the page dropped stands: no stat row, pill or
  // product strip, and no station of a diagram.
  test(`${p.path} opens with the hero, the problem and How it works, with their pictures, and no stat row or station`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const order = await page.locator('main > section[id]').evaluateAll((all) => all.map((s) => s.id));
    expect(order.slice(0, 3)).toEqual(['top', 'problem', 'how']);
    await expect(page.locator('.hero .pr[role="img"]')).toBeVisible();
    await expect(page.locator('#problem .versus > .vs')).toHaveCount(2);
    await expect(page.locator('#problem .versus .ctxbox')).toHaveCount(3);
    await expect(page.locator('#how .steps > li')).toHaveCount(3);
    for (const gone of ['.stats', '.stat', '.pill', '.strip', '[role="tab"]', '[role="tabpanel"]', '#why']) {
      await expect(page.locator(gone), gone).toHaveCount(0);
    }
    const spec = new RegExp(`/spec/${p.spec.replaceAll('.', '\\.')}#.+$`);
    await expect(page.locator('#problem a.more')).toHaveAttribute('href', spec);
    const links = page.locator('#how a.more');
    await expect(links).toHaveCount(2);
    for (const link of await links.all()) await expect(link).toHaveAttribute('href', spec);
  });

  // The hero's h1 is the message, in two tones, at least the size of the
  // headings of the sections under it and heavier. The hero's text and the logo name the method as the
  // specification's title does, so no string of the copy holds the name.
  test(`the hero on ${p.path} states the message in its h1, and its text and the logo take the method's name from the title`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang].hero;
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveAttribute('id', 'hero-heading');
    await expect(h1).toHaveText(t.heading.join(''));
    await expect(h1.locator('.soft')).toHaveText(t.heading[1]);
    const size = (selector: string) => page.locator(selector).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    const weight = (selector: string) => page.locator(selector).evaluate((el) => Number(getComputedStyle(el).fontWeight));
    for (const other of ['#problem-heading', '#how-heading']) {
      expect(await size('#hero-heading')).toBeGreaterThanOrEqual(await size(other));
      expect(await weight('#hero-heading')).toBeGreaterThan(await weight(other));
    }
    const acronym = acronymOf(p.spec);
    await expect(page.locator('.hero .lede')).toContainText(acronym);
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
    await expect(button).toHaveText(p.lang === 'ko' ? '명세 읽기' : 'Read the specification');
    await expect(button).toHaveAttribute('href', `https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/${p.spec}`);
  });

  // The final call to action's heading is the outcome line in its two tones.
  test(`the final call on ${p.path} draws the outcome line in two tones`, async ({ page }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang];
    const final = page.locator('#final-heading');
    await expect(final).toHaveText(t.headline[0] + t.headline[1]);
    await expect(final.locator('.soft')).toHaveText(t.headline[1]);
  });

  // A heading in two tones balances its lines, so at phone width none of
  // them ends on one word alone.
  test(`every two-tone heading on ${p.path} balances its lines`, async ({ page }) => {
    await page.goto(p.path);
    const headings = page.locator(':is(h1, h2, h3):has(> .soft)');
    expect(await headings.count()).toBeGreaterThan(1);
    const unbalanced = await headings.evaluateAll((all) =>
      all.filter((h) => getComputedStyle(h).textWrapStyle !== 'balance').map((h) => h.id),
    );
    expect(unbalanced).toEqual([]);
  });

  // Your part is a section of its own, directly after How it works, at the
  // weight of the other main sections. The navigation links it after How it
  // works, and the FAQ's answer on what is left for the person links it in
  // place of restating it.
  test(`Your part on ${p.path} follows How it works at its weight, is linked from the navigation after How it works, and from the FAQ`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang].yourPart;
    const order = await page.locator('main > section[id]').evaluateAll((all) => all.map((s) => s.id));
    expect(order.slice(order.indexOf('how'), order.indexOf('how') + 2)).toEqual(['how', 'your-part']);
    const nav = await page.locator('.nav-links a').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
    const how = nav.indexOf('#how');
    expect(nav.slice(how, how + 2)).toEqual(['#how', '#your-part']);
    await expect(page.locator('.nav-links a[href="#your-part"]')).toHaveText(t.nav);
    const heading = page.locator('#your-part-heading');
    await expect(heading).toHaveText(t.heading.join(''));
    await expect(heading.locator('.soft')).toHaveText(t.heading[1]);
    const style = (selector: string) =>
      page.locator(selector).evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.paddingTop, s.paddingBottom, s.fontSize];
      });
    expect(await style('#your-part')).toEqual(await style('#problem'));
    expect(await style('#your-part-heading')).toEqual(await style('#problem-heading'));
    const parts = page.locator('#your-part .yours li');
    await expect(parts).toHaveCount(t.body.parts.length);
    for (const [k, part] of t.body.parts.entries()) {
      await expect(parts.nth(k).locator('h3')).toHaveText(part.title);
      await expect(parts.nth(k).locator('p')).toHaveText(part.text);
    }
    await expect(page.locator('#your-part .grows')).toHaveText(`${t.body.grows.lead} ${t.body.grows.text}`);
    await expect(page.locator('#your-part .more')).toHaveAttribute(
      'href',
      p.lang === 'ko' ? /\/spec\/iadd\.ko\.md#.+$/ : /\/spec\/iadd\.md#.+$/,
    );
    await expect(page.locator('#faq a[href="#your-part"]')).toHaveCount(1);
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
  // its checks and its merge row, and leaves out its row for the outset.
  test(`the hero's card on ${p.path} is shortened at 390px and whole at 1280px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 720 });
    await page.goto(p.path);
    const card = page.locator('.hero .pr');
    await expect(page.getByRole('img', { name: await card.getAttribute('aria-label') ?? '' })).toHaveCount(1);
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

  // At 900px and below §3's table is labelled rows, each cell showing its
  // column's header before it.
  test(`§3's table on ${p.path} is labelled rows at 390px and 480px, and a table at 1280px`, async ({ page }) => {
    const cells = page.locator('#differs td');
    for (const width of [390, 480]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(p.path);
      await expect(page.locator('#differs thead')).toBeHidden();
      const shown = await cells.evaluateAll((all) =>
        all.map((td) => [
          getComputedStyle(td).display,
          getComputedStyle(td, '::before').content,
          td.getAttribute('data-label'),
          (td as HTMLTableCellElement).cellIndex,
        ]),
      );
      expect(shown.length).toBeGreaterThan(4);
      for (const [display, before, label, index] of shown) {
        expect(display).toBe('block');
        // The first cell names the row and stands as its heading.
        if (index !== 0) expect(before).toBe(JSON.stringify(label));
      }
    }
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(p.path);
    await expect(page.locator('#differs thead')).toBeVisible();
    expect([...new Set(await cells.evaluateAll((all) => all.map((td) => getComputedStyle(td).display)))]).toEqual(['table-cell']);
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
      '#commit .commit-head, #commit .states, #commit .graph',
      '#invariants .inv-grid > li',
      '#invariants .plist > li',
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

  test(`at 390px ${p.path} leaves out the principles' sentences, and shows them at 1280px`, async ({ page }) => {
    const parts = ['#invariants .plist .first'];
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(p.path);
    for (const part of parts) {
      expect(await page.locator(part).count()).toBeGreaterThan(1);
      for (const el of await page.locator(part).all()) await expect(el).toBeHidden();
    }
    await expect(page.locator('#invariants .plist b').first()).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const part of parts) for (const el of await page.locator(part).all()) await expect(el).toBeVisible();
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
