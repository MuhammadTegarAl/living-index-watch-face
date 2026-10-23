# Built by Tegar — Living Index

[Editable Figma design](https://www.figma.com/design/u0h1iP7UfPWkAw8z03y5l4?node-id=4-295)

[Customization prototype](https://www.figma.com/proto/u0h1iP7UfPWkAw8z03y5l4?node-id=9-264&starting-point-node-id=9%3A264)

[Motion study](https://www.figma.com/proto/u0h1iP7UfPWkAw8z03y5l4?node-id=11-1998&starting-point-node-id=11%3A1998)

## Design

Living Index combines the website’s Newsreader editorial typography, Manrope UI text, warm cream, burnt orange, olive and fine borders. Its tiny living grid refers to the actual pixel arcade observed on the homepage. Both website themes were inspected visually on 22 October 2026; exact color and font values were read from the rendered DOM.

The single-line clock and lower four-slot matrix were selected over Margin Notes (stacked time with peripheral complications) and Field Notes (utility rails above and below time). Living Index has the strongest time hierarchy and keeps the four independent values in one predictable region. Black replaces the website’s brown background to reduce illuminated pixels.

## File contents

- Three visual directions, including two alternative layouts.
- Four final watch variants: 24h/12h × Active/AOD, each 466 × 466 with circular clipping.
- Four independent provider selectors, time format, accent and animation controls; linked example previews.
- Reusable complication, icon, provider fixture and data-type components; shared typography and color variables.
- A 24-second keyframed motion study and four-frame storyboard.
- Xiaomi Watch 2 mockup using official product photography and separate vector face artwork. The primary watch designs retain editable text.
- A compact foundations and feasibility board.

## Prototype use and limitations

Tap the face to open customization. Choose a category and an option. Provider lists scroll to Timer and No data. Press A from the initial preview to see AOD; tap AOD to return. The separate motion flow demonstrates the living grid.

Figma Starter rejected Set Variable and multiple-action prototype interactions. Therefore the delivered prototype uses linked example states. Each slot selector demonstrates a change to that slot while the other three retain their defaults. Arbitrary combinations do not persist between separate setting changes. All four slots remain independently editable in the components. Color and animation choices are similarly demonstrated through individual previews.

The native motion timeline is editable. A test MP4 export showed intermittent missing static glyphs in the Figma renderer, so it is not a signed-off deliverable. Use the native motion study and storyboard as the motion specification; continuous playback still needs a visual check in the user's Figma player.

## Geometry and typography

466 px corresponds to approximately 36.31 mm at 326 ppi. Print `physical-size-proof.svg` at 100% (no fit-to-page) for a size reference; on-screen CSS pixels do not guarantee physical scale. Physical wrist testing has not been performed.

| Element | Specification |
| --- | --- |
| Time | Newsreader Medium, 112 px / 120 px line height; x28, y112, width410 |
| AOD time | Newsreader Regular, same geometry, muted beige |
| Date | Manrope Medium, 24/32; x58, y226, width350 |
| Values | Manrope SemiBold, 28/36; longer values at 24 px |
| Icons | 28 px; 8 px gap to value |
| 12h adaptation | Time x34, width352; PM x380, y185, 20 px. No AM/PM in 24h |
| Slot visual frames | 132 × 88 at (97,268), (237,268), (97,356), (237,356) |
| Proposed tap bounds | 140 × 96 at (93,260), (233,260), (93,356), (233,356), circle-clipped |

Tap bounds must be mapped to the watch’s actual logical density and checked against a 48 dp target; physical PPI is not Android logical density. Critical content is inset from the circular edge. The outer parts of lower touch bounds meet the display boundary.

## Data and behavior

Exactly four stable slot IDs, independently configurable. Defaults are illustrative battery 82%, steps 6.4k, heart rate 72 and weather 28°. These are mock readings, not personal health or location data.

Support SHORT_TEXT, RANGED_VALUE, MONOCHROMATIC_IMAGE and EMPTY with separate presentations. A ranged value can use the slim proportional rule shown in the component library. Provider icons and accessible labels follow provider data. Keep provider units; no invented values or freshness indicators. Missing/permission-denied data uses an em dash, never a false zero. An empty slot shows nothing outside the editor. LONG_TEXT and photo complications are excluded. For long compact strings, reduce to 24 px and omit the icon before truncating.

Active grid: two 10 px cells, 24-second seamless conceptual loop. Keyframes at 0/12/24 seconds: A moves 0/+32/0 px, B moves 0/−16/0 px; opacity 0.65/0.40/0.65, ease in/out. No clock or complication motion. Animation Off removes the decorative grid. AOD removes the grid, rules and all complications; background is pure black. Freeze animation before a proposed 160 ms state fade. The time does not shift position.

The 22:08 AOD PNG illuminates 8,957 of 170,580 circular pixels (5.25%), counting every nonzero RGB pixel. This is a sample check, not certification for all times, dates, locales, anti-aliasing or device rendering. Validate worst-case permutations and burn-in handling before release.

## Wear OS feasibility

The native editor owns provider selection and the final settings presentation. These screens describe the interaction intent; they are not a promise that WFF can impose an exact settings skin. WFF supports independent customizable complication slots, boolean/list/color configuration and ambient variants. The explicit 12h/24h preference must be checked against clock formatting and system preference behavior during implementation.

Figma interpolation is conceptual. A candidate WFF implementation uses a small animated image sequence and AnimationController, with a static thumbnail and explicit ambient suppression. Validate version compatibility, memory and rendering cost; do not assume arbitrary JavaScript, shaders or procedural particles. The installed Xiaomi Wear OS/WFF version was not inspected. Provider availability and permissions must be checked on the actual device.

No Android application, production XML or watch installation was created.

## Sources

- [Built by Tegar](https://builtbytegar.com/id/) — visual identity, light/dark themes and rendered tokens.
- [Google watch-face design guidance](https://developer.android.com/design/ui/wear/guides/m2-5/surfaces/watch-faces) — hierarchy, black backgrounds, bezel safety.
- [WFF ambient requirements](https://developer.android.com/training/wearables/wff/ambient) — 15% illuminated-pixel limit and ambient variants.
- [WFF configuration](https://developer.android.com/training/wearables/wff/personalization/user-configurations) — boolean, list and color preferences.
- [ComplicationSlot](https://developer.android.com/reference/wear-os/wff/complication/complication-slot) — independent slots and supported types.
- [Animated images](https://developer.android.com/training/wearables/wff/transform/images) — image sequences, controller and thumbnail.
- [Xiaomi Watch 2](https://www.mi.com/global/product/xiaomi-watch-2/) — hardware specification and product photography.
- Lucide Static 0.468.0, ISC license — vector icons. The site’s icon glyphs were not reused; Lucide provides compatible outline geometry.
