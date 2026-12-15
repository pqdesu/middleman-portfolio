# Design audit: Pedro Sassaki portfolio

**Date:** 2026-12-15
**Scope:** UI/UX and visual design. This is a report only; no files were changed.
**Method:**
- I rendered the site locally (`middleman server`, port 4567) in headless Chromium at 1440×900 (desktop), 820×1180 (tablet) and 390×844 (mobile, DPR 2), and also read the source.
- I checked every outbound link with `curl` on 15 Dec 2026.

The four skills were combined. Findings that several skills reported are merged into one line, and the skills that raised each one are noted in brackets:

- **impeccable critique** [IMP]: dual-agent run. A is the design review, B is the detector over the ERB files plus URL scans at 1440 and 390.
- **ui-ux-pro-max** [UUX]: guideline database queries (portfolio pattern, touch targets, icon labels, image optimisation).
- **design-taste-frontend** [TASTE]: its read-only checkers `copy-lint` and `consistency.mjs`, run on a copy of the rendered page.
- **make-interfaces-feel-better** [FEEL]: polish checklist.
- **Manual** [MAN]: link checks, network weight and screenshot reading.

---

## Verdict

A hiring manager would conclude: *"Friendly bootcamp graduate, early junior, has shipped a couple of Rails apps, but hasn't yet learned to present or maintain his work."* The first screen is pleasant. It shows a clear face, a name and "Full-Stack Developer". But it gives no proof, no positioning and no next step.

The work itself is hard to evaluate:
- Projects sit below About and Skills, about two screens down.
- The roles mostly say "Developer", and the stack isn't stated.
- **Every link on the flagship project is dead**: both Heroku demos return "No such app", and the PetSpot repo is a 404.

A tech lead who opens the source or a project screenshot also finds:
- localhost URLs in the screenshots
- a `@yourhandle` placeholder in the share tags
- Le Wagon boilerplate CSS
- a 6.9 MB page that loads a 3877 px photo to show it at 200 px

None of this is fatal, and the bones are fine: a data-driven project list, a responsive stack with no horizontal scroll, and consistent screenshot framing. Right now, though, the site signals "finished the bootcamp template" more than "cares about craft". The fixes are mostly content and cleanup, not a redesign.

---

## Top 5 changes, ranked by impact

1. **Fix or remove every dead project link** (High).
   - Both Heroku demos (PetSpot and Movie Watchlist) are gone, and the PetSpot GitHub repo is a 404 (private or deleted).
   - A recruiter's single click on the best project fails.
   - Redeploy (Render, Fly, or a Heroku Eco dyno), make the repo public, or drop the link and show a short video or GIF instead. [MAN, IMP]
2. **Move Projects up and make each project answer "what did *you* build, with what, and what happened".**
   - Order: hero → Projects → About/Skills → Contact. This is the UUX portfolio pattern: Hero → Project grid → About → Contact.
   - Per project, add stack chips, a one-sentence personal contribution, and one concrete result or challenge.
   - Use labeled "Live demo" / "Code" buttons, and demote Calculator and Clock to a compact "Small experiments" row. [IMP, UUX, TASTE, MAN]
3. **Give the hero a positioning line and a next step.**
   - Replace the orphan "• Full-Stack Developer" with one line on level and edge. For example: "Junior full-stack developer (Rails, JS) in Tokyo. Ex-production manager. EN/JA/PT".
   - Add two buttons: "View projects" and "Résumé (PDF)".
   - End the page with a contact block ("Open to junior roles in Tokyo / remote", plus email, LinkedIn and GitHub).
   - The career-change story currently lives only in the meta description. [IMP, TASTE, UUX]
4. **Remove the "unfinished" tells.**
   - Re-shoot the 3 project screenshots that show `localhost` or `127.0.0.1` in the address bar.
   - Replace `@yourhandle`, add the missing `portfolio-preview.png` (share cards are currently blank), add `<html lang="en">` and a favicon link.
   - Delete the dead Le Wagon CSS and unused images.
   - Label the icon links. [MAN, IMP, TASTE]
