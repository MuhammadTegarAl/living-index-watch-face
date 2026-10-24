# WFF parity — Phase 3 handoff, approved prototype revision 05

Updated 24 October 2026. The native Figma artifact is linked in [figma-handoff.md](figma-handoff.md). Native components and static vector storyboards do not establish production WFF parity. No target WFF version or minimum OS decision is made in this design phase.

Revision 05 adaptive slots: **Requires WFF adaptation / target behavior not yet verified**. Browser layout uses explicit Blank configuration, not data expiry, to choose 0–4 geometry while retaining stable slot IDs. Production needs verified provider-empty/configuration detection and consistent visible bounds/tap regions for each preset. Do not promise arbitrary runtime WFF reflow; explicit count/layout presets are a possible documented fallback. No WFF implementation is generated here.

Revision 04 charging: browser simulation exposes an explicit charging boolean. RANGED_VALUE alone does not convey charging state. A future implementation must use an appropriate native battery/charging data source or provider-supplied icon; parity for arbitrary third-party battery providers is not verified. Low-battery threshold is a design preference (<15%), critical <=5%; state icons remain static in AOD.

## Reactive complications and prayer integration

| Feature | Classification | Constraint |
|---|---|---|
| Battery fill | Prototype and WFF compatible | RANGED_VALUE normalized numeric data can drive the gauge; missing data must not become zero |
| Day/night weather icons | Requires WFF adaptation | Prefer provider-supplied monochromatic icon. Arbitrary SHORT_TEXT does not promise weather/day-night semantics |
| Alert heartbeat / walking motion | Not yet verified | Standard complication text does not supply universal alert or walking flags; target data source and native animation gating need validation. Never parse strings to infer medical alerts |
| Prayer scheduled time / countdown | Requires WFF adaptation | Third-party app must publish a compatible Wear OS complication service, typically SHORT_TEXT. Provider owns location, method, prayer selection, expiry and time-dependent text |
| Mosque icon | Requires WFF adaptation | Prefer provider icon; otherwise explicit per-slot prayer styling chosen by user. Do not auto-detect religion or provider meaning from display text |
| Specific prayer app compatibility | Not yet verified | No application identified or tested |
| Current-window countdown | Prototype only | Mock deadline; provider must define actual window end. No astronomical calculation in the face |

Android supports time-dependent complication text such as TimeDifferenceComplicationText so a provider can supply countdown text without minute-by-minute service polling. See [official data-source guidance](https://developer.android.com/training/wearables/complications/exposing-data) and [Android's complication data-source overview](https://android-developers.googleblog.com/2025/08/building-complication-data-sources-wear-os.html). Generic providers do not expose arbitrary custom semantic fields to a WFF face. The browser's typed simulation fields are an interaction contract to validate, not a claim of platform support.

Compatible means a documented primitive exists, not that this web prototype has been compiled for the watch. Official complication-slot, ambient and user-configuration references rechecked 24 October 2026.

| Feature | Classification | Treatment |
|---|---|---|
| Clock, date, AM/PM | Prototype and WFF compatible | DigitalClock/TimeText; test explicit override versus system 12/24 preference [1] |
| Four independent complications | Prototype and WFF compatible | Stable IDs, SHORT_TEXT/RANGED_VALUE/EMPTY presentations [2] |
| Light/dark and accent choices | Prototype and WFF compatible | Color/list configurations; ambient always uses dark [3] |
| Animation on/off | Prototype and WFF compatible | Boolean configuration [3] |
| Dark AOD with all four slots/icons | Prototype and WFF compatible | Ambient variants and lower luminance [4] |
| Precise dimming, pixel budget, burn-in | Not yet verified | .66 is a browser simulation. Old 5.25% AOD sample is obsolete; all values/times need renewed validation against 15% guidance [4] |
| Autonomous JS game simulation | Prototype only | WFF does not execute this JavaScript |
| Five-game visual motion | Requires WFF adaptation | Five pre-rendered animated-image loops and thumbnails; target version/resource budget to validate [5] |
| Random, no-repeat scene every wake | Not yet verified | Exact WFF wake trigger, randomness and previous-state memory require investigation; do not silently substitute fixed selection |
| Provider availability, permissions, sensors | Not yet verified | Fixtures are not real readings; test actual watch providers |
| Long values, stale readings | Requires WFF adaptation | Native text fitting and provider expiry metadata replace web truncation/mock age |
| Typography/localization | Requires WFF adaptation | Package fonts and verify native rendering/locale resources |
| Desktop settings, localStorage, fixture controls | Prototype only | Native Wear OS editor owns actual settings UI |
| Wake button, automatic 8s preview cycle | Prototype only | Review simulation; OS owns real lifecycle |
| CSS reduced-motion / browser visibility | Prototype only | Browser lifecycle policies, not a promised WFF preference |
| Native/enlarged/physical preview | Prototype only | Review tools |
| Xiaomi OS/WFF compatibility and power | Not yet verified | No device or production deployment |

1. [DigitalClock](https://developer.android.com/reference/wear-os/wff/clock/digital-clock)
2. [ComplicationSlot](https://developer.android.com/reference/wear-os/wff/complication/complication-slot)
3. [User configurations](https://developer.android.com/training/wearables/wff/personalization/user-configurations)
4. [Ambient requirements](https://developer.android.com/training/wearables/wff/ambient)
5. [Animated images](https://developer.android.com/training/wearables/wff/transform/images)

## Figma delivery boundaries

| Feature | Classification | Treatment |
|---|---|---|
| Figma native clock/slot components | Prototype and WFF compatible | Editable design primitives; engineering must translate them, not execute Figma components |
| Figma arcade snapshots | Requires WFF adaptation | Representative vectors; not encoded animated-image assets or seamless production loops |
| Figma click-through screens | Prototype only | Navigation illustration, no persisted configuration or live provider values |
| Newsreader optical sizing | Requires WFF adaptation | Figma exposes weight but not the browser optical-size axis; validate packaged font rendering on target |
| Seven sections across three pages | Prototype only | Figma Starter plan limit; no effect on runtime design |

Stop after the design handoff. Preserve the requested visual behavior; document platform trade-offs before Android/WFF implementation.
