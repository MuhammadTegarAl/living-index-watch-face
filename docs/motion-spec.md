# Ambient arcade — approved revision 05 / Phase 3 handoff

This replaces the former two-cell loop at the user's request on 23 October 2026.

The actual autonomous game logic and sprites from Built by Tegar’s desktop HeroArcade are adapted through a standalone drawing module: Endless Snake, Tiny Pong, Pixel Tetris, Space Invaders, Mini Pac-Man. No input listeners, scores, keyboard controls or interactive gameplay are exposed. The external review selector only compares scenes.

## Visual and timing

The 466 × 466 px canvas fills the face at (0,0), with a 2× backing resolution. Source game aspect ratios remain centered inside it. Revision 04 removes the central elliptical opacity mask entirely. Contrast protection follows only text glyphs using background-colored 3/6/9px soft shadows, including date, period and captions. Empty space beside the date remains unmasked. Overall opacity stays .65 dark / .48 light. Grid lines retain their original .28 relative opacity. Website primary/secondary/accent colors follow the theme. Time, date and complication values do not move.

Reactive icons: explicit provider alert triggers a 1-second double heartbeat (scale 1–1.13, up to 4px glow). Walking triggers a .9-second ease-in-out step sway (−7° to 7°, −2 to 1px vertical). Neither cadence is a measurement. Missing, unavailable and stale readings suppress both effects. AOD, hidden state and reduced motion remove animation classes. Ambient toggle controls the arcade only. Battery and weather changes are static data-driven icon changes; no continuous animation. Mosque countdown refreshes at minute resolution using the existing clock, clamps at zero and has no additional animation timer.

Drawing is capped at 20 fps using a 50 ms timer. Logic steps: Snake 190 ms, Pong 22 ms, Tetris 22 ms, Space Invaders 24 ms, Mini Pac-Man 180 ms. Accumulated steps preserve source physics at the lower draw rate. This is autonomous motion rather than a fixed loop. Tetris advances through 1600 initial steps to show a recognizable board; invaders 90, snake 12. No flashing or entrance animation.

## Sessions and stopping

A fresh game/seed is selected on opening, Wake screen, AOD → active, and hidden → visible while active. Random choice excludes the immediately previous game. Session storage remembers the previous game across reloads in the same tab. The game stays selected throughout an active session. Theme/accent changes preserve the game and seed, restarting its deterministic simulation with the new palette.

AOD and animation Off unmount the canvas and clear its timer. Background tabs and reduced-motion preference show a static scene and schedule no animation timer. The minute clock and optional eight-second mode-preview cycle are separate. Wake screen is an unlock simulation, not an operating-system integration.

## WFF boundary

The JavaScript gameplay simulation is prototype-only. A realistic visual adaptation is five pre-rendered loops using AnimatedImage/Images, AnimationController and thumbnails, suppressed in ambient. Exact random no-repeat selection on each wake is **not verified** for the target WFF version. Do not silently replace this requirement with a fixed game. A deterministic or user-selected alternative would be a later documented trade-off. No production resource budget or platform version is selected here.

Sources: [homepage](https://builtbytegar.com/id/), [Android animated images](https://developer.android.com/training/wearables/wff/transform/images). Source snapshot: `design/references/homepage-arcade.js`.

## Figma representation

Board `8:357` in [the editable Design file](https://www.figma.com/design/UYyc0jsNrEaMNSluWORfxm?node-id=8-357) contains 15 native vector snapshots: each game at0,60,120 extra logic steps after its warm-up. Source drawing commands are recorded by `design/figma/export-arcade.mjs`, using seed42. Circles/arcs are sampled into vector polygons; these are representative design states, not production sprite exports.

| Game | Snapshot elapsed seconds after warm-up |
|---|---|
| Snake | 0 / 11.40 / 22.80 |
| Pong | 0 / 1.32 / 2.64 |
| Tetris | 0 / 1.32 / 2.64 |
| Space Invaders | 0 / 1.44 / 2.88 |
| Mini Pac-Man | 0 / 10.80 / 21.60 |

Native Figma click navigation demonstrates active → AOD → new active scene, starting at `9:2249`. There is no Figma gameplay engine, continuous ambient animation or randomized selection; the web prototype is the motion reference. Native transitions are instantaneous, matching the approved no-fade AOD switch. Runtime easing is only for reactive CSS icons: heartbeat1s ease-in-out, scale1→1.13 at15% and32%,1.02 at24%, rest1; walking900ms ease-in-out, y1px/−2px and rotation−7°/+7°. AOD must stop these immediately.

WFF adaptation should preserve appearance with pre-rendered clips; clip lengths, frame counts, compression and memory/power budget must be chosen and measured in a later feasibility phase. The autonomous browser simulation has no fixed seamless loop duration to copy directly.
