# Figma authoring record

Actual file: https://www.figma.com/design/UYyc0jsNrEaMNSluWORfxm

`*-ledger.json` records native node IDs. `component-ledger.json` contains reusable components and watch variant mappings. `qa.json` summarizes inspection. The session identifier in the original foundation ledger is historical workflow metadata, not an authentication credential.

The JavaScript files are incremental authoring inputs for the connected `use_figma` API, not an Android app, Figma plugin package or one-click rebuild. They depend on recorded node IDs and the common helper. Later visual repairs were applied directly to those recorded nodes. Do not rerun creation scripts into the same file without checking IDs, or they will duplicate content.

`export-arcade.mjs` records representative SVGs from the approved prototype's own game drawing functions. `ambient/` preserves editable vector source snapshots. `update-tokens.mjs` synchronizes final layout values into the existing token document. It does not change the live prototype.

Full human-readable handoff: `docs/figma-handoff.md` and `docs/final-design-spec.md`.
