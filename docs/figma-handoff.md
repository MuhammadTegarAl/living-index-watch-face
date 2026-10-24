# Phase 3 — editable Figma handoff

24 October 2026. Source: approved Living Index prototype revision 05, source commit `466e235`.

**[Open Built by Tegar — Wear OS Watch Face](https://www.figma.com/design/UYyc0jsNrEaMNSluWORfxm?node-id=5-659)**

This is a native editable Design file, not screenshots imported as components. The connected tooling successfully created frames, editable text, vector icons, component sets, instances, variables, text styles and prototype navigation.

## Organization

The connected Starter workspace rejected seven pages and multiple variable modes. The seven requested sections are therefore organized across three pages, with separate dark/light token namespaces in one variable mode.

| Section | Node | Page |
|---|---|---|
| 01 — Brand & Design Foundations | `7:2` | 01–02 — Foundations & Direction |
| 02 — Concept & Final Direction | `7:46` | same |
| 03 — Watch Face Components | `3:2` | 03–04 — Components & States |
| 04 — Active & AOD States | `5:659` | same |
| 05 — Customization | `7:328` | 05–07 — Customization, Motion & Handoff |
| 06 — Motion & Transitions | `8:357` | same |
| 07 — Wear OS Engineering Handoff | `8:699` | same |

Use a node URL by appending `?node-id=7-2`, for example. All creation ledgers are under `design/figma/`; Phase 1 file and assets remain intact.

## Native library

- 77 components, including 30 watch variants: Active = theme × format × enabled count (20); AOD = format × count (10).
- Five component sets: WatchFace / Active, WatchFace / AOD, Complication / Slot, Battery / Status, Ambient / AnimationState.
- Slot variants: ShortText, IconText, RangedValue, Empty, Unavailable, Captioned. Text and icon-swap properties remain editable. Native auto-layout rows center icon/value content.
- Clock / 24Hour, Clock / 12Hour, Clock / AMPM; Date / Full and Compact; WatchFace / Base; Ambient / Background.
- 14 vector icon atoms; five battery states; 15 source-derived arcade vector snapshots (five games × three simulation states).
- 39 scoped variables with semantic color aliases and code syntax; nine text styles. Some documentation and representative arcade vector colors are literal source values rather than bound variables. Code syntax names are handoff mappings, not a claim that every CSS variable exists in the prototype.

## Key frames

| Frame | Node |
|---|---|
| Active 24h / all four | `5:664` |
| Active 12h | `5:717` |
| AOD 24h / 12h | `5:772` / `5:818` |
| Light 24h / 12h | `5:866` / `5:1024` |
| Zero / one / two / three complications | `5:919` / `5:933` / `5:955` / `5:987` |
| Prayer time + night rain | `5:1079` |
| Unavailable | `5:1154` |
| Olive / amber | `5:1207` / `5:1260` |
| Charging / low / critical | `5:1313` / `5:1366` / `5:1419` |
| Long and stale | `5:1472` |
| Xiaomi schematic mockup | `7:266` |

## Interaction and motion

Top-level Figma demo frames on page 3 provide click-through navigation. Start at `9:2099` for customization or `9:2249` for active → AOD → wake. These are illustrative navigation sequences: selections do not persist and the arcade does not simulate gameplay inside Figma. The [live prototype](https://muhammadtegaral.github.io/living-index-preview/) is the complete behavioral reference. See [motion specification](motion-spec.md).

## QA and limits

Confirmed through native inspection: 466 × 466 circular watch components, radius 233, clipping enabled, editable Newsreader/Manrope text, no missing fonts, 30 watch variants, 39 variables and nine text styles. Icons are vector layers and UI contains no raster image dependencies. Screenshots were inspected for hierarchy, packing, text overlap, AOD and icon substitutions; a mistaken inherited battery icon on heart slots was corrected. Light icon token bindings and the circular preview outline were repaired afterward.

Screenshots are in `design/previews/phase-03/`. The dedicated screenshot tool hit a Starter MCP quota; native canvas screenshots through the available editing API subsequently verified the final foundations, library overview, state board, light12h and engineering notes. `foundations.png`, `states.png`, `light-12h.png` and `handoff.png` contain those final captures. The final ranged-value atom repair was also visually checked; its battery icon and the separate heart icon were confirmed structurally. `components.png` precedes only that atom repair and added section labels. `prayer.png`, `active-first.png`, and `active-weight.png` are earlier QA captures, not final screenshots. Other board screenshots precede the last light outline/color polish. Figma Present navigation was connected but has not been exercised in an interactive browser.

The renderer exposes Newsreader weight but not its optical-size axis; native Figma numeral shapes differ slightly from browser rendering. The device mockup is an editable schematic, not an accurate hardware CAD model. Exact webpage screenshot comparison at revision 05 was unavailable because the browser connection was absent; geometry was checked against the approved source and prior captures. Device-scale legibility and runtime feasibility still require a later on-watch review.

No Android project, APK or production WFF was created. Platform feasibility gates remain explicit in [the parity matrix](wff-parity-matrix.md).
