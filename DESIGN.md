# RDS Buildtech – design rules

Keep these when adding or changing UI. Tokens live in `app/globals.css`.

## Shape (radius)
- **Anything you click is a full pill** (`rounded-full`): buttons, nav links, menu button, tags, icon circles.
- **Containers are rounded rectangles**: photo frames/cards use `--radius-card` (28px); inner tiles 16–22px; form inputs 14px.
- **Rule of thumb: an element inside a rounded container must not have a sharper corner than its parent** (a pill bar must hold pill buttons).
- Use the shared classes (`.pill`, `.btn-dark`, `.media`) instead of one-off radii.

## Colour
bg `#f4f3f0` · sand `#ecebe7` · ink `#111` · muted `#6b6b6b` · accent `#9a7650` · steel `#22364f` / `#5d7ea3` · WhatsApp `#1fae55`.
Dark buttons turn accent on hover. Use accent sparingly.

## Type
Headings: Bodoni Moda (serif, italic for the emphasised word). Body/UI: Inter.

## Layout & spacing
- Content width: `.wrap` = `max-w-8xl` (88rem / 1408px), side padding `clamp(18px, 4vw, 48px)`.
- Section vertical padding: `py-[clamp(52px,6vw,88px)]`. Alternate `bg-bg`, `bg-sand`, `bg-white` for rhythm.
- Anchor offset: `scroll-padding-top: 84px` (floating navbar).

## Navbar
Floating white pill, 60px tall, max 1408px wide. Logo left, links centre, phone + "Get a free quote" right. Mobile: smaller pill with a round menu button.

## Motion
Minimal: fade-up on scroll (`data-reveal`), hover colour changes. No parallax or smooth-scroll libraries.

## CTAs
One primary action everywhere: **Get a free quote** → `/#contact`. Service cards pre-select the service in the quote form.
