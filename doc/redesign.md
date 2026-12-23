# Portfolio redesign: full report

**Status:** The redesign is done and live. Seven points are open, as of 2026-12-23.
**Live site:** https://pqsportfolio.netlify.app
**Code:** https://github.com/pqdesu/middleman-portfolio/pull/42, merged into `master` on 2026-12-22. To see every change, run `git diff f5604ba 39aa7fe`.

## Start here

This is a one-page portfolio built with Middleman (Ruby), Sass and Bootstrap's CSS. In December 2026 it was redesigned around a line of light that draws itself as you scroll. Nothing is half-built. What remains is content, dead demos and browser testing.

- **To continue the work,** go to [Open points](#13-open-points). Points 1 to 4 need Pedro first. Points 5 and 6 can start now.
- **To edit the site,** read [How to change common things](#14-how-to-change-common-things) and [Good to know](#15-good-to-know) first.

| To do this | Run this from the project folder |
|---|---|
| Install | `bundle install`, with Ruby 4.0.9 |
| Preview | `bundle exec middleman`, then open http://localhost:4567 |
| Build | `bundle exec middleman build`. It should end with "Project built successfully" |
| Test | The steps in [section 12](#12-checks) |
| Publish | Merge into `master`. Netlify then builds and publishes the site |

## Contents

1. [Summary](#1-summary)
2. [Before and after](#2-before-and-after)
3. [How the work went](#3-how-the-work-went)
4. [The idea](#4-the-idea)
5. [Visual design](#5-visual-design)
6. [Changes section by section](#6-changes-section-by-section)
7. [Animation](#7-animation)
8. [Decision log](#8-decision-log)
9. [Problems found and fixed](#9-problems-found-and-fixed)
10. [Text and link changes](#10-text-and-link-changes)
11. [Changes file by file](#11-changes-file-by-file)
12. [Checks](#12-checks)
13. [Open points](#13-open-points)
14. [How to change common things](#14-how-to-change-common-things)
15. [Good to know](#15-good-to-know)

## 1. Summary

The page was redesigned from top to bottom to look sleek, modern and futuristic, with animation on scroll, on button clicks and when lists appear. All the project, About and contact information stayed, apart from the small edits in [section 10](#10-text-and-link-changes).

The tools did not change: Middleman, Sass and Bootstrap's CSS. The animations use CSS and 16 lines of JavaScript, with no animation library.

| | Before | After |
|---|---|---|
| Requests to load the page | 30 | 15 |
| Page weight | 584 KB | 565 KB |
| Font families | 3 | 1 |
| Files loaded from the jsDelivr CDN | 11 | 0 |
| Project links leading to a 404 | 3 buttons and 2 screenshots | 0 |

Requests and weight were measured on Netlify at 1440px wide, after scrolling the whole page, without Google Tag Manager or Netlify's own preview toolbar.

## 2. Before and after

![The old page on the left, the new page on the right](images/redesign-before-after.webp)

The picture on the right shows the line fully lit. On the real page it draws as you scroll.

## 3. How the work went

1. **Plan.** The code, the live site, the screenshots and `doc/design-audit.md` were reviewed first. The plan was written using the `impeccable`, `animate` and `choreograph` design skills.
2. **First version.** Only the menu, hero and PetSpot section were built, so the look could be judged before the rest.
3. **Feedback from Pedro.** Build the rest, make everything smoother, make the background lighter than black, and centre the photo.
4. **Full version.** The remaining sections were built and the feedback applied everywhere.
5. **Links.** Pedro chose to hide the dead project buttons.
6. **Release.** The work was committed, reviewed on Netlify's preview, and merged.

What Pedro asked for, and where it stands:

| Request | Status |
|---|---|
| A sleek, modern design | Done |
| Animation on scroll, on button clicks and when lists appear | Done |
| A futuristic look | Done |
| Everything smoother | Done in Chrome. Not tested on slow devices, see [open point 5](#5-test-in-other-browsers-and-on-real-devices) |
| A background lighter than black | Done |
| A centred photo | Done |
| Hide the dead project buttons | Done. Restoring them is [open point 1](#1-petspot-has-no-working-link) and [2](#2-movie-watchlists-demo-is-down) |
| A detailed record of the changes and decisions | Done, this document |

## 4. The idea

**One line of light runs down the page, like a Tokyo train map at night.** It starts under the portrait, each section is a stop, and it ends at the email address. Along the way it takes the colour of each project.

Why this idea:

- **It is personal.** The career in the About text is already a route: Brazil, Japan, production manager, developer. The site is for work in Tokyo.
- **It gives the scroll animation a purpose.** The line shows how far down the page you are.
- **It looks futuristic without the usual effects.** Neon grids, glass panels and purple gradients are common on developer portfolios, so they were avoided.

## 5. Visual design

### Colours

Defined in `assets/stylesheets/config/_colors.scss`.

| Use | Before | After |
|---|---|---|
| Page background | `#f7f7f7` with a pattern image | `#181d27`, slate navy |
| Main text | `#1f2937` | `#eef2f6` |
| Secondary text | Mixed greys and blue | `#a7b2c2` |
| Links, buttons and portrait panel | `#2f5fa7` | `#5b8cff` |
| Hovered main button | `#244a82` or `#e8eef8` | `#86aaff` |
| Tech tags and hovered buttons | `#e8eef8` tags | `#252c39` |
| Borders and the unlit line | `#cccccc`, `#e6e6e6` | `#3b4556` |

Line colours, set per project in `data/projects.yml`:

| Project | Colour | Taken from |
|---|---|---|
| PetSpot | `#f9ce60` | The yellow in the app |
| Robobo | `#8fb8f0` | A lighter version of the app's blue |
| Movie Watchlist | `#ff7466` | The red of the popcorn box |
| Everything else | `#5b8cff` | The site's own blue |

### Type

- **Before:** Comfortaa for the name, Baloo 2 for headings and Inter for text.
- **After:** Archivo for everything. Headings use its extra-wide setting (125%) and text uses normal width.

| Text | Size |
|---|---|
| Name | 48 to 120px, depending on the screen |
| PetSpot, About Me, Skills, Get in touch | 40 to 88px |
| Robobo, Movie Watchlist | 32 to 44px |
| Projects, Small experiments, small project names | 24px |
| Descriptions | 16 to 18px |

### Shapes and layout

- White cards, centred headings and blue divider bars were removed. Everything is left-aligned to one edge beside the line.
- Buttons are fully rounded, to match the line. Tech tags have small corners (8px) so they do not look clickable.
- Screenshots have 16px corners and a soft shadow.
- Text selection, the scrollbar and focus outlines use the site's colours.

## 6. Changes section by section

### Menu

- **Before:** scrolled away with the page.
- **After:** stays at the top. Links are grey and turn white on hover.
- **Why:** the page is long, so the menu should always be reachable. Jumping to a section leaves room so the menu does not cover its heading.

### Hero

- **Before:** a blue rounded banner with a 200px round photo. Part of the "le wagon" sign showed behind it.
- **After:** the name on two very large lines, the role, two buttons and three icons on the left. On the right, a cut-out portrait stands on a blue panel, and the line starts underneath it.
- **On phones:** the portrait moves below the text and fills the same width.

How the portrait was made:

1. The original 3877px photo was recovered from the git history.
2. The background was removed with the Python tool `rembg` and its `isnet-general-use` model, running locally. The photo was not uploaded anywhere. The larger `birefnet-portrait` model crashed, probably from lack of memory.
3. The cut-out had a dark fringe, so only its mask was kept and applied to the original photo.
4. It was cropped so the face sits in the middle of the panel.
5. It was saved as `portrait.webp`, 864 × 954px and 48 KB.

To get the original photo back, run `git show 60d7e81:source/images/pfp.jpg > pfp.jpg`.

### PetSpot

- **Before:** the same half-width layout as the other projects.
- **After:** full width. One large screenshot, with the two others stacked beside it at the same total height. The description and tech tags sit below.
- **Why:** it is the lead project, so it gets the most space.

### Robobo and Movie Watchlist

- **Before:** one above the other. The lower 40% of each main screenshot was empty.
- **After:** side by side. The line splits in two, blue for Robobo and red for Movie Watchlist. The empty part of each main screenshot is cropped.
- **On tablets and phones (below 992px):** they stack, and the line stays single and changes colour.

### Calculator and Digital Clock

- **Before:** two cards with screenshots as large as the main projects.
- **After:** compact rows with a small screenshot, a description, and the tags and buttons.
- **Why:** they are small exercises and should not compete with the main projects.

### About

- **Before:** centred text in a white card.
- **After:** four stops on the line (Born in Brazil, Raised in Japan, Production Manager, Full-Stack Developer) beside the same text.
- **Why:** the career change is quick to read. The stops repeat what the text says, with no new facts or dates.

### Skills

- **Before:** 12 logos in four groups. Ten logos came from an outside CDN.
- **After:** four rows of large text with the same groups and the same skills.
- **Why:** text is faster to read, matches the design and loads nothing extra.

### Contact

- **Before:** four buttons, with the email in small text that was not a link.
- **After:** the email is large and clickable, and the line ends there. LinkedIn, GitHub and Instagram buttons follow.
- **Why:** emailing is the main action on the page. The "Email me" button was removed because the address now does the same job.

## 7. Animation

### When the page loads

| Element | Movement | Length | Starts at |
|---|---|---|---|
| Name | Rises 28px and fades in | 900ms | 0ms |
| Portrait | Fades in | 900ms | 0ms |
| Role | Rises 20px and fades in | 900ms | 100ms |
| Buttons and icons | Rise 14px and fade in | 900ms | 180ms |
| Line | Runs left from the portrait, then bends down | 1200ms | 200ms |

The most important element moves first and furthest. The rest follow closely, so it reads as one movement.

### When scrolling

| Element | Movement | Length |
|---|---|---|
| Line | Its tip stays 60% of the way down the screen | Follows the scroll |
| Stops | Grow slightly and light up as the tip passes | Follows the scroll |
| Fork | The red branch runs across, then catches up with the blue one | Follows the scroll |
| Screenshots and the About text | Rise 32px and fade in, once | 800ms |
| Tech tags and skill rows | Rise 12px and fade in one after another, once | 500ms each, all started within 200ms |

Blocks appear once they reach 85% of the way down the screen.

### Buttons and links

| Action | Response | Length |
|---|---|---|
| Press a button | Shrinks to 97% | 100ms |
| Hover over a button | Colour changes | 220ms |
| Hover over "Live demo" | The arrow moves 2px up and right | 220ms |
| Hover over a screenshot | Lifts 4px | 300ms |

### What does not move

Headings, project descriptions and the menu do not animate on scroll. If everything moved, the page would be tiring to read and nothing would stand out.

### When animation is not available

- **Reduced motion turned on:** movement is replaced by simple fades, and the line is fully lit.
- **Browser without scroll-linked animation:** the line is fully lit. Everything else works.
- **JavaScript off:** everything is visible from the start.

### How the line works

- Each section with the class `leg` draws its own stretch of the line at full brightness. A grey cover sits on top and shrinks as you scroll.
- The cover is animated instead of the line so the colours can blend from one section to the next without stretching.
- Each heading with the class `stop` gets a circle on the line.
- The timing comes from a CSS feature called a view timeline, so no JavaScript runs while you scroll.

## 8. Decision log

**Asked for** means Pedro requested it. **Planned** means it was in the plan Pedro approved. **During the build** means it was decided while building, then shown to Pedro.

| # | Decision | Origin | Instead of | Reason |
|---|---|---|---|---|
| 1 | Sleek, modern, futuristic look | Asked for | Keeping the old style | The goal of the project |
| 2 | Animate scrolling, buttons and lists | Asked for | A static page | The goal of the project |
| 3 | One line of light as the main idea | Planned | Neon grid, glass panels, 3D | Personal, and gives the scroll a purpose |
| 4 | Keep Middleman, Sass and Bootstrap's CSS | Planned | Moving to a new framework | Nothing in the design needed one |
| 5 | No animation library | Planned | GSAP or Motion | CSS does the job with less to load and maintain |
| 6 | One font family | Planned | Three families | More consistent, and slightly lighter |
| 7 | Text rows for skills | Planned | Logos | Faster to read, no outside images |
| 8 | Project colours in `data/projects.yml` | During the build | Colours in the stylesheet | All the project information stays in one file |
| 9 | Blue panel behind the portrait | During the build | Portrait directly on the page | Black hair disappeared against the dark page |
| 10 | Fork the line for two projects | During the build | Two stacked projects | Shorter page, and each project keeps its colour |
| 11 | Background `#181d27` | Asked for | `#0a0d12` in the first version | Pedro wanted it lighter than black |
| 12 | Face centred in the panel, and panel lined up with the text on phones | Asked for | Body centred, panel to the right | The turned head made the photo look off-centre |
| 13 | Softer, longer animations | Asked for | Faster ones in the first version | Pedro wanted everything smoother |
| 14 | Screenshots fade and rise | During the build | Uncovering from top to bottom | The hard edge looked abrupt, and fading is lighter work for the browser |
| 15 | Line colours blend | During the build | A sharp change at each project | Part of making it smoother |
| 16 | Email address as the main link | During the build | A separate "Email me" button | Two controls did the same thing |
| 17 | Hide dead links | Asked for | Leaving or restoring them | A visitor should not land on an error page |
| 18 | PetSpot's screenshot opens full size | During the build | Linking to a dead page | PetSpot has no working link at the moment |

**Left out on purpose:** a light/dark switch, page transitions, 3D effects, a custom cursor and a smooth-scrolling library. Nobody asked for them, and each adds weight or something to maintain.

## 9. Problems found and fixed

| Problem | Fix |
|---|---|
| Dark fringe around the shirt in the cut-out | Rebuilt the edges from the original photo |
| PetSpot's screenshots ended at different heights | The large one now stretches to match the pair |
| Large headings looked slightly indented | Shifted left so the letters line up with the text below |
| The first animation style hid keyboard focus outlines | Fixed, then removed with the switch to fading |
| PetSpot's main screenshot skipped its animation on some laptops | Blocks now start hidden from 85% of the screen height, not 100% |
| Blocks stayed hidden if you jumped past them | They now appear as soon as they are passed |
| The email was wider than its column on some tablets | Its size now depends on the column, not the window |
| Robobo's second screenshot was badly cropped around 1000px wide | It keeps its own shape |
| The red branch started as a thin sliver | It now starts at full thickness |

## 10. Text and link changes

### Text

- "Petspot" was corrected to "PetSpot".
- "a AI-powered app" was corrected to "an AI-powered app".
- The four career stops were added to About, using facts already in the text.
- The "Email me" button was removed.

### Links hidden

| Link | Problem on 2026-12-22 |
|---|---|
| PetSpot demo | Heroku: "No such app" |
| PetSpot code | 404. The repo was renamed and is private |
| Movie Watchlist demo | Heroku: "No such app" |

[Section 14](#14-how-to-change-common-things) explains how to bring them back.

### Where screenshots link now

- **With a demo:** the demo.
- **Without a demo:** the code on GitHub.
- **With neither:** the full-size image.

## 11. Changes file by file

### Styles, in `assets/stylesheets/`

| File | Change |
|---|---|
| `components/_route.scss` | **New.** The line, stops, fork and their scroll animation |
| `components/_reveal.scss` | **New.** Fading in blocks and lists |
| `components/_contact.scss` | **New.** Contact section and large email |
| `components/_banner.scss` | Rewritten. Hero layout and opening animation |
| `components/_button.scss` | Rewritten. One shared button style with press and hover |
| `components/_cards.scss` | Rewritten. Screenshots, tags and the three project layouts |
| `components/_about.scss` | Rewritten. Career stops and text columns |
| `components/_skills.scss` | Rewritten. Text rows |
| `components/_nav.scss` | Menu stays at the top, new colours |
| `components/_icon.scss` | Removed the unused skill icon style |
| `components/_index.scss` | Loads the new files |
| `components/_avatar.scss` | **Deleted.** The round photo is gone |
| `config/_colors.scss` | New colours |
| `config/_fonts.scss` | One font, three heading sizes |
| `config/_bootstrap_variables.scss` | Added the line width and two animation curves |
| `pages/_home.scss` | Dark page settings, selection, scrollbar and focus colours. Removed the background image and cards |

### Page templates, in `source/`

| File | Change |
|---|---|
| `partials/project_lead.html.erb` | **New.** The full-width project |
| `partials/project.html.erb` | **New.** The two side-by-side projects |
| `partials/gallery_shot.html.erb` | **New.** An extra screenshot, shared by both layouts |
| `partials/projects.html.erb` | Rebuilt around the three project layouts |
| `partials/project_shot.html.erb` | Chooses between demo, code and full-size image |
| `partials/project_links.html.erb` | Hides missing links, and marks tags as an animated list |
| `partials/banner.html.erb` | New hero |
| `partials/about.html.erb` | Added the career stops |
| `partials/skill.html.erb` | Skills are now one short list in the file |
| `partials/contact.html.erb` | Large email link, three buttons |
| `partials/nav.html.erb` | Full-width background for the fixed menu |
| `partials/social.html.erb` | Icons always left-aligned |
| `partials/icons.html.erb` | Removed the unused database icon |
| `layouts/layout.erb` | New font and browser theme colour. Removed Bootstrap's JavaScript, which nothing used |
| `index.html.erb` | Added the class that sets up the line |
| `javascripts/site.js` | Was empty. Now shows blocks as they scroll into view |

### Data and images

| File | Change |
|---|---|
| `data/projects.yml` | Line colours, hidden links and two typo fixes |
| `source/images/portrait.webp` | **New.** Cut-out portrait |
| `source/images/portfolio-preview.jpg` | Replaced. The picture shown when the site is shared: a 1200 × 630px screenshot of the new hero |
| `source/images/pfp.webp` | **Deleted.** Old portrait |
| `source/images/bg-image-gemini.webp` | **Deleted.** Old background pattern |
| `source/images/middleman-icon.jpg` | **Deleted.** Old skill logo |

Deleted files are still in the git history.

## 12. Checks

All in Chrome 158 on Linux, on 2026-12-22. The build, page widths and links were checked again on 2026-12-23.

| Check | Result |
|---|---|
| Layout at 320, 360, 390, 768, 820, 991, 992, 1200 and 1440px | Nothing overflows sideways |
| Text contrast | Main text 15:1, tags 12.5:1, secondary text 7.9:1, main buttons 5.3:1. The accessibility minimum is 4.5:1 |
| Keyboard | All 27 stops have a visible outline |
| Menu links | Land with the heading clear of the menu |
| Jumping to the end of the page | Nothing stays hidden |
| Reduced motion | Line fully lit, no movement |
| JavaScript off | Nothing hidden |
| Links | All web links load, except LinkedIn, which blocks automated checks |
| Production build | Succeeds |
| Live site after the merge | New design, files loading, dead links gone |

**Not tested:** Safari, Firefox, real phones, and how smooth the animation is on a slower device. Phone and tablet sizes were simulated in Chrome. Pedro approved the look on 2026-12-22, but which device and browser they used was not recorded.

### How to repeat the checks

The project has no automated tests. The scripts used for the redesign were temporary and are gone. These steps replace them.

**Page widths.** This opens the built page at nine widths and reports any that scroll sideways. It needs Chrome and Python 3. Every width should say `ok`.

```bash
bundle exec middleman build
cat > build/widths.html <<'EOF'
<body><script>
const sizes = [320, 360, 390, 768, 820, 991, 992, 1200, 1440];
const check = (w) => new Promise((done) => {
  const f = Object.assign(document.createElement("iframe"), { src: "index.html", width: w, height: 900 });
  f.onload = () => done(`${w}: ${f.contentDocument.documentElement.scrollWidth > w ? "TOO WIDE" : "ok"}`);
  document.body.append(f);
});
Promise.all(sizes.map(check)).then((r) => { document.title = r.join(", "); });
</script></body>
EOF
python3 -m http.server 4599 -d build >/dev/null 2>&1 & SERVER=$!
sleep 1
google-chrome --headless=new --disable-gpu --virtual-time-budget=8000 --dump-dom http://127.0.0.1:4599/widths.html 2>/dev/null | grep -o '<title>[^<]*'
kill $SERVER
rm build/widths.html
```

**Links.** Every line should start with 200, except LinkedIn, which answers 999 to automated checks.

```bash
grep -oE 'href="https?://[^"]+"' build/index.html | cut -d'"' -f2 | grep -v 'fonts\.' | sort -u |
  while read -r u; do echo "$(curl -sSL -m 15 -o /dev/null -w '%{http_code}' "$u") $u"; done
```

**By hand, in the browser:**

| Check | How | Good result |
|---|---|---|
| Nothing stays hidden | Press End, then run `document.querySelectorAll('.is-waiting').length` in the console | `0` |
| The line | Scroll slowly from top to bottom | The tip stays 60% of the way down the screen, and the line is fully lit at the end |
| Menu | Click Projects, About and Contact | Each heading is visible below the menu |
| Keyboard | Press Tab through the page | Every link shows an outline |
| Reduced motion | In DevTools, open Rendering and emulate `prefers-reduced-motion: reduce`, then reload | The line is fully lit and nothing moves |
| JavaScript off | Turn it off in DevTools and reload | All content is visible |

## 13. Open points

Checked against the code, the live links and `doc/design-audit.md` on 2026-12-23. The audit's other findings are fixed, except for two small ones left as they are: images have no smaller versions for phones (G10), and the screenshots vary in brightness (P15).

| # | Point | Status | Needs |
|---|---|---|---|
| 1 | PetSpot has no working link | Blocked | Pedro |
| 2 | Movie Watchlist's demo is down | Blocked | Pedro |
| 3 | There is no résumé | Not started | Pedro |
| 4 | Projects do not say what Pedro did | Partly done | Pedro |
| 5 | Test in other browsers and on real devices | Not started | Agent, or Pedro for real devices |
| 6 | A fourth large project makes one disappear | Not started | Agent |
| 7 | Issue 35 is still open on GitHub | Ready to close | Pedro |

### 1. PetSpot has no working link

- **What is missing:** a visitor cannot try the lead project or read its code.
- **Status:** blocked. The buttons are hidden, and the screenshot opens full size instead.
- **Why it is open:** the Heroku app no longer exists, and the repo is private. Both belong to Pedro.
- **Next step:** Pedro chooses to make the repo public, redeploy the demo, or both. Before making it public, search its whole history for passwords and API keys, including the Mapbox key, and replace any that were ever committed.
- **Then:** in `data/projects.yml`, remove the `#` before PetSpot's `github:`. For the demo, update `url` and set `online: true`.
- **Done when:** the buttons show on the page and their links return 200.

### 2. Movie Watchlist's demo is down

- **What is missing:** a working demo, and a screenshot that shows the app in use.
- **Status:** blocked. The demo button is hidden, and the code button works. The bottom 40% of the screenshot is empty, so the page crops it.
- **Why it is open:** the Heroku app no longer exists. Hosting needs Pedro's account and the app's Cloudinary and TMDb keys.
- **Next step:** Pedro chooses a host and redeploys https://github.com/pqdesu/rails-watch-list.
- **Then:** in `data/projects.yml`, update `url` and set `online: true`. Add enough lists to fill the screen, and replace `source/images/projects/movie-list/movie-list-1.webp` with a 1200 × 820px WebP without the browser's frame.
- **Done when:** "Live demo" shows on the page and its link returns 200.

### 3. There is no résumé

- **What is missing:** a résumé for recruiters to download. The audit rated this High (finding H2).
- **Status:** not started. The site has no PDF and no link to one.
- **Why it is open:** only Pedro can supply it. It was outside the redesign request.
- **Next step:** Pedro provides a PDF. It will be public, so leave out the home address and phone number.
- **Then:** save it as `source/resume.pdf`. Add a "Résumé" button in `source/partials/banner.html.erb` and `source/partials/contact.html.erb`, using the class `button-project`.
- **Done when:** the button opens the PDF on the live site, and the page widths check still passes.

### 4. Projects do not say what Pedro did

- **What is missing:** one sentence per project on what Pedro built, and one result or problem solved. The audit rated this High (findings P3 and P8).
- **Status:** partly done. Roles and tech tags are there. The descriptions still describe the app, with words like "user-friendly" and "sleek". Robobo and PetSpot do not mention the size of the team.
- **Why it is open:** the facts have to come from Pedro. They must not be guessed.
- **Next step:** ask Pedro, for PetSpot, Robobo and Movie Watchlist: what did you build yourself, what was hard, and how many people were on the team?
- **Then:** rewrite each `description` in `data/projects.yml`.
- **Done when:** each large project states a personal contribution that Pedro has confirmed.

### 5. Test in other browsers and on real devices

- **What is missing:** proof that the page works outside Chrome on Linux.
- **Status:** not started.
- **Why it is open:** the redesign was tested on a computer with only Chrome.
- **Next step:** open the live site in Firefox and Safari, on an iPhone and on an Android phone. Follow the "By hand" table in [section 12](#12-checks).
- **What to expect:** a browser without scroll-linked animation shows the line fully lit from the start. That is intended. Look closely at the fork, the large email address, the menu while scrolling, and smoothness on an older phone.
- **Done when:** each browser and device has a line in section 12 with its version and result, and any faults are fixed or listed here.

### 6. A fourth large project makes one disappear

- **What is missing:** support for more or fewer than three large projects.
- **Status:** not started. It causes no harm with the current three.
- **Why it is open:** the fork in the line was designed for exactly two projects.
- **The fault:** `source/partials/projects.html.erb` shows only the first and last project after the lead. With four large projects the third one vanishes without an error. With only two, the second shows twice. Both were confirmed on 2026-12-23 in a test copy: Movie Watchlist disappeared, and Robobo showed twice.
- **Next step:** fork only the first two projects after the lead, and show any others full width below them using `partials/project`. With just one, skip the fork.
- **Done when:** the page shows every project exactly once with two, three and four large projects, and the page widths check passes.

### 7. Issue 35 is still open on GitHub

- **What is missing:** closing https://github.com/pqdesu/middleman-portfolio/issues/35, "Put effects on the page to be more dynamic".
- **Status:** ready to close. The redesign does what it asks.
- **Next step:** Pedro closes it, or asks an agent to, with a link to pull request 42.
- **Done when:** the issue is closed.

### Ideas nobody asked for

- Replace `README.md`. It still belongs to the template the site started from.
- Update the sharing description in `source/layouts/layout.erb`. It still mentions "bootcamp projects".
- Run the page widths and links checks automatically on each pull request.

## 14. How to change common things

| To do this | Change this |
|---|---|
| Show a demo button again | In `data/projects.yml`, set `online: true` and check the `url` |
| Show PetSpot's code button again | In `data/projects.yml`, remove the `#` before `github:` |
| Change a project's line colour | In `data/projects.yml`, change `color` |
| Add a small project | In `data/projects.yml`, copy the Calculator entry and keep `small: true` |
| Add a fourth large project | Fix [open point 6](#6-a-fourth-large-project-makes-one-disappear) first |
| Change the lead project | In `data/projects.yml`, move it to the top. It needs a `color`, and looks best with two `gallery` images |
| Change the background | `$bg-color` in `config/_colors.scss`, and `theme-color` in `source/layouts/layout.erb` |
| Edit the skills | The list at the top of `source/partials/skill.html.erb` |
| Edit the career stops | The list in `source/partials/about.html.erb` |
| Make blocks fade faster or slower | The `800ms` and `500ms` values in `components/_reveal.scss` |

## 15. Good to know

- **Do not follow "Init a new project" in `README.md`.** It is for starting a new site from the template, and one of its steps deletes the git history.
- **The background colour is in two places.** Change `$bg-color` and `theme-color` together, or the browser bar will not match the page.
- **The fork's timing depends on its size.** In `components/_route.scss`, the values `300%`, `7rem`, `5.5rem` and `8.5rem` were tuned for `--bend: 3.5rem`. If one changes, check the others by scrolling slowly.
- **The line's height on the screen is set three times.** `view(block 60% 40%)` appears three times in `components/_route.scss` and must match.
- **The email address sizes itself to its column,** using `cqi` units. Units based on the window (`vw`) made it overflow on tablets.
- **Screenshots have empty `alt` text on purpose.** The link around each one already describes it to screen readers.
- **Test button animation in a visible tab.** Browsers pause animation in background tabs, which looks like a fault.
- **Netlify's previews add their own toolbar.** Use the live site or a local build for screenshots and page weight.
