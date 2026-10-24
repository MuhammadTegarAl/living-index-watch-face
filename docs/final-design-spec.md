# Living Index — final design specification

Approved prototype revision 05; Figma handoff 24 October 2026. [Editable file and frame index](figma-handoff.md). Values below are logical native pixels, not dp. Preserve the approved prototype if a Figma renderer differs.

## Foundations

Canvas 466 × 466, circular radius 233, center (233,233). Device target 1.43-inch AMOLED, 326 PPI. The circular mask is mandatory; background arcade can reach the edge, information cannot be clipped. There is no universal rectangular safe inset: validate glyph and icon extents against the circle at every supported string. Standard clock bounds span x28–438; actual glyphs are centered within that box. Date x58–408. No central dark overlay; protection follows text glyphs only.

Tokens in `design/tokens.json` are authoritative. Newsreader 500 for time; Manrope 500 for date, values, captions and AM/PM. Time 112/120 normally; date 24/32; values 28/36; AM/PM 20/28; captions 10/14. Use tabular numerals where the font supports them. AOD retains weight 500. Figma optical-size support is limited; do not substitute a different brand font to hide the difference.

Dark: black #000000, cream #f0e7d9, secondary #b7ac9d, border #382d21, orange #e76f22, olive #8aac55, amber #d49a3a. Light: paper #f3efe4, ink #26251d, secondary #4f5440, border #c9c4af, orange #b65325, olive #59672f, amber #6b7137. Preview light outline 1px border; outer 7px shadow is presentation chrome. Icon stroke normally 1.8px. Slot gap 8px, trio 6px. Divider 1px.

## Adaptive layout

24h clock x28, width410. 12h clock x34, width352; AM/PM x380, width40, height28. Clock line-height120 except count0 =132. Date x58, width350, height32. Count0 12h retains 112px type; counts1–2 12h also112px.

| Enabled count | Clock y / 24h size | Date y | AM/PM y | Slot rectangles (x,y,w,h), in enabled ID order |
|---|---|---|---|---|
| 0 | 164 / 124 | 294 | 243 | none |
| 1 | 139 / 116 | 257 | 212 | (167,309,132,64) |
| 2 | 139 / 116 | 257 | 212 | (97,309,132,64), (237,309,132,64) |
| 3 | 128 / 112 | 246 | 201 | (60,300,110,64), (178,300,110,64), (296,300,110,64) |
| 4 | 112 / 112 | 226 | 185 | (97,268,132,64), (237,268,132,64), (97,332,132,64), (237,332,132,64) |

Count2 divider (232,323,1,36). Count4 dividers (121,332,224,1) and (232,280,1,104). No dividers for counts0,1,3. Count3 uses 25px values, 20px long values, 24px icons and maximum106px row width; other counts use28px icons.

## Four independent slot contracts

| Stable ID | Default | Four-enabled bounds | Intended WFF content |
|---|---|---|---|
| 0 | Battery 82% | (97,268,132,64) | RANGED_VALUE or SHORT_TEXT; icon fallback |
| 1 | Steps 6.4k | (237,268,132,64) | SHORT_TEXT or RANGED_VALUE; icon fallback |
| 2 | Heart 72 | (97,332,132,64) | SHORT_TEXT or RANGED_VALUE; icon fallback |
| 3 | Weather 28° | (237,332,132,64) | SHORT_TEXT with provider icon |

Defaults do not restrict provider replacement. All four use the same presentation capabilities, including a monochromatic icon when appropriate. These are a proposed supported subset, not a promise that a given provider publishes every type. LONG_TEXT, photos and arbitrary rich content have no approved renderer. EMPTY is a platform data state; the browser's explicit Blank configuration is what disables/reflows a slot. Native provider emptiness must not be conflated with user intent.

Normal row centers in64px height, value line36px, icon28px. Captioned row moves6px upward; caption top45px,10px text, .5px tracking. A value longer than five characters hides the icon and uses24px (trio20px); more than eight characters becomes first seven + ellipsis. Full accessible label retains meaning. Missing/unavailable data uses an em dash, preserves the slot and never becomes zero. Stale data retains value and age; mock age is30m and must become real provider metadata in production. Stale/unavailable suppress heartbeat/walking and charging assertion.

Visual bounds are not validated native tap regions. At326ppi,64px is approximately31.4dp; simply enlarging all targets to48dp would overlap some slots. Resolve hit regions and system editor selection on the device; do not claim touch compliance from this drawing. Keep stable IDs0–3 while repacking enabled slots in ascending ID order. No slot may overlap the clock.

## State rules

- Battery: normalized fill; low <15%, critical ≤5%, charging overrides warning when fresh. Low uses amber and exclamation; critical uses rust and stronger2.5px stroke; charging uses olive and bolt. Unknown is not empty/zero battery. Generic RANGED_VALUE does not guarantee charging metadata.
- Heart: an explicit fresh provider alert animates the heart; no medical threshold inferred from BPM. The fixture's188 is not a diagnosis. Steps animate only on an explicit fresh walking flag.
- Weather: clear/cloudy/rain × day/night; sun and moon differ. Prefer provider icon; do not parse arbitrary text to guess conditions.
- Prayer: next scheduled time (15:20 / ASR · NEXT) or remaining current window (42m / DHUHR · LEFT). Provider owns prayer calculations, zone, location, method and expiry. Countdown clamps at zero. Mosque comes from provider or explicit slot styling, not provider-name guessing. A particular third-party app is not yet verified.

## Active, AOD and customization

Active keeps selected light/dark palette and full content. AOD always uses dark, keeps all enabled content and geometry, multiplies content brightness by .66 and removes arcade, shadows and all continuous icon motion. The browser's multiplier is a design preview, not a calibrated nits target. Test illuminated pixels across extreme values and all counts: dimming alone does not satisfy Google's ambient pixel guidance.

Settings: time format, four independent providers, theme, accent, arcade on/off. WFF List/Color/Boolean configurations are candidate mappings; provider selection stays in the system editor. Figma screens are editable journey illustrations, not exact host editor screens. No arbitrary medical alert or prayer metadata is assumed available. Exact adaptive layout and random scene-on-wake behavior remain production feasibility gates.

Motion behavior and timing: [motion-spec.md](motion-spec.md). Feature classifications: [wff-parity-matrix.md](wff-parity-matrix.md). No production implementation begins in this phase.