5. **Tighten the type and spacing system.**
   - Use one readable body face at 16 px or more and weight 400. Comfortaa at 300 and 15 px reads as playful and thin.
   - Set a clear size step between the name, the h2s and the h3s.
   - Make all section cards the same width (Skills is 426 px wide while the others are 1288 px).
   - Cut the ~200 px gaps between projects.
   - Fix the 3.7:1 blue role text.
   - Trim page weight from 6.9 MB: resize the avatar, convert screenshots to WebP, and stop loading Bootstrap twice. [IMP, UUX, TASTE, FEEL]

---

## Answers to your five questions

1. **First impression (5 s):**
   - *Who:* yes, the name and face are clear.
   - *What:* partly. "Full-Stack Developer" is there, with a stray bullet in front of it.
   - *Level:* no. Nothing says junior, career-changer, years or languages.
   - The look is tidy but generic Bootstrap: rounded fonts, a blue slab and an AI hex background. It reads "student portfolio" rather than "modern professional". At 1440 px the fold ends on the Skills heading, and no project is visible.
2. **Projects:**
   - They are slow to find: the first project starts at y≈1617 px on desktop and y≈2183 px on mobile.
   - Each project shows a screenshot, a role (vague for 3 of 5) and marketing-style copy.
   - **No stack, no result, and no personal contribution** is stated.
   - Links are tiny unlabeled icons, and 3 of the 9 are dead.
3. **Craft signals:**
   - Responsive with no overflow, which is good.
   - Spacing is inconsistent, and there are no hover transitions.
   - Placeholder or leftover content: `@yourhandle`, the Robobo `url: https://www.google.com`, localhost screenshots, and dead CSS.
   - The page is heavy: 6.9 MB, with ~9 s to network idle locally, including CDNs and GTM.
4. **Credibility:**
   - GitHub and LinkedIn are present but only as 20 px-tall unlabeled icons. Instagram has equal weight to LinkedIn.
   - There is **no CV/résumé** anywhere.
   - Dead demos and the 404 repo look unmaintained.
5. **Next step:** not obvious. There is no contact CTA, no footer, and the page just ends after Digital Clock. The only contact is an envelope icon, and it opens an empty tab because `target="_blank"` is set on a mailto.

---

## Findings by page and section

It's a single page, so findings are grouped by section. Severity is High, Med or Low.

### Global / `<head>` / layout

