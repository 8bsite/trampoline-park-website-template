# AGENTS.md: trampoline park website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. It is the same page as the pure HTML and CSS version of the template: edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/sections/Nav.tsx` (menu state, hide on scroll down): `.nav__menu` `.menu__close` `.menu__list` `#menu` `.is-hidden`
  - `components/ui/ContactForm.tsx`: `.ct__form` `.ct__status` `data-error` `data-sent`
  - scene `opening`: `.op__jumper` `.op__wave` `.op__bed` `.op__fan`
  - scene `zones`: `.zn__row` `.zn__disc` `.zn__name` `.zn__body`
  - scene `parties`: `.pt__route` `.pt__stops` `.pt__ball` `.pt__ball-in` `.pt__dash` `.pt__trail` `.pt__pop`
  - scene `prices`: `.pr__row`
  - scene `faq`: `.fq__list` `.fq__mark` `.fq__item`
  - scene `footer`: `.ft__mark-wrap` `.ft__mark` `.ft__disc` `.c`
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Bounce` is 6, `Hopla` is 5.
- The wavy section edges are inline SVGs (class `m-wave`); each coloured section starts with one. Their colour follows the section's background.
- The sessions background run (the `sessions` scene keyframes in `styles/scenes/sessions.css`) goes through `--color-4`, `--color-5`, `--color-2` and `--color-3`, and the Glow Night glow is `--shadow-2`, drawn in `--color-4`: recolour through the tokens and the run follows.
- The rules and the FAQ mention an online waiver, but the page has no waiver link: add one if you use a waiver service, or edit the text.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f5e3cd (cream page background), `--color-2` #e2130f (red headings, buttons and red bands), `--color-3` #1b1b1b (text and the dark league band), `--color-4` #ffd750 (yellow stickers and yellow bands), `--color-5` #f4a804 (amber party route and timetable shade), `--color-6` #ffffff (white outlines on headings, photo frames, ticket cards and rule stickers); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book (nav), Book a jump (first screen and prices): now `#contact`; owner's target: the online booking page.
- Book a party (parties): now `#contact`; owner's target: the party booking page or enquiry form.
- Enter this month's league (league): now `#contact`; owner's target: the league entry form, or remove the link.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `date`, `jumpers`, `session`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Hopla (any letter case), the favicon `app/icon.svg` (letter and colours), title and description.
- Photos (28, Unsplash: opening 4, zones 6, airtime 1, sessions 5, parties 5, landing 2, league 1, rules 1, footer 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Place: an indoor park in an old steel shed in Sheffield; the address "Unit 3, Furnace Yard, Sheffield S3" (menu overlay in `Nav`, `Contact`, `Footer`); Sheffield also in the page title, meta description and the hidden text of the first heading (`Opening`).
- Directions: forty free parking spaces in the yard and the Shalesmoor tram stop two minutes away (`Faq` "Where do we park?", `Contact`, "Free parking" sticker).
- Phone and email (placeholders now) in the menu overlay, `Faq`, `Contact` and `Footer`.
- Opening hours: Monday to Thursday 9:30 to 20:00, Friday 9:30 to 22:00, Saturday 9:00 to 22:00, Sunday 9:00 to 19:00 (`Contact`); "Open 7 days" sticker and "Late nights on Fridays and Saturdays" (`Opening`).
- Session times: Little Hops weekdays 9:30 to 12:00, Open Jump every day 12:00 to 16:00, After School weekdays 16:00 to 18:30, Rebound Tue and Thu 18:45 to 19:30, Glow Night Fri and Sat 19:30 to 22:00 (`Sessions`); dodgeball leagues on Mondays and ninja coaching on Wednesdays (`Sessions`); a quiet hour every Sunday at nine (`Faq`).
- Pass prices: Hour Jump £14, Long Jump £18, Little Hops £8.50, Glow Night £16 (two and a half hours, 13+), Frequent Flyer £29 a month with unlimited Open Jump and a monthly guest pass (`Prices`); grip socks £2.50 (`Rules`, `Prices`).
- Party offer: from £19 per child, ten jumpers minimum, invitations included, ninety minutes, an hour on the courts with a coach, the party room for forty-five minutes, pizza, squash, fruit, party bags and a balloon for every guest (`Parties`).
- Café menu prices: flat white £3.10, hot chocolate £3.40, cheese toastie £5.20, kids' pizza slice £3.80, slushie £2.60, fruit pot £2.20; hot food all day, free Wi-Fi, a plug at every table, high chairs, a changing room (`Landing`).
- Ages: "Ages 3 to 93" (`Opening`); zone ages All ages, 6+, 7+, 8+, 6+, Under 5s (`Zones`); session ages Under 5s with a grown-up, 5 and up, 7 to 16, Adults 16+, 13 and up (`Sessions`); children under eight need a grown-up in the building, waivers for under-18s signed by a parent or carer (`Faq`).
- Venue numbers: sixty-two linked trampolines and a foam pit "the size of a swimming pool" (`Opening`); forty linked beds, nine thousand foam blocks, twelve obstacles, three slam-dunk runways (`Zones`, `League`); "Six zones" (`Opening` sticker).
- Free things and promises: spectators never pay, one grown-up jumps free with every child under five, free entry for carers, free lockers, coaches on every court, "we'll email back within the hour" (`Landing`, `Sessions`, `Prices`, `Faq`, `Rules`, the form text and its sent message in `ContactForm.tsx`).
- Rules and policies: online waiver that lasts a year, only birthday cakes may be brought in, the café caters for most allergies, step-free access to the café, toilets and two of the courts, walk-ins when there is space (`Rules`, `Faq`).
- League: six named people with times (Maisie R. 41.82 s, Dev P. 42.10 s, Tomasz K. 43.57 s, Ruby A. 44.03 s, Kwame O. 45.66 s, Lou B. 46.20 s), the caption "October, after four Sundays", the table settling every Sunday night and the prize of a year of free jumping (`League`).
- Company: "© 2026 Hopla Trampoline Park Ltd" (`Footer`).

## Known limits
- Without scroll-driven animations (Firefox today) or with reduced motion on, the sessions section stays on the yellow morning ground; with motion it ends on the night ground. Both are complete and readable.
- Three lists have per-item positions in CSS, so keep their counts or edit those rules: the opening fan (3 photos, `nth-child`), the party route (5 stops placed by `nth-child` along a drawn SVG path) and the league (6 rows: the starting order is fixed in the `league` scene keyframes by `li:nth-of-type`, and the `data-week` attributes on the rows are not read, so with other results edit those keyframes or the rows repeat the demo's climbs and falls).
- The league note under the table describes the animation ("Rows start in last Sunday's order"); edit or remove it with the rows.
- With motion on, the motion kit splits the footer wordmark into letter spans (`data-8b-split="chars"`) with a hidden copy for screen readers; the JSX keeps the whole word, so edit it there.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Hopla left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #f5e3cd, `primary` #e2130f, `on-surface` #1b1b1b, `secondary` #ffd750, `tertiary` #f4a804, `outline-white` #ffffff. Fonts: `font-bricolage-grotesque`, `font-playpen-sans`, `font-rethink-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
