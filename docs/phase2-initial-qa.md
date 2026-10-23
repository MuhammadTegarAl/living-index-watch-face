# Phase 2 design QA

final result: passed

No remaining actionable P0/P1/P2 findings in the tested web prototype. This is visual and interaction sign-off for Phase 2 only, not hardware or WFF certification.

## Evidence and normalization

- Source: `living-index-active.png`, `living-index-aod.png`, and `HANDOFF.md` from Phase 1.
- Browser: Codex in-app browser, http://localhost:4173/.
- Desktop viewport override: 1440 × 1200, device scale approximately 1. Full-page captures are 1424–1440 × 1297 because the browser screenshot path handles the scrollbar differently. Face CSS box verified at 466 × 466.
- Final source/implementation comparisons: `design/previews/comparison-final.png` and `aod-comparison.png`. Each contains two aligned 466 × 466 crops, source on left. Final crops come from full-page captures at the observed face origin (249,285), avoiding the browser clip API’s scroll/scrollbar offset. JPEG screenshot antialiasing/compression is visible at fine edges.
- State: 22:08, Thursday 22 October 2026, English, orange, default four complications. Grid phase can differ because it is animated; start/end transform values are identical by specification.
- Full interface: `settings-panel.jpg`; all requested face states and edge cases: `overview.png`, `active-12-full.jpg`, `aod-full.jpg`, `aod-12-full.jpg`, `complication-variants-full.jpg`, `long-and-unavailable.jpg`.
- Responsive captures: `responsive-390.jpg`, `responsive-912.jpg`. At 390 CSS px, face width is 350 and document width is 390. At 912 CSS px, content width is 897, with no horizontal overflow.
- Physical-size inspection: `physical-reference.jpg`, face measured at 137.24 CSS px (approximately 36.31 CSS mm). Physical display calibration and wrist testing remain outside this result.

## Comparison history

1. **P2: wrong Newsreader optical variation.** The first browser clock was narrower and its shapes differed from the approved export. Evidence: `comparison-before.png`. Changed from the weight-only font file to the full standard variable file containing optical-size information. The final side-by-side shows matching numeral silhouettes, clock hierarchy and baseline region.
2. **P2: complications visually too bold.** The initial 600 browser weight looked heavier than the Phase 1 screenshot. Used 500 as a renderer-specific optical correction; retained the original Phase 1 token and documented the override. Evidence: before and final comparisons.
3. **P2: intermediate breakpoint could overrun the viewport.** The two-column minimum was 912 px while the stacking threshold was 900 px. Raised the threshold to 940 px. Post-fix browser measurement at 912 shows content inside the viewport; `responsive-912.jpg` records the result.

No additional visual changes were made after the final comparison pass.

## Fidelity surfaces

- **Typography:** locally loaded Newsreader and Manrope; approved sizes and geometry retained. Clock uses lining/tabular numerals and no seconds. PM is separate and fits the 12-hour layout. Date, values and long-value fallback remain subordinate. Browser rasterization differs slightly from Figma, without hierarchy or readability loss.
- **Spacing/layout:** 466 circular crop, clock/date origins, lower 2 × 2 slot matrix and thin cross rules match the selected reference. No content touches the circular edge in reviewed states. Four slots remain distinct; long values stay in their own 132 px regions.
- **Color/tokens:** pure black face, source cream/beige, orange/olive/amber choices. Calculated cream:black contrast 17.14:1, beige:black 9.40:1, orange:black 6.69:1. These color calculations do not claim physical OLED luminance calibration.
- **Assets:** original Lucide outline paths retained, calendar from the same release. Fonts bundled locally. No rasterized clock or bitmap replacement for editable UI; decorative grid is implemented as the deterministic CSS geometry specifically requested for Phase 2.
- **Copy/content:** mock readings explicitly disclosed; live versus sample time visibly distinguished. Missing data never appears as a zero, unavailable has an accessible state label, blank has no face content. Full event names survive in accessible labels and hover titles.

The focused 466 px comparisons make the clock, date, icon/value spacing and thin rules individually inspectable, so a separate magnified crop was not necessary.

## Source discrepancy resolved

The Phase 1 AOD PNG omits the date, whereas its written handoff explicitly retains it. This prototype follows the written active/AOD specification and keeps the date at the approved position. This difference is visible in `aod-comparison.png`; it is intentional and documented, not claimed as a pixel-identical AOD image match. The Phase 1 renderer also had known export glyph artifacts. No assumption that the omission was intentional was made.

## Interaction checks

- Live local time observed across minute updates; no seconds displayed.
- Browser sample controls verified midnight → 12:00 AM, noon → 12:00 PM; long-month case in Indonesian → RAB, 30 SEP.
- 24h/12h controls update the face and period correctly.
- Multiple independent provider/condition choices survive reload together: event/long, date/missing, heart/stale, blank, olive accent.
- Reset restores default slots, normal conditions, orange, 24h, English, live time, active mode and native scale; disables cycling.
- Animation-off removes the grid and yields zero elements with a non-none CSS animation name.
- Active grid computed transforms observed near +31.78 / −15.89 px, confirming real motion rather than a static screenshot.
- AOD removes the grid and visible complications and yields zero elements with a non-none CSS animation name. Return to active reconstructs the grid.
- Automatic cycle started in active and was observed in AOD without a manual mode action, then disabled.
- Inspection mode measured at 582.5 px (1.25 × 466); native 466; size reference 137.24.
- Long numeric fixture 123,456 measured 95.98 px inside its bounded slot; unavailable weather renders a dash. Event truncation, missing date, stale heart rate and disabled slot inspected visually.
- Browser warning/error logs: empty after interaction checks.
- TypeScript + production build passed. Four automated test groups passed, covering clock/day transitions, compact locales, malformed preferences and every provider × data-condition pair.

## Remaining scope limits / P3 follow-up

- Native WFF rendering, font packaging, provider availability, battery impact, burn-in handling and worst-case AOD pixel coverage remain unverified on the Xiaomi Watch 2.
- Reduced-motion and background-tab suppression are implemented, but OS-level reduced-motion emulation was not exercised in this browser session.
- Native select/keyboard semantics and visible focus are implemented; no dedicated assistive-technology device audit was performed.
- The screenshot export uses JPEG; small text can look softer than the running DOM.
- On constrained screens, inspection modes fit available width rather than cropping the watch. The native-size label describes the nominal 466 px design canvas.

## Completed checklist

- Preserve approved composition and tokens; document renderer corrections.
- Verify all required states and save screenshots.
- Verify data edge cases, persistence and animation shutdown.
- Keep local preview running; stop before Phase 3.
