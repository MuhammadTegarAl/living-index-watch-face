# Living Index — revision 02 QA

final result: passed

Scope: the 23 October 2026 revision adds the website's light theme, retains all four complications/colors in dimmed dark AOD, and replaces the old grid with five autonomous homepage games. No remaining P0/P1/P2 findings in the tested web prototype. Initial Phase 2 QA is preserved at `docs/phase2-initial-qa.md`.

## Source and visual comparison

Sources: original `living-index-active.png` geometry; current `design/references/homepage-light.jpg`, `homepage-dark.jpg`, rendered CSS tokens and original HeroArcade source. Unlike the initial version, the requested light/AOD/arcade changes intentionally depart from the original PNG.

Browser: Codex in-app browser, localhost:4173. Desktop1440 ×1200 viewport, approximately1× density; face466 ×466 CSS px. Full-page JPEG captures vary by scrollbar handling. The three normalized native-size crops are combined in `design/previews/revision-02/themes-and-aod.png` (1462 ×532). The five arcade regions are combined in `five-scenes.png`; individual full-screen captures are adjacent. Captures use the reference22:08 state. All were opened and visually inspected together.

- **Typography:** original Newsreader/Manrope families, clock size/position and four-slot hierarchy preserved. Light12-hour screenshot confirms PM separation. AOD keeps the same clock weight and geometry as dark active.
- **Layout:** same466 circle, date and four utility positions. Arcade is confined to(103,8),260 ×104; it ends at the clock's top boundary. No gameplay controls or score overlay. Circular light outline makes the screen distinguishable from the surrounding page.
- **Colors:** light paper#f3efe4, ink#26251d, secondary#4f5440, rust#b65325, green#59672f, amber/olive#6b7137 match the current site's computed variables. Dark palette preserved. AOD keeps those dark colors under a .66 brightness filter. Browser filtering is not device calibration.
- **Assets:** actual source game behaviors and pixel sprites, original outline icons and locally bundled fonts. No rasterized clock or generic replacement game art. The canvas is a functional adaptation of the user's actual homepage code.
- **Content:** live/sample distinction, mock-reading disclosure, independent provider choices and missing-data behavior preserved. The scene name and Wake button are outside the watch. Source arcade controls and scores omitted.

## Iteration history

P2: the light face initially disappeared into the same-colored page. Added a thin source-color outline and subtle outer separation; subsequent desktop and mobile captures show the circular boundary.

P2: a narrow window with a visible scrollbar used viewport width for scaling, clipping the face's right edge. Changed mobile scale calculations to the actual preview container width and reserved outline space. Post-fix390 px viewport measured content375 px, face318.66 px at x28.01–346.66 inside its334.67 px container. `mobile-light.jpg` was recaptured and viewed; the full circle is visible.

Both fixes are complete. Native desktop geometry remains unchanged. A focused game-region comparison is supplied by `five-scenes.png`; full face/context comparisons are in `themes-and-aod.png` and the accompanying full-page images.

## Interaction evidence

- Theme switches both face and review shell; light persists after reload. Older preferences preserve format/provider choices and default to dark.
- All five scenes selected through the review tool, rendered and captured. Active frame counter advanced9 →28 in the same Pong session, confirming motion.
- AOD from light: class is dark/aod, canvas count0, complication count4, filter brightness(.66), orange icon base color remains rgb(231,111,34). The cleanup removes the animation timer. Arcade Off also yields canvas0 and slots4.
- AOD → active changed Mini Pac-Man to Pong. Five Wake presses produced Snake → Mini Pac-Man → Space Invaders → Tetris → Mini Pac-Man, no consecutive repeats.
- Reload while in AOD retains the last visible game as the exclusion candidate. Verified prior Pong → new Snake on wake after reload.
- Light12-hour format and narrow-screen layout visually inspected. Existing long/missing data logic is unchanged and remains covered by automated tests.
- Browser warning/error logs empty after interaction checks.
- TypeScript/production build passed; eight test groups passed. Tests cover no-repeat selection, deterministic random sequences, old-preference migration,3000 simulation updates per game with finite drawing geometry, time boundaries, locales and every provider/condition combination.

## Remaining validation scope

Actual watch readability, OLED brightness/power, worst-case AOD pixel coverage, burn-in behavior and target WFF support remain unverified. The former5.25% AOD figure does not apply to this revised full-information design. Autonomous JS games are prototype-only; pre-rendered WFF scene loops are a candidate adaptation, and exact per-wake randomization remains unverified. Reduced-motion and background cleanup are implemented; no OS-level reduced-motion emulation was performed in this session.

The prototype remains Phase 2. No Android application or production XML was created.
# Revision 03 verification — 24 October 2026

Status: implementation and automated checks passed; final visual matrix incomplete.

- Build passed. 11 tests passed, covering battery bounds/missing data, six weather combinations, alert/walking freshness gating, prayer countdown expiration, every provider/condition, existing clock boundaries and all five game engines.
- Dark full-face arcade and compact geometry visually inspected in `design/previews/revision-03/dark.jpg`. No clock/complication overlap observed.
- Browser controls accepted critical battery, BPM, provider alert and walking changes before session interruption. Do not count these as visually verified states.
- Browser connection unavailable on continuation (no enabled browser surfaces). Final light/AOD/prayer screenshots and computed animation-state checks remain unverified for revision 03. Earlier revision 02 QA below is historical, not proof of new states.

# Revision 04 verification

Build and 12 automated tests passed, including 0/5/6/14/15/100% battery boundaries, charging priority, missing/stale suppression, and existing complication/game/clock cases. Removed the canvas mask; text-shadow applies to glyphs only, so date container width cannot occlude adjacent animation. Browser inventory returned no enabled surfaces; no new visual screenshot or visual pass is claimed. Existing screenshots are historical.

# Revision 05 verification

Added coverage for all 16 enabled/disabled combinations, stable slot identity/order, horizontal balance, circular bounds and pairwise non-overlap. Missing/stale/unavailable providers retain geometry. Browser inventory has no enabled surfaces, so the new layouts have not received visual browser verification; earlier captures remain historical.

