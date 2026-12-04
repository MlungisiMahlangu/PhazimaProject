# Brand: Phazima logo

The logo is a vector recreation of the client's business card. Keep it faithful:

- `PHAZIMA ELECTRICAL PROJECTS` sits directly on a thin busbar line, with a small
  dot at the left end and a node at the right end.
- From the node, three phase conductors fan upward: red (up-left), yellow
  (straight up) and blue (up-right), each ending in a dot.
- An earth symbol hangs below the node: a short stem and three bars that get
  shorter. **The stem and bars are brown, not black.**
- The line, left dot and node are black on light backgrounds and white on navy.

## Variants

| Variant | Where | Notes |
| --- | --- | --- |
| `full` | Header from 640px up, footer, 404 | Name on the line, fan and earth |
| `compact` | Mobile header, narrow panels | `PHAZIMA` on the line with `ELECTRICAL PROJECTS` beneath |
| `mark` | Favicons, app icons, tight spots | Node, fan and earth only |

`<Logo />` chooses `full` at `sm` and up and `compact` below. Use
`variant="full" | "compact" | "mark"` to force one, and pass `className` for size
(e.g. `className="h-10"`); the SVG width follows the aspect ratio. `onDark` swaps
to the navy-background palette.

## Colour tokens

Defined in `src/components/brand/logo-colors.ts` and mirrored as `--logo-*`
custom properties in `src/app/globals.css`.

| Token | Light | On navy |
| --- | --- | --- |
| Name | `#D7263D` | `#FF5A6E` |
| Line, left dot, node | `#111111` | `#FFFFFF` |
| **Earth stem + bars** | **`#6B4226`** | **`#C99A6B`** |
| Phase red | `#D7263D` | `#FF5A6E` |
| Phase yellow | `#F5C518` | `#FFD23F` |
| Phase blue | `#2F5BEA` | `#6C8CFF` |

To adjust the earth brown, change `LOGO_EARTH_BROWN` (and `--logo-earth-brown`),
then run `npm run brand`. Keep the on-navy tan light enough to stay visible on
`#0A1B3D`.

## Clear space and minimum sizes

- Keep clear space of at least the capital-letter height of the wordmark around
  the lockup on all sides.
- Minimum heights: `full` 32px, `compact` 36px, `mark` 16px. The header keeps the
  name's cap height at 12px or more at 320px wide.

## Static exports and regeneration

`npm run brand` (via `scripts/build-brand-assets.ts`) writes:

- `public/brand/logo-full.svg`, `logo-full-on-dark.svg` — outlined paths, no font
  needed.
- `public/brand/logo-full.png` and `logo-full-on-dark.png` (1600px wide) — used
  by the email header, the OG image and JSON-LD.
- `public/brand/logo-mark.png`.
- `src/app/icon.svg`, `src/app/apple-icon.png`, `public/icons/icon-192.png`,
  `icon-512.png` and the maskable `icon-maskable-512.png` on the navy tile.
- The OG image reads `logo-full-on-dark.png` at build time, so it always matches.

The script converts the wordmark to paths with `fontkit` using the Playfair
Display Bold file shipped by `@fontsource/playfair-display`, so consumers never
need the font. `npm run images` no longer touches icons.
