# Living Index — Built by Tegar

A personal Xiaomi Watch 2 watch-face design study and interactive web prototype, inspired by [Built by Tegar](https://builtbytegar.com).

[Open the live prototype](https://muhammadtegaral.github.io/living-index-preview/) · [Hosting and update instructions](docs/hosting.md)

[Open the editable Figma design system](https://www.figma.com/design/UYyc0jsNrEaMNSluWORfxm?node-id=5-659) · [Phase 3 handoff and QA limits](docs/figma-handoff.md) · [Final design specification](docs/final-design-spec.md)

![Living Index preview](design/previews/revision-03/dark-face.png)

## Run locally

Requires Node.js 22.18+ and pnpm.

```sh
cd prototype
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1 --port 4173
```

Open http://localhost:4173/.

```sh
pnpm test
pnpm build
```

## Prototype

- Circular 466 × 466 canvas, live local clock, 12/24-hour formats.
- Light/dark themes and dimmed, static dark AOD.
- Four independently configurable complications, reactive icon states and prayer-time previews.
- Five autonomous pixel arcade backgrounds, randomized on simulated wake.
- Accessible desktop settings and persisted customization preferences.

All readings are simulated. This is a design prototype, not a Wear OS application or production Watch Face Format implementation. Source is private; compiled browser assets are public through GitHub Pages.

## Project contents

- `prototype/`: React, TypeScript and Vite source, tests and local run instructions.
- `design/`: tokens, visual references and preview captures.
- `docs/`: brand research, design decisions, motion specification and WFF feasibility.
- Root design assets: original Phase 1 mockups and handoff.

See [prototype specification](docs/prototype-spec.md), [motion specification](docs/motion-spec.md), [platform parity](docs/wff-parity-matrix.md), and [QA status](design-qa.md). Revision 03 build and 11 automated tests passed; its final light/AOD/reactive-icon visual matrix remains incomplete after the browser connection was lost.

## Asset notes

Arcade logic derives from the Built by Tegar homepage (source snapshot retained in `design/references/`). UI icons use Lucide 0.468.0 and Tabler 3.34.1; both are MIT licensed. Website and Xiaomi reference imagery are retained as design references; no license to redistribute third-party imagery is implied.
