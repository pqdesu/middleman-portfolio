# Portfolio redesign: full report

**Date:** 2026-12-22
**Live site:** https://pqsportfolio.netlify.app
**Pull request:** https://github.com/pqdesu/middleman-portfolio/pull/42 (merged)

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
13. [Known limits and next steps](#13-known-limits-and-next-steps)
14. [How to change common things](#14-how-to-change-common-things)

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
2. The background was removed with a tool running on this computer. The photo was not uploaded anywhere.
3. It was cropped so the face sits in the middle of the panel.
4. It was saved as `portrait.webp`, 864 × 954px and 48 KB.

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
| `source/images/portfolio-preview.jpg` | Replaced. The picture shown when the site is shared |
| `source/images/pfp.webp` | **Deleted.** Old portrait |
| `source/images/bg-image-gemini.webp` | **Deleted.** Old background pattern |
| `source/images/middleman-icon.jpg` | **Deleted.** Old skill logo |

Deleted files are still in the git history.

## 12. Checks

All in Chrome 158 on Linux.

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

**Not tested:** Safari, Firefox, and how smooth the animation is on a slower device. Phone and tablet sizes were simulated in Chrome.

## 13. Known limits and next steps

**Limits**

- The fork is built for exactly two projects. A fourth large project needs a small change in `source/partials/projects.html.erb`. Small projects can be added freely.
- The site needs Ruby 4.0.9 to build, as set in `.ruby-version`.

**Next steps, most useful first**

1. **Bring PetSpot back.** It is the lead project, but visitors cannot try it or read its code. Before making the repo public, check it for passwords and API keys, including in older commits.
2. **Redeploy Movie Watchlist's demo.**
3. **Check the site in Safari and Firefox.**

## 14. How to change common things

| To do this | Change this |
|---|---|
| Show a demo button again | In `data/projects.yml`, set `online: true` and check the `url` |
| Show PetSpot's code button again | In `data/projects.yml`, remove the `#` before `github:` |
| Change a project's line colour | In `data/projects.yml`, change `color` |
| Add a small project | In `data/projects.yml`, copy the Calculator entry and keep `small: true` |
| Change the lead project | In `data/projects.yml`, move it to the top. It needs a `color`, and looks best with two `gallery` images |
| Change the background | `$bg-color` in `config/_colors.scss`, and `theme-color` in `source/layouts/layout.erb` |
| Edit the skills | The list at the top of `source/partials/skill.html.erb` |
| Edit the career stops | The list in `source/partials/about.html.erb` |
| Make blocks fade faster or slower | The `800ms` and `500ms` values in `components/_reveal.scss` |
| Preview the site | Run `bundle exec middleman`, then open http://localhost:4567 |
