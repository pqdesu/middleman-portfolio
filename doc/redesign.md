# Portfolio redesign

**Date:** 2026-12-22
**Goal:** a sleek, modern, futuristic look, with animation on scroll, on button clicks and when lists appear.
**Stack:** unchanged. Middleman, Sass and Bootstrap's CSS, plus about 20 lines of JavaScript. No animation library.

## The idea

One line of light runs down the page, like a Tokyo train map at night. It starts under the portrait, draws itself as you scroll, and each section is a stop. It takes each project's colour along the way and ends at the email address.

It looks futuristic without the usual neon grid and glass panels, and it fits the story on the page: Brazil, Japan, production manager, developer in Tokyo.

## What changed

| Section | Before | Now |
|---|---|---|
| Menu | Scrolled away | Stays at the top |
| Hero | Blue banner, small round photo | Very large name, cut-out portrait on a blue panel, start of the line |
| PetSpot | Same layout as the other projects | Full width, one large screenshot and two stacked beside it |
| Robobo, Movie Watchlist | Stacked, half-empty screenshots | Side by side where the line forks, main screenshots cropped |
| Calculator, Digital Clock | Two large cards | Compact rows |
| About | Centred text in a card | Four career stops on the line, next to the same text |
| Skills | Logo grid, 10 images from a CDN | Large text rows |
| Contact | Small, unlinked email under four buttons | Large, clickable email where the line ends |

## Decisions

### Requested by Pedro

- **Futuristic, sleek and modern**, with scroll, button and list animations.
- **Background lighter than black.** The first version was `#0a0d12`; it is now `#181d27`.
- **Photo centred.** The face is now in the middle of the panel, and on phones the panel lines up with the text.
- **Smoother overall.** See "Motion" below.
- **Dead project buttons hidden** instead of left broken.

### Design

- **Blue panel behind the portrait.** Black hair disappears against a dark page.
- **Portrait cut out from the original photo.** The old one showed part of the Le Wagon sign. The original came from the git history, and the background was removed on this computer, so the photo was not uploaded anywhere.
- **One font family, Archivo**, instead of three. Extra-wide for headings, normal width for text.
- **Project colours live in `data/projects.yml`** (`color:`), so the line follows the data.
- **"Email me" button removed.** The email address itself is now the link.
- **No invented facts.** The career stops only use what the About text already said, with no dates added.

### Motion

| When | What happens |
|---|---|
| Page loads | Name, role and buttons rise in turn, the portrait fades in, the line runs left and bends down |
| Scrolling | The line's tip stays 60% of the way down the screen, and stops light up as it passes |
| Screenshots and the About text | Fade and glide up once, 800ms |
| Lists | Arrive in a quick wave, once |
| Buttons | Press in on click; the "Live demo" arrow moves 2px on hover |

- **Screenshots fade up instead of being wiped in.** The first version uncovered them with a hard edge. The fade looks softer and is lighter work for the browser.
- **Headings, project descriptions and the menu do not animate** on scroll, so the page stays easy to read.
- **Each block animates once**, so scrolling back up does not replay it.
- **Fallbacks:** browsers without scroll-linked animation show the line fully lit. Reduced motion gets simple fades. Without JavaScript, everything is visible.

### Left out on purpose

A light/dark switch, page transitions, 3D effects, a custom cursor and a scrolling library. None were requested, and each adds weight or risk.

## Links hidden

| Link | Problem on 2026-12-22 | To bring it back |
|---|---|---|
| PetSpot demo | Heroku: "No such app" | Redeploy, then set `online: true` |
| PetSpot code | The repo was renamed and is private | Make it public, then uncomment `github:` |
| Movie Watchlist demo | Heroku: "No such app" | Redeploy, then set `online: true` |

All of these are in `data/projects.yml`. Update `url:` too if a demo's address changes. A project screenshot opens the demo, or the code if there is no demo, or the full-size image if there is neither.

## Clean-up

- Removed the old portrait, background image, Middleman logo, unused styles and Bootstrap's JavaScript, which nothing used.
- Replaced the share image and updated the browser theme colour.
- Fixed two typos: "Petspot" and "a AI-powered".

## Where things are

| File | Purpose |
|---|---|
| `assets/stylesheets/components/_route.scss` | The line, its stops and the fork |
| `assets/stylesheets/components/_reveal.scss` and `source/javascripts/site.js` | Blocks and lists appearing on scroll |
| `assets/stylesheets/components/_banner.scss` | Hero and opening animation |
| `assets/stylesheets/config/_colors.scss` | Colours |
| `source/partials/project_lead.html.erb` | The full-width project |
| `source/partials/project.html.erb` | The two side-by-side projects |

## Checks

Tested in Chrome 158 on Linux:

- No sideways overflow at the widths tested, from 320 to 1440px.
- Lowest text contrast measured: 5.3:1. The accessibility minimum for normal text is 4.5:1.
- Every keyboard stop has a visible outline.
- Jumping down the page leaves nothing hidden.
- Reduced motion and no JavaScript both work.
- Every remaining web link loads, except LinkedIn, which blocks automated checks.
- The production build succeeds.

**Not tested:** Safari, Firefox, real phones, and how smooth the motion feels on a slower device.

## Known limits

- **The fork holds exactly two projects.** A fourth large project needs a small layout change in `source/partials/projects.html.erb`. Small projects can be added freely with `small: true`.
- **PetSpot leads the page but has no demo or public code.** Restoring either would be the most useful next step.
- **Ruby 4.0.9 is required** to build the site, as set in `.ruby-version`.