| # | What is wrong | Where | Sev | Fix (one line) |
|---|---|---|---|---|
| G1 | No `lang` attribute on `<html>` | `source/layouts/layout.erb:2` | Med | `<html lang="en">`. [TASTE, IMP] |
| G2 | `og:image` / `twitter:image` point to `portfolio-preview.png`, which does not exist (404 on production too), so LinkedIn and Slack previews have no image | `layout.erb:30,39` | High | Add a 1200×630 preview image to `source/images/`. [MAN] |
| G3 | `twitter:site` / `twitter:creator` are the placeholder `@yourhandle` | `layout.erb:35,38` | Med | Use a real handle or delete both lines. [MAN, IMP] |
| G4 | The meta descriptions pitch "former Production Manager… process optimization, team leadership", but the visible page never says so | `layout.erb:25,31,37` vs `partials/about.html.erb` | Med | Put the career-change line on the page itself (hero or About). [IMP] |
| G5 | Bootstrap is loaded twice: compiled into `site.css` (302 KB) **and** from the CDN. Bootstrap Icons CSS is loaded but unused, and Font Awesome `all.css` is loaded for 6 icons | `layout.erb:18-20`, `stylesheets/site.css.scss:8` | Med | Keep one Bootstrap, drop bootstrap-icons, and use FA's subset or inline SVGs. [MAN] |
| G6 | `devicon@latest` is unpinned, so a future release can silently change or break icons. Its font is 790 KB | `layout.erb:21`, `partials/skill.html.erb:60,64` | Low | Pin a version, or inline the ~12 SVG icons. [MAN] |
| G7 | Four Google font families are `@import`ed (render-blocking chain), and two of them, Quicksand and Work Sans, are unused | `stylesheets/config/_fonts.scss:2-4` | Low | Load only the families used via `<link rel="preconnect">` + `<link>`. [IMP, MAN] |
| G8 | No favicon `<link>` and no `theme-color` | `layout.erb` head | Low | Add an icon link and a theme-color. [TASTE] |
| G9 | No nav, no `<main>`, no footer, no skip link | `index.html.erb` | Med | Add a small sticky nav (Projects · About · Contact · Résumé) and a contact footer. [IMP, TASTE] |
| G10 | Page weight is 6.9 MB, with ~9 s to network idle (local server + CDNs + GTM). No `loading="lazy"`, no `srcset`, and all images are PNG/JPG | all images | High | Resize and convert to WebP/AVIF, add `loading="lazy"` below the fold, and use `srcset`. [UUX, TASTE, MAN] |
| G11 | The fixed AI hex background (`bg-image-gemini.png`, 986 KB, `background-attachment: fixed`) adds weight and noise behind the cards, and fixed backgrounds repaint on scroll | `stylesheets/pages/_home.scss:2-11` | Med | Use a flat neutral background or a tiny CSS pattern. [IMP, MAN] |
| G12 | Dead Le Wagon boilerplate a tech lead will see in the repo: `.navbar-lewagon`, `.card-product`, `.external-link`, `.skill-box`, `.alert`, `form_legend_clear`, and the "// For example:" colour comments | `components/_navbar.scss`, `_cards.scss:12-67`, `_skills.scss:1-7`, `_alert.scss`, `_form_legend_clear.scss`, `config/_colors.scss:1-3` | Med | Delete the unused partials and rules. [IMP] |
| G13 | Brand blue `#2f5fa7` is hard-coded in two files while `$blue: #0d6efd` (Bootstrap default) goes unused, and the defined red/yellow/green aren't used either | `components/_about.scss:2`, `_banner.scss:3`, `config/_colors.scss:5` | Low | Define one `$brand` token and use it everywhere. [IMP] |
| G14 | Unused images ship with the site: `placeholder.png`, `projects/placeholder_webpage.png` (1 MB), `petspot-2/3.png`, `robobo-2.png` | `source/images/` | Low | Delete them, or use them in a per-project gallery. [MAN] |
| G15 | The local server doesn't start as-is: the uncommitted bump to Ruby 4.0.9 (`.ruby-version`, `Gemfile:2`) isn't installed, and `Gemfile.lock` still says 3.3.5 | `.ruby-version`, `Gemfile:2` | Low (dev env) | Install 4.0.9 and re-lock, or revert to 3.3.5. I ran the audit on 3.3.5 from a scratch copy of the Gemfile. [MAN] |

### Hero / banner

| # | What is wrong | Where | Sev | Fix (one line) |
|---|---|---|---|---|
| H1 | There's no positioning, level or proof. The subtitle is a lone "• Full-Stack Developer" with an orphan bullet | `partials/banner.html.erb:12` | High | Write one line on level, stack, edge and location, and drop the bullet. [IMP, TASTE] |
| H2 | There's no primary action: no "View projects", no "Résumé", no "Contact me" button | `partials/banner.html.erb` | High | Add two buttons, Projects (scroll) and Résumé (PDF). [TASTE `cta`, IMP] |
| H3 | Social links are icon-only with empty link text and no `aria-label`, so screen readers say just "link". The Instagram `<a>` is nested inside the `<i>` | `partials/social.html.erb:7-35` | High | Add `aria-label="GitHub"` etc. and move Instagram's `<a>` out of the `<i>`. Visible text labels are better still. [IMP, TASTE `a11y-name`, UUX] |
| H4 | Social hit areas are 57×20 px with 0 px between them, which fails the 24 px WCAG 2.2 minimum and the 44 px phone target | `components/_button.scss:1-18` | Med | `min-height: 44px` on `.button-social`. [UUX, TASTE `tap-size`, FEEL] |
| H5 | The email link opens a blank tab (`target: "_blank"` on `mailto:`), and the address is only reachable by clicking | `partials/social.html.erb:7-13` | Med | Remove `target`, and show the address as text or with a "Copy" button. [IMP] |
| H6 | Instagram gets the same weight as GitHub and LinkedIn. To a recruiter it reads as personal, not professional | `partials/social.html.erb:29-36` | Low | Drop it, or move it to the footer. [IMP] |
| H7 | The avatar crops the "le wagon" sign behind the head, so it reads "le gol". The file is 3877×3877 px, 770 KB, shown at 200 px, with alt "profile photo" | `partials/banner.html.erb:4-6`, `images/pfp.jpg` | Med | Re-crop on a plain background, export at 400 px WebP (~30 KB), and use alt "Pedro Sassaki". [MAN, IMP] |
| H8 | Weak hierarchy: the name is Comfortaa 40 px, barely above the 35 px Baloo 600 h2s, which look heavier | `components/_banner.scss:9`, `config/_fonts.scss:31-33` | Med | Name ≥ 56 px desktop / 40 px mobile, h2 ~32 px. [IMP, TASTE `heading-scale`] |
| H9 | The subtitle is an `<h4>` directly after the `<h1>`, which skips heading levels | `partials/banner.html.erb:12` | Low | Make it a `<p class="lead">`. [IMP detector `skipped-heading`, TASTE `heading-order`] |
| H10 | On mobile the hero uses about half the first screen for the photo, and the fold cuts into About text | `components/_avatar.scss:6-11` | Low | Use a ~120 px avatar on mobile and keep the title and CTA above the fold. [TASTE `fold-cut`] |

