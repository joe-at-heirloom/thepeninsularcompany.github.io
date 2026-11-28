# thepeninsularcompany.com

Company site for The Peninsular Company, LLC, a privately held company in Detroit, Michigan: strategy, design, and technology for businesses, and ventures of its own. It is the page clients, Apple, banks, vendors, and anyone checking on the business should land on. [joelint.com](https://joelint.com) stays the personal site.

**Live site:** [thepeninsularcompany.com](https://thepeninsularcompany.com)

## What's on the page

The home page gives products and client services equal weight. After the hero and lake, the sections run: The Salon, Services, Selected work, Auction houses, Other ventures, Contact. Each section says its part once:

- **Header**: the compact signature (a solid pine-green block, #234B40, with the Archivo wordmark) and six links (Products, Services, Client work, Auction houses, Ventures, Contact), the same on every page (on the home page they stay on the page; elsewhere they lead back to its sections). On a phone the links take two rows of three; there is no menu button.
- **Hero**: two equal routes into the company: its own products and client services. The headline, “Our own products. Your next project.”, is followed by a brief company introduction and a clear link for each route.
- **The lake**: a line drawing across the full width of the page, directly under the hero, looking across the water at the east end of Belle Isle. On the left is the William Livingstone Memorial Lighthouse (Albert Kahn, architect; Géza Maróti, sculptor; 1930), drawn from measured proportions. In the middle is a freighter; to the right is open water. The drawing is pinned to its left edge and never taller than half its width, so a phone still shows the lighthouse and the whole freighter. It is drawn as the place is at that moment, and it carries no caption:
  - **The hour.** Afternoon, golden hour, sunset, blue hour, and night, with the sun and moon placed where they actually are. After dark the lighthouse lamp blinks the way the Coast Guard lists it (occulting white, 4 s).
  - **The sky.** After sunset the stars are the real ones in that direction: the 419 stars of the Yale Bright Star Catalogue down to magnitude 4.0 (about what a city sky shows), plus Mercury, Venus, Mars, Jupiter, and Saturn. Each appears when the sky is dark enough for it, Venus first. Planet positions were checked against NASA JPL Horizons on four dates and agree within 0.03°.
  - **The year.** The island's trees are in leaf from mid-May to late October and bare from mid-November to mid-April, with a few weeks of change between. Ice sets in through January, is solid in February, and is gone by late March (a typical year; it goes by the calendar, not by measurement). The freighter is absent while the Soo Locks are closed, from 11:59 pm on January 15 to 12:01 am on March 25.
  - **The weather.** Wind breaks the water lines into chop, fog fades the far shore and the freighter, cloud draws a few long lines across the sky and dims the sun, moon, and stars, and rain and snow fall. The reading is the National Weather Service's latest observation at Detroit City Airport (station KDET), fetched by the visitor's browser from api.weather.gov and kept for ten minutes. If it fails or is more than three hours old, the lake is calm and clear. This is the only outside request the page makes when it opens, and the privacy policy says so.
- **Work**: five project stories led by the real site logos and captures of the features in use: Hunt’s sign designer, Lotus’s Build a Program wizard, Clark’s Beat the Storm game, TrialAssure’s readability checker and AIMWC program, and Johnny Rhoades’s blues simulator. Captions explain the state shown; case-study pages include full-size captures, accurate credits, and direct links to the live features.
- **Services**: one statement and three services, a sentence each.
- **Auction houses**: one statement and six areas, a sentence each.
- **The Salon**: the art apps as one family, hung as a gallery wall: five frames on a picture rail, each the app's color with a verb (See, Keep, Sell, Go, Make), and a museum wall label under it with the name, year, one sentence, status, and the app's own links. Daily Canvas, Heirloom, and Theca, plus Docent, the museum guide, in white with its framed-D hallmark, and an empty, primed frame for Make, the artist studio record. Docent and Make are both marked "Coming soon". Theca's brand rules keep its logo away from the company's marks, so the wall uses names and colors, never app logos.
- **Ventures**: titled "Other ventures": the company's products outside the Salon, numbered, with status, platform, and each one's own support, privacy, and terms links (today, Codekeeper). Inkblotter, WorldSimulator, Learn to Play Cards, The Ollin Tuner, and Fortjort are published by the company but shown on joelint.com. Inkblotter's pages moved to joelint.com/apps/inkblotter/; `app/inkblotter/` here only redirects there, so links already registered with the App Store keep working.
- **Contact**: one question, the email address, a short note form, and a link to joelint.com. The form posts to Formspree and is guarded by Cloudflare Turnstile (the same widget as joelint.com, "Formspree contact forms", because both post to one Formspree form, which holds its secret key). Turnstile's script loads only when someone clicks into the form.
- **Footer**: the page's one pine field, holding the white signature, the legal name, Detroit, the state motto, and links to Privacy, Terms, and Brand.

Keep it this spare. A new sentence should replace one, not join it. Each project uses a full-width row: a monochrome vector identity and short description beside a layered pair of screenshots. The homepage establishes the design, and a foreground view shows the distinctive feature. On phones the images stack with a small overlap. Both open in a keyboard-accessible image viewer and retain their complete aspect ratio. The same component carries the pair onto the project page.

## Adding a work

**A venture:** copy an `<li class="work">` in `src/pages/index.astro`, give it the next number and a color in `style="--c: #..."`, and fill in its links. Each small link carries an `aria-label` naming the venture ("Support for Heirloom"), so change those to the new name too. Use `class="no outlined small"` for a very light color so the marker still shows.

**An art app:** copy an `<li class="piece">` in the Salon, set `--c` (the frame's color) and `--on` (the verb's color), and fill in the verb, the medium line, and the wall label. Add `wip` to the class for an app that isn't out yet.

**A client project:** add a record to `src/data/projects.ts`, which supplies both the homepage and `src/components/ProjectCase.astro`. Add a short route under `src/pages/work/` that passes the matching record to the shared component. Store a path-based SVG of the authentic logo in `public/images/portfolio/logos/`, using Peninsular ink (`#1B2926`) and a close-fitting viewBox. Store separate 1440px captures of the homepage and the feature in use in `public/images/portfolio/`, each with a 768px variant. Record the actual image dimensions and explain the interaction state in the caption. Keep the credit accurate: say whose work it was and in what role. Add the page to `public/sitemap.xml`.

## Search pages

Three short pages exist so the site can be found for what people actually search. Each is built on the project-page layout (`class="project service"`): a headline, one statement, four facts, one example from `work/`, what we do, and three or four questions answered in a sentence or two.

| Page | Searches it answers (US, per month, Ahrefs, November 2026) |
| --- | --- |
| `/home-services/` | contractor marketing agency (1,500), contractor website design (1,300), home services marketing agency (1,300) |
| `/auction-houses/` | auction management software (250), auction website development (200), auctioneer software (150), auction house software (100) |
| `/detroit/` | detroit web design (350), website design detroit (300), detroit marketing agency (500) |

Rules for these pages:

- Say only what is true and shown: every claim points at a project under `work/` or at a fact on the home page. No prices, results, or client names that are not already public.
- The questions on the page and the `FAQPage` block in the page's structured data must match word for word. Change both together.
- The home page links to all three from one sentence under Services, and a work page links to its service page from the Industry fact where there is one. A new page needs a link from the home page, a line in `public/sitemap.xml`, and a line in `public/llms.txt`.

`public/llms.txt` (served at `/llms.txt`) is a plain summary of the company, its services, work, and products for AI assistants. Keep it in step with the home page.

Structured data: every page carries a JSON-LD `@graph`. The company is one `Organization` with the id `https://thepeninsularcompany.com/#organization`; the service pages add `Service`, `BreadcrumbList`, and `FAQPage`; the work pages add `WebPage` and `BreadcrumbList`.

## The apps' legal pages

`legal/company.json` holds the company facts every app's privacy policy and terms share (legal name, where, which law governs). Change it and push: the **Legal sync** workflow updates and publishes every app site. See [legal/README.md](legal/README.md). Neither folder is published: only `public/` and the built pages are.

## Redirects and headers

`public/_redirects` sends `/app/inkblotter/` and its support, privacy, and terms pages to joelint.com/apps/inkblotter/ with permanent (301) redirects. Inkblotter's pages moved there on November 7, 2026; the redirects keep App Store links registered before the move working. Browsers carry any `#fragment` across.

`public/_headers` adds three security headers to every response and marks the workers.dev preview address `noindex`.

## Brand kit

`public/brand/` holds six signature variants, icons, lake illustrations, social covers, letterhead, a two-sided business card, email signatures, and a six-page identity standard. The interactive guide at `/brand/` is linked from the footer and marked `noindex`. The ZIP includes a working offline guide, the licensed fonts, source vectors, and usage notes.

`public/brand/source/` is the source of truth for the solid block and outlined signatures. `src/pages/index.astro` owns the lake drawing and its sky behavior. Shared identity tokens and display typography live in `public/styles/brand.css`; every page's layout lives in `public/styles/site.css`.

```sh
python3 scripts/brand-kit.py
```

The generator synchronizes the master signature into `src/components/Header.astro`, then creates the logo, icon, social, and stationery exports, PDFs, and ZIP. It needs `rsvg-convert` and `pdftoppm` (Homebrew librsvg and poppler), Python fontTools and Pillow, and Chrome or Playwright's headless shell. `scripts/brand_standards.py` lays out the identity standard and business card. The brand guide HTML is maintained by hand.

The supplied colors are RGB. Letterhead is US Letter; cards are 3.5 × 2 inches, without bleed. Approve stock and a printer's proof before production. The email signature references a hosted logo and should be used only after its assets are published.

## How the page is built

The site is built with [Astro](https://astro.build) into plain static files: no adapter, no client-side framework, nothing running on a server. Astro is used for one thing, a shared shell, so the head, header, and footer are written once.

- `src/layouts/Base.astro` is every page's shell: the head (title, description, canonical, Open Graph, icons, fonts, stylesheets, Google Analytics), the skip link, the header, and the footer. A page passes its own title and description as props, its structured data in `slot="head"`, scripts that must follow the stylesheets in `slot="scripts"`, and end-of-page scripts in `slot="end"`.
- `src/components/Header.astro` holds the signature and the six section links; `src/components/Footer.astro` holds the pine footer.
- `src/pages/` has one `.astro` file per page, in the same folders as the addresses (`src/pages/work/hunt-sign/index.astro` is `/work/hunt-sign/`). `404.astro` builds `404.html`.
- `public/` is copied to the site as is: styles, fonts, images, the brand kit, icons, `robots.txt`, `sitemap.xml`, `llms.txt`, the IndexNow key, `_redirects`, and `_headers`. `public/brand/index.html` is the hand-written brand guide and does not use the layout.
- Every `<script>` is written `is:inline`. Without it Astro bundles a script into a deferred module, and the lake's head scripts would run after the first paint, flashing the daytime drawing before the real sky.
- Nothing outside `public/` and `src/pages/` is published, so `README.md`, `legal/`, `scripts/`, and `strategy/` stay private by construction. Never deploy the repository folder itself.

- `public/styles/brand.css` is the identity: the two font families, their stand-ins, and the colors (limestone, ink, pine, brick, lake, night).
- `public/styles/site.css` is everything else, for every page: the home page, the project and search pages, privacy, terms, and the 404 page. No page carries its own pasted copy of the styles. `public/brand/index.html`, the brand guide, is the exception: it is self-contained so it also works from the ZIP.
- The header signature is outlined paths in `src/components/Header.astro` (the generator keeps them equal to `public/brand/source/`). The footer's white signature is the kit's own file, `public/brand/logo/peninsular-logo-line-white.svg`.
- The lake is one inline SVG in `src/pages/index.astro`. The High Lift Pumping Station at Water Works Park was taken out of it on October 2, 2026; leave it out.
- Three scripts sit in the `<head>` of the home page (`slot="scripts"` in `src/pages/index.astro`). `ASTRO` works out where the sun and moon are over Detroit (NOAA low-precision sun, Schlyter moon, checked against the April 8, 2024 solar eclipse and the March 14, 2025 lunar eclipse). `SKY` holds the star catalogue and the planets' orbits. `LAKE` turns the hour, the date, and the weather into the lake's colors and settings and sets them before the page first draws, so a visitor at night never sees a flash of the day drawing. It runs again right after the drawing, to place the sun, moon, and stars and to break the water lines, and every 30 seconds after that. The drawing's parts are grouped by name (`isle`, `tower`, `ship`, `water`, `bare`, `clouds`, `rain`, `snow`) so the script and the stylesheet can address them. By day the lake's ground is the page's limestone and its line is the page's ink.

`site.css` ends with three blocks worth knowing about:

- **Touch** gives the small links a full-size tap target on phones and tablets without moving anything.
- **High contrast** hands the signature and the lake the system's colors when Windows high contrast (or any forced-color theme) is on.
- **Paper** is the print version, for anyone who files the page as a PDF: white ground, the lake as the day drawing, the name and the lake on page one, work and services on page two, and a footer that reads without its pine field.

**Fonts.** Archivo is the display face, used only at width 94 and weights 500 to 700, so the site serves `public/fonts/archivo-display.woff2`, cut to exactly that (30 KB). `public/fonts/archivo-latin.ttf` is the full file; the brand kit generator and the ZIP use it, the site does not. Inter Tight is for reading and labels. Until either font loads, Helvetica or Arial stands in at its width (the `Fallback` faces in `brand.css`), so lines do not rewrap when it arrives. Neither font has arrow glyphs, so the site does not use arrows.

**Previewing the lake.** Add `?at=` or `?wx=` to the address to see another time or other weather. With either one, the live weather is not fetched.

```
/?at=19:30                     today at 7:30 PM, Detroit time
/?at=2027-02-10T14:00          a given date and time (here: ice, bare trees, no freighter)
/?wx=wind:35,rain              wind in km/h, with rain
/?wx=fog:0.8                   fog, from 0 to 1
/?wx=snow&at=2027-01-20T15:30  snow on a January afternoon
/?wx=cloud:1                   overcast; wx=clear for none of it
```

## Tech stack

| Layer | What |
|-------|------|
| Build | Astro 7, static output to `dist/` |
| Markup | HTML in `.astro` pages on one layout, inline SVG |
| Styles | `public/styles/brand.css` (identity) and `public/styles/site.css` (every page) |
| Scripts | Vanilla JS, all inline: sun and moon positions, lake colors, the note form |
| Fonts | Archivo and Inter Tight, served from `public/fonts/` under SIL Open Font License; logos are outlines |
| Analytics | Google Analytics (G-62QGR662ZQ). The lake also fetches the weather from api.weather.gov |
| Hosting | Cloudflare Workers static assets (`wrangler.jsonc`) |
| Domain | thepeninsularcompany.com, DNS on Cloudflare |

## Local development

```sh
npm install
npm run dev        # Astro's dev server, http://localhost:4321/
npm run preview    # build, then serve dist/ the way Cloudflare will (redirects, headers, 404), http://localhost:8787/
```

Needs Node 22.12 or later.

## Deployment

```sh
npm run deploy     # astro build, then wrangler deploy
```

This uploads `dist/` to the Worker `thepeninsularcompany` on Joe's Cloudflare account (Wrangler is signed in on his Mac). The Worker also answers at thepeninsularcompany.thepenco.workers.dev, which is kept out of search.

### The move from GitHub Pages (done November 28, 2026)

The site was served by GitHub Pages until November 28, 2026. That day the apex and `www` CNAME records to `thepeninsularcompany.github.io` were deleted, `routes` in `wrangler.jsonc` attached both names to the Worker, a Redirect Rule ("Redirect from WWW to root", 301) was added on the zone, and GitHub Pages was turned off for the repository. The iCloud mail records, the DKIM record, and the `atlas` and `world` subdomains were not touched.

## IndexNow

`public/19472ee71bcbcc32830436358edc802a.txt` (served at the root) is the IndexNow key. Ahrefs uses it to tell Bing and the other IndexNow engines when pages change. Keep it published.
