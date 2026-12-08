# 2. Design system

## Identity
Volta is a showroom-style electronics store. The look is editorial and restrained: large type, hairline borders, square corners, one accent colour used for action and emphasis.

## Colour tokens (`tailwind.config.ts`)

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#17181B` | Text, dark surfaces (footer, laptop tile, summary panel) |
| `paper` | `#F3F2EF` | Page background |
| `mist` | `#E4E3DF` | Image placeholders, quiet panels |
| `steel` | `#666A71` | Secondary text |
| `volt` | `#FF5B1F` | The single accent: primary buttons, discount badges, hover lines |
| `flare` | `#C93A05` | Error text and links on light backgrounds (darker for contrast) |

Rule: text on `volt` is always `ink` (about 6.5:1 contrast). Never put white text on `volt`.

## Typography
- **Display:** Bricolage Grotesque (`font-display`), weights 700 to 800, tight tracking (`tracking-tighter`). Used for headings, prices and the logo.
- **Body:** DM Sans (`font-sans`), regular and semibold.
- Fonts load through `next/font/google`, so they are self-hosted at build time with no layout shift.
- Prices and quantities use `tabular-nums` so digits align.

## Layout
- Content width: `.container-page` (max 1400 px, 20 px padding on mobile, 40 px from `md`).
- Home sections are intentionally different from each other: asymmetrical hero, bento category grid, staggered featured row, horizontal best-seller rail, full-width offers banner.
- Listing and cart pages use plainer grids so that products are easy to scan.

## Component classes (`globals.css`)

| Class | Look | Use |
|---|---|---|
| `.btn` | 46 px tall, bold, square | Base for every button |
| `.btn-volt` | Orange, ink text; inverts on hover | Main call to action |
| `.btn-ink` | Charcoal, paper text; turns orange on hover | Secondary action, Add to cart |
| `.btn-line` | Outlined | Tertiary action |
| `.input` | White field, 1 px border | All text inputs and selects |
| `.container-page` | Max width wrapper | Page sections |

## Shape and depth
No rounded corners, no shadows, no gradients except the dark scrim on the auth side image. Depth comes from borders and colour blocks.

## Motion
- One orchestrated motion: the hero image reveals with a clip-path wipe on load (`.reveal-wipe`).
- Product images scale to 105% on hover (500 ms); cards change their top border to orange.
- Everything respects `prefers-reduced-motion`: animation and transition durations drop to near zero.

## Accessibility rules
- Visible focus ring: 2 px orange outline with 2 px offset (works on light and dark surfaces).
- Skip link ("Skip to content") is the first focusable element.
- Every input has a `<label>`; errors use `aria-invalid` and `aria-describedby`; status messages use `role="status"` or `role="alert"`.
- Touch targets are at least 44 px.
- Icons are decorative (`aria-hidden`) and buttons carry text or `aria-label`.
- Images use the product's `imageAlt` text. Decorative images use `alt=""`.

## Responsive behaviour

| Breakpoint | Changes |
|---|---|
| below `md` (768) | Navigation collapses into a menu; listing is 2 columns; bento tiles stack; cart rows and checkout summary stack |
| `md` | Inline navigation; bento grid appears; featured row is staggered |
| `lg` (1024) | Search field in the navbar; listing is 3 columns; cart and checkout use two columns with a sticky summary |

## Print
Receipt page: navigation, footer and buttons are hidden (`print:hidden`), the background becomes white, and the invoice border and padding are removed.