### About Me

| # | What is wrong | Where | Sev | Fix (one line) |
|---|---|---|---|---|
| A1 | The opening line repeats the hero ("Hi, I'm Pedro — a Full-Stack Developer") | `partials/about.html.erb:8` | Low | Open with the career story instead (production manager → developer). [IMP] |
| A2 | Body is Comfortaa 15 px with a thin rounded face; all 7 running paragraphs are under 16 px | `config/_fonts.scss:9,23,28` | Med | Use a neutral sans for body at 16-17 px, weight 400. [IMP, TASTE `body-size`] |
| A3 | The line length is ~157 characters at 1440 px, while about 65-75 reads best | `partials/about.html.erb:10` | Low | `max-width: 68ch` on the text block. [IMP detector `line-length`] |
| A4 | No languages spoken are listed (JA/PT/EN is a real differentiator in Tokyo) and there's no availability line | `partials/about.html.erb` | Med | Add one line: "Languages: Japanese, Portuguese, English · Open to junior roles". [IMP] |

### Skills

| # | What is wrong | Where | Sev | Fix (one line) |
|---|---|---|---|---|
| S1 | The card is 426 px wide and centered while the other sections are 1288 px, so the left and right edges jump | `partials/skill.html.erb:1-3` (`d-flex` wrapper instead of `row/col-12`) | Med | Use the same `row > col-12 > .section-card` wrapper as About and Projects. [IMP, TASTE `container-edges`, `row-lines`] |
| S2 | A generic logo grid of 12 icons that says nothing about depth; it's the most template-like section | `partials/skill.html.erb` | Med | Collapse it to one compact text line per group, or fold it into per-project stack chips. [IMP] |
| S3 | `<h4>` labels with trailing colons ("Languages:") skip a heading level | `partials/skill.html.erb:7,26,42,53` | Low | Use `<h3>` with no colon. [IMP detector, TASTE] |
| S4 | The `<img>` icons have no `alt` (Middleman, Netlify, Figma) | `partials/skill.html.erb:37,60,64` | Low | Add `alt=""`, since the visible label follows. [TASTE `img-alt`, IMP] |
| S5 | The "SQL" skill uses the *Azure SQL Database* icon | `partials/skill.html.erb:45` | Low | Use a neutral database icon, or text only. [MAN] |

### Projects

