import { test } from "node:test";
import assert from "node:assert/strict";
import { games, chooseGame, seededRandom } from "../src/arcade-session.ts";
import { createArcade } from "../src/arcade-engine.js";
import { sanitizePreferences } from "../src/model.ts";
test("wake selection excludes previous game and reaches all alternatives", () => {
  for (const previous of games) {
    const seen = new Set();
    for (let i = 0; i < 100; i++) {
      const game = chooseGame(previous, () => i / 100);
      assert.notEqual(game, previous);
      seen.add(game);
    }
    assert.equal(seen.size, 4);
  }
});
test("seeded scene is reproducible", () => {
  const a = seededRandom(42),
    b = seededRandom(42);
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
});
test("older stored preferences migrate to dark without losing selections", () => {
  const p = sanitizePreferences({
    theme: "invalid",
    format: "12h",
    accent: "olive",
    slots: [{ provider: "Date", condition: "Stale" }],
  });
  assert.equal(p.theme, "dark");
  assert.equal(p.slots[0].provider, "Date");
  assert.equal(p.format, "12h");
  assert.equal(sanitizePreferences({ theme: "light" }).theme, "light");
});
test("all five original game simulations advance and draw finite geometry", () => {
  for (const game of games) {
    let calls = 0;
    const draw = (...args: unknown[]) => {
      calls++;
      for (const arg of args)
        if (typeof arg === "number") assert.ok(Number.isFinite(arg), game);
    };
    const context = {
      fillRect: draw,
      beginPath: draw,
      moveTo: draw,
      lineTo: draw,
      stroke: draw,
      arc: draw,
      fill: draw,
      closePath: draw,
    };
    const engine = createArcade(
      context as unknown as CanvasRenderingContext2D,
      game,
      seededRandom(42),
    );
    for (let i = 0; i < 3000; i++) {
      engine.update();
      if (i % 50 === 0)
        engine.draw(260, 104, {
          line: "#382d21",
          primary: "#d49a3a",
          secondary: "#8aac55",
          accent: "#e76f22",
          surface: "#19150f",
          text: "#f0e7d9",
        });
    }
    assert.ok(calls > 100, game);
  }
});
