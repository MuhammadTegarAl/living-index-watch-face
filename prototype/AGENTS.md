# Prototype Instructions

## Durable revision 05 — adaptive complications

- Pack only enabled (non-Blank) slots. Keep their original configuration IDs/order; never discard their settings or reflow for missing/stale data.
- Zero complications: larger centered clock/date group. One: centered beneath time/date. Two: centered pair. Three: centered compact row. Four: existing 2×2 grid.
- Apply the same geometry to active/AOD and both themes. Keep 12-hour period clear. No empty separators when no slots are enabled.

## Durable revision 04

- Apply contrast protection only around text glyphs; no central/radial background overlay. Empty areas beside the date must retain ambient visibility.
- Battery alert begins strictly below 15%; 15% is normal. At 5% and below use critical emphasis. Charging uses a lightning symbol and olive color, with priority over low alerts. No new continuous battery animation. Missing/stale data must not imply active charging.

## Durable revision 03 — 24 October 2026

- Expand arcade across the circular background; keep a quieter region behind primary information.
- Compact the four complications. Battery fill follows percentage, with low and critical states.
- Pulse/glow heart only on an explicit fresh provider alert; animate steps only on fresh walking status. Weather icons distinguish clear/cloudy/rain and day/night.
- Stop all icon and ambient motion in AOD, hidden tabs and reduced motion.
- Support prayer next-time and current-window remaining-time previews with a mosque icon. Actual app compatibility is unverified. Never infer prayer semantics or health alerts from arbitrary provider text.

## Durable user direction — 23 October 2026 revision

- Support active light and dark themes using the current Built by Tegar site tokens.
- AOD retains the dark face's clock, date, all four configured complications, icons and accent hues with reduced brightness. No motion. AOD always uses dark even when active is light.
- Replace the tiny moving grid with autonomous pixel arcade scenes based on the actual desktop homepage: Snake, Pong, Tetris, Space Invaders, Mini Pac-Man. No gameplay controls.
- Randomize to a different game each wake/unlock session or AOD-to-active transition. Keep stable during a session. Browser Wake screen is a simulation, not an OS lock integration.
- Remain a web prototype; document WFF gaps without silently replacing the requested visuals.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