| # | What is wrong | Where | Sev | Fix (one line) |
|---|---|---|---|---|
| P1 | **Dead links.** The PetSpot demo and the Movie Watchlist demo both return Heroku "No such app" (404), and the PetSpot GitHub repo returns 404 | `data/projects.yml:5,6,21` | High | Redeploy or make public, or replace with a video and remove the link. [MAN] |
| P2 | Projects are the 4th section; on desktop the first one starts ~1.8 screens down | `index.html.erb:3-9` | High | Put Projects directly after the hero. [UUX portfolio pattern, IMP] |
| P3 | No stack, personal contribution or outcome per project. 3 of 5 roles are just "Developer", and the descriptions use marketing adjectives ("sleek", "user-friendly", "clean UI") | `data/projects.yml`, `partials/projects.html.erb:15-17` | High | Add `stack:` and `highlight:` fields and render chips plus one "I built / I solved" sentence. [IMP, TASTE] |
| P4 | The Robobo, Calculator and Digital Clock screenshots show `127.0.0.1:3000` / `localhost:5500` / `localhost:3000` in the browser address bar | `images/projects/robobo/robobo-1.png`, `calculator-js.png`, `digital-clock.png` | Med | Re-shoot from the deployed URL, or crop out the browser chrome. [MAN] |
| P5 | The Movie Watchlist screenshot is mostly an empty grey page | `images/projects/movie-list/movie-list-1.png` | Med | Re-shoot with data loaded (a list with posters). [MAN, IMP] |
| P6 | Links are icon-only (26×23 px), unlabeled, with no `aria-label` and pushed to the far right. Screenshots are not clickable | `partials/projects.html.erb:19-31` | High | Use labeled buttons ("Live demo ↗", "Code") and link the screenshot to the demo. [IMP, UUX, TASTE `tap-size`, FEEL] |
| P7 | Calculator and Clock (tutorial-level) get the same full-size row as PetSpot, which dilutes the perceived level, and the page *ends* on the weakest project | `data/projects.yml:25-39` | Med | Feature 2-3 projects and put the small ones in a compact row. [IMP] |
| P8 | Robobo has `url: https://www.google.com` as placeholder data (hidden because `online: false`) and no demo. It's a team repo (`Brady-Moore/robobo`) with no team context | `data/projects.yml:13-14` | Low | Remove the placeholder URL and add "Team of N, I built the X" in the highlight. [MAN, IMP] |
| P9 | Role text `#5585c7` on `#fcfcfd` is 3.68:1, which fails AA for 21 px regular text | `components/_about.scss:27-29` | Med | Darken to about `#2f5fa7` (6.1:1). [IMP detector `low-contrast`, TASTE `text-contrast`] |
| P10 | Excess vertical space: `my-5` + `mb-5` + `mt-md-5` + `.small-spacing` + `mt-5` gives ~200 px gaps between projects. The section is 3388 px tall on desktop and 3921 px on mobile | `partials/projects.html.erb:8,10,19,35` | Med | Use one spacing token between projects (~64-96 px) and remove `.small-spacing`. [IMP, TASTE `section-height`] |
| P11 | `.cards` declares a CSS grid, but the element also has Bootstrap `d-flex`, so the grid never applies. `.card-detail { width: 400px }` is overridden by `w-100` | `partials/projects.html.erb:8,14`, `components/_cards.scss:1-10` | Low | Pick one layout method and delete the other. [MAN] |
| P12 | The divider after each project is skipped by hard-coded `project.name != "Digital Clock"`, so reordering the YAML breaks it | `partials/projects.html.erb:36` | Low | Use `each_with_index` / `unless last`, or CSS `:last-child`. [IMP] |
| P13 | Role `<h5>` follows the project `<h3>`, which skips a level. Project images use alt "project image" | `partials/projects.html.erb:11,16` | Low | Make the role a `<p>` and use alt "PetSpot home screen". [IMP detector, TASTE] |
| P14 | External links use `target="_blank"` with no `rel="noopener"` and no "opens in new tab" cue | `partials/projects.html.erb:21,27`, `partials/social.html.erb:17-33` | Low | Add `rel="noopener"` and an ↗ glyph. [IMP] |
| P15 | Project screenshots range from very dark to very light (lightness 0.21-0.86) with mixed warm and cool tones, so the list feels uneven | project PNGs | Low | Frame them consistently: same device chrome, or crop to the app viewport. [TASTE `photo-set`] |

### Interaction polish (all sections)

| # | What is wrong | Where | Sev | Fix (one line) |
|---|---|---|---|---|
| I1 | Hover is an instant opacity snap (0.7 / 0.5) with no transition and no active/pressed state, so links feel inert | `components/_button.scss:7-9,31-33` | Med | `transition: opacity 150ms ease-out`, plus a subtle `:active` scale or colour change. [FEEL, UUX] |
| I2 | No hover affordance on project cards or screenshots | `components/_cards.scss:20-26` | Low | Make the screenshot a link and lift it 2 px or zoom it 1.02 on hover. [FEEL, TASTE] |
| I3 | Focus uses only the browser default thin outline. It is visible but weak on the blue banner. TASTE also flagged one Tab stop at 320 px where the focus ring isn't visible; I didn't confirm it by hand | `components/_button.scss` | Low | Add a 2 px `:focus-visible` ring in white on the banner and brand blue elsewhere. [TASTE `focus-visible`, FEEL] |
| I4 | No `text-wrap: balance/pretty`, so single words strand on the last line ("readings.", "stress-free.") and the role heading wraps unevenly at 390 px | project `<p>` / `<h5>` | Low | `text-wrap: pretty` on descriptions and `balance` on headings. [IMP detector `straggler`, FEEL] |

