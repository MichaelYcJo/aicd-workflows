# The AICD site

The site served at `iadd.akmaios.com`. It is an Astro project with static output: one landing page in English at `/` and in Korean at `/ko/`. The landing writes its own copy, in `src/i18n/ui.ts`, and shows no sentence of the specification. The build reads `spec/aicd.md` and `spec/aicd.ko.md` for two things alone: the method's name, from each file's title, which the hero's heading, the logo, the page's title and every line of copy that names the method take; and the heading of each section of the specification the landing links, so that each link lands on the anchor GitHub draws for it. The only text of the specification in the site's source is what `src/content/page.ts` names to find those headings: each heading's text, and the first cell of the names row, under whose heading the landing links the definitions of the states.

Whoever changes the landing's copy reads [`copy.md`](copy.md) first. It states the one thing the landing says, its sections in order, what stays in the specification, and the patterns the copy does not use.

## Commands

Run every command through `pnpm`, from this directory or from the repository's top level with `--dir site`. The Node version is stated once, in `devEngines.runtime` in `package.json`. pnpm runs every script under that version and downloads it where the machine has another, so the machine's own Node may be older. Inside this directory `npm` and `npx` refuse to run, with `EBADDEVENGINES`, when the machine's Node does not match.

| Command | What it does |
|---|---|
| `pnpm install` | installs the dependencies pinned in `pnpm-lock.yaml` |
| `pnpm run dev` | serves the site locally, and reloads it on an edit |
| `pnpm run build` | writes the site to `dist/` |
| `pnpm run preview` | serves `dist/` |
| `pnpm run check` | type-checks the project with `astro check` |
| `pnpm run test` | runs the unit suite in `test/` with vitest |
| `pnpm run linkcheck` | crawls `dist/` and fails on a broken page, anchor, stylesheet or font link; it does not request external URLs |
| `pnpm run test:e2e` | runs the end-to-end suite in `e2e/` with Playwright against `dist/`, in Google Chrome |
| `pnpm run verify` | runs `check`, `test`, `build`, `linkcheck` and `test:e2e` in that order, and stops at the first failure |

The end-to-end suite needs Google Chrome installed, because Playwright starts it through `channel: 'chrome'`. Run `pnpm run build` before `pnpm run test:e2e` or `pnpm run linkcheck`, which both read `dist/`.

## Cloudflare Pages

The Pages project's build settings:

| Setting | Value |
|---|---|
| Root directory | `site` |
| Build command | `pnpm run build` |
| Build output directory | `dist` |

No environment variable is required. The build reads `../spec/`, so it needs the whole repository, not this directory alone: Pages runs the build command inside the root directory, and `../spec/` is there only where Pages has checked out the whole repository. Where a Pages build fails with `UNRESOLVED_IMPORT` naming `spec/aicd.md`, the parent directory was not there: set the root directory to the repository's top level, the build command to `pnpm --dir site install --frozen-lockfile && pnpm --dir site run build`, and the build output directory to `site/dist`.

Pages starts the build with its own default pnpm and Node. pnpm switches itself to the version `packageManager` names in `package.json`, and then runs the build under the Node version `devEngines.runtime` names. Where a Pages build log shows another pnpm or another Node running the build, set the project's environment variables: `PNPM_VERSION` to the version in `packageManager`, and `NODE_VERSION` to the version in `devEngines.runtime`.

## Where to change what

| To change | Edit |
|---|---|
| colours, fonts, type sizes, spaces, radii, shadows and motion durations | `src/styles/tokens.css`. No other file sets a colour or a font family, so another site can import this file whole. Its header says how each colour token's name gives its kind, which `test/tokens.test.ts` reads to check the contrast of each pair |
| the layout and its breakpoints | `src/styles/site.css` |
| which parts of a section are revealed as they scroll into view | the class `rv` in `src/components/`; the script that reveals them stands in `src/layouts/Base.astro`, and their motion in `src/styles/site.css` |
| the words the site writes itself: the navigation, each section's heading and text, the hero's heading excepted, which is the method's name from the title, the hero's buttons, the line under them and the illustrative pull request, the problem's two panels, How it works' steps, the certified section's note and its timeline's states, commits and verdicts, Your part, each product's line, the FAQ, the page's title and description, the footer's line and headings, and the 404 page. A line that names the method or a product writes a piece that stands for the name, which the page fills | `src/i18n/ui.ts`, one object per language, written as `copy.md` states |
| the products the landing names, each one's name and repository | `src/content/products.ts` |
| which heading each link of the page leads to, the first cell of the names row, and how the hero's heading, the logo and a line of copy take the method's name from the title | `src/content/page.ts` |
| how the specification is read: the title's acronym and name, finding a heading, its anchor, a row found by its first cell, and the link to a file and an anchor | `src/lib/spec.ts` |
| the markup | `src/components/`, the React island `OneCommit.tsx` (the certified section's timeline) among them, and the pages in `src/pages/` |

## When the specification changes

The build reads only the title and the headings the landing links, so an edited sentence, a moved section or a renumbered heading changes nothing on the landing: a link finds its heading by the heading's text with the section number removed.

The build fails, naming what it missed, until `src/content/page.ts` is changed to match:

- A heading the landing links is renamed, or two headings read the same text. The error names the file and the heading, as `spec/aicd.md: the heading "<text>" matched 0 headings, and exactly one must match`.
- The first cell of the names row changes, or a second row reads the same, so the row `page.ts` names matches no row or two. The error names the file and the row, as `spec/aicd.md: the row "<text>" matched 0 rows, and exactly one must match`.
- The specification's title is not one depth-1 heading with a colon, or the letters of the words after the colon no longer spell the text before it. Each word is cut at a space or a hyphen and gives its first letter, except a word of two or more letters that are all capitals, which gives every letter, so `AI-Certified Development` reads `AICD`. The hero's heading, the logo, the page's title and each line of copy that names the method take its acronym and name from the title, so the error names the file and, for the letters, both spellings.

A change of meaning fails no build, because the landing's copy restates the specification and does not follow it. Whoever changes what a line of `src/i18n/ui.ts` restates, such as who merges, rereads the landing against the changed specification as `copy.md` *How a change to the specification reaches the landing* states.

## Fonts

The site serves Geist and Geist Mono (the `@fontsource-variable/geist` and `@fontsource-variable/geist-mono` packages), which draw the Latin, and Pretendard (the `pretendard` package), which draws the Hangul, from its own build, so a page sends no request to a font service or to any other origin. All three are licensed under the SIL Open Font License 1.1.
