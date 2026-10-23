# Living Index — Phase 2, revision 02

Run from `prototype/` with Node 22.18+: `npm install`, then `npm run dev -- --host 127.0.0.1 --port 4173`. Open http://localhost:4173/. The preview is running for delivery. `npm run build` checks TypeScript and bundles; `npm test` runs eight test groups. pnpm is supported by its lockfile. `prototype/start-local.ps1` can use Codex's bundled Node on this Windows machine.

## Revised requirements — 23 October 2026

These supersede the original minimal AOD and two-cell grid.

- **Active light/dark:** exact current website palettes. Light uses paper, dark ink and rust/olive accents. Page shell follows the theme; the light circular screen has a subtle border. Theme persists with existing preferences.
- **AOD:** always dark, including when active is light. Retains clock, date, all four configured complications, icons, rules and accent hues. A uniform .66 brightness multiplier simulates dimming, not calibrated hardware luminance. No arcade remains in AOD.
- **Ambient arcade:** five autonomous games adapted from the actual desktop homepage. A 260 ×104 stage above the clock avoids overlap. No gameplay controls. New wakes select a different random game; details in `motion-spec.md`.
- **Wake screen:** external button simulates unlock. Review tools can select a scene for inspection. No actual OS-lock integration.

## Preserved design and functionality

466 ×466 circular face. Newsreader 112/120 clock at(28,112), width410; 12-hour variant at(34,112), width352, AM/PM at(380,185). Manrope date at(58,226), width350,24/32. Four 132 ×88 slots at(97,268),(237,268),(97,356),(237,356). Geometry remains unchanged. Full optical-size Newsreader and Manrope are bundled locally. Browser value weight 500 retains the earlier optical correction to Phase 1’s600 token.

Local live time updates at minute boundaries, no seconds. English/Indonesian compact dates. Four independent slots: battery, steps, heart rate, weather, next event, date or blank. All data is simulated. Long/missing/unavailable/stale fixtures remain; missing is a dash, long strings shrink and truncate within the slot, blank renders nothing. No sensor or calendar permissions.

Versioned localStorage loads defensively. Older preferences default to dark without losing choices. Reset restores defaults. Game sessions are separate from persistent preferences. Automatic preview cycles active/AOD every 8 seconds. Native 1×, enlarged and physical-reference views remain; narrow screens fit the face and stack controls.

## Structure

`App.tsx`: settings, storage, session lifecycle. `WatchFace.tsx`: circular face and complications. `Arcade.tsx`: canvas, palettes, bounded timer. `arcade-session.ts`: no-repeat selection and seeded randomness. `arcade-engine.js`: homepage game logic without DOM/input hooks, with declaration contract in `arcade-engine.d.ts`. `model.ts`: clock/provider types. Both theme token sets are in `design/tokens.json`; original source captures in `design/references/`.

## Scope and validation limits

Labeled native controls, pressed states, focus indicators, full accessible complication labels and reduced-motion behavior remain. AOD retains all information with no animation callbacks. The 36.31 mm CSS reference is approximate; actual wrist readability, OLED brightness, battery impact, worst-case illuminated pixels and WFF behavior remain unverified. The printable proof is explicitly a Phase 1 artifact and predates the revised AOD/themes.

No Android application, package or production XML. See `wff-parity-matrix.md` and the current `design-qa.md`.
# Revision 03 update — 24 October 2026

Full-face ambient canvas with quiet central mask; four slots remain at x97/x237, now y268/y332 with 132 × 64 bounds. Horizontal separator y332. Time and date retain their original positions. All four complications remain in dark, dimmed, static AOD.

Simulated readings controls expose battery 0–100%, BPM, explicit provider alert, walking, clear/cloudy/rain and day/night. Readings are session-only review fixtures; actual customization choices remain persisted. Reset restores both. Missing/stale states suppress motion. Icons use Lucide 0.468.0 plus Tabler 3.34.1 building-mosque (MIT).

Two prayer choices share SHORT_TEXT geometry and mosque icon: next scheduled prayer (sample ASR 15:20) and current prayer-window remaining time (sample DHUHR 42m, minute countdown, zero floor). The window interpretation is provisional and belongs to the eventual provider; these are not real prayer times. Exactly four slots remain regardless of selected providers.

# Revision 04

Central ambient masking removed; only glyph-local contrast shadows remain. Battery warning uses an exclamation mark below 15%, critical stroke emphasis at or below 5%, and an olive lightning icon when charging. Charging takes precedence over warning color and remains identifiable in static AOD. Missing/stale data does not assert current charge status. A new simulated charging checkbox controls this fixture; no native battery connection is implied.

# Revision 05 — adaptive layout

Four independent settings slots remain available. Only Blank disables a slot; unavailable/missing/stale providers retain their position. Enabled items pack in configuration order, preserving stable IDs. Settings labels are now Complication 1–4 because positions can move.

| Enabled | Time/date placement | Complications |
|---|---|---|
| 0 | Clock y164, 124px type (112px in 12h); date y294 | None; no rules |
| 1 | Clock y139, 116px (112px in 12h); date y257 | Centered x167/y309, 132×64 |
| 2 | Same as 1 | x97/237 at y309, 132×64; short central separator |
| 3 | Clock y128, 112px; date y246 | x60/178/296 at y300, 110×64; 25px values, 24px icons |
| 4 | Original clock y112/date y226 | Original compact 2×2 at x97/237 and y268/332 |

Geometry is shared by light/dark and AOD. No layout animation runs; mode transitions do not reposition information. AM/PM tracks the clock's vertical shift. Glyph-only contrast protection remains.