---

## What already works and should be kept

- **Data-driven projects.** `data/projects.yml` + one partial with an `online?` flag is clean and easy to extend, which is a good code signal. Extend it rather than replace it.
- **Responsive with no overflow.** There's no horizontal scroll at 1440, 820, 390 or 320. Columns stack text-after-image on mobile in a sensible order.
- **Real screenshots of real apps, framed consistently.** All are cropped to one size (~1380×1030) with the same radius and shadow. They show working software, not mockups. Keep the framing and re-shoot the problem ones.
- **Honest, personal voice.** Born in Brazil, raised in Japan, based in Tokyo. It's human and specific. `copy-lint` found 0 FAIL / 0 WARN (no slop words or stock phrases).
- **A warm face up front and a calm single-accent colour.** The photo makes it personal, and the blue is restrained.
- **Visible focus and smooth scrolling.** The browser focus ring isn't suppressed on links, and `scroll-behavior: smooth` is on.

---

## Scores from the skills

- **impeccable heuristics:** 16/32 (Nielsen 7 and 10 are n/a for a portfolio). That is 50%, the bottom of "Acceptable". The weakest areas are recognition over recall (icon-only actions) and consistency.
- **impeccable detector:**
  - ERB source scan found 0, but ERB only gets a regex scan, so it's an undercount.
  - URL scans found 11 at 1440 and 11 at 390: `skipped-heading` ×7, `low-contrast` ×1 (5 elements), `line-length`, `straggler` ×2, `unbalanced-heading`.
- **design-taste consistency:** 56 FAIL / 17 WARN at 1440 and 390. Many FAILs are its company-landing-page rules, which I left out of the report as not applicable (see below). The ones that apply are merged above: `cta`, `a11y-name`, `tap-size`, `text-contrast`, `heading-order`, `lang`, `img-alt`, `container-edges`, `body-size`, `heading-scale`, `photo-weight` and `share-meta`.

---

## Skills that could not run fully, and why

- **impeccable critique:**
  - Ran as two isolated sub-agents as required.
  - The ERB source scan is regex-only: element rules like contrast and tiny text don't run on `.erb`. The URL scans covered that gap.
  - The live overlay injection (`live-server`) and the snapshot persistence to `.impeccable/critique/` were **skipped** because you asked for no file changes beyond this report. The closing questions were skipped because you'll choose the fixes after reading.
- **design-taste-frontend:**
  - It is built to *create* company and product sites, so its build, deal and gate workflow doesn't apply to a review, and running `gate.mjs` would write `.taste-skill/` into the repo. I ran only its read-only checkers, `copy-lint` and `consistency.mjs`, on a copy of the rendered page in a temp folder.
  - Rules that assume a marketing landing page are reported nowhere above, because they don't fit a personal portfolio: one section per screen, the hero filling the first screen, `copy-headline` wanting the h1 to name "what is sold", `copy-headings`, `moment-none` and `no-visual`.
  - `centre-axis` (centred text 110 px off-axis at 390) was not confirmed by hand and is left out.
- **Chrome DevTools MCP:** failed to connect (`Target closed`). I used Playwright with the cached headless Chromium instead, after adding its missing system libraries (`libnss3`, `libnspr4`, `libasound`) in a temp folder, without sudo.
- **ui-ux-pro-max** and **make-interfaces-feel-better:** ran fully. They are guideline and checklist skills with no failures.

## What was not checked

- Real-device testing (iOS Safari, Android Chrome) and real network throttling. Load times above are from a local server.
- A Lighthouse performance score: the DevTools MCP was unavailable.
- Whether the PetSpot repo is private, renamed or deleted (from outside, GitHub returns 404 either way).
- LinkedIn returns HTTP 999 to non-browser requests, so that link wasn't verified.
- The production site at pqsportfolio.netlify.app may differ from the local working tree, which has uncommitted CDN version bumps in `layout.erb`.
