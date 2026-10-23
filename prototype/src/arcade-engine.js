/** Ambient game logic adapted from Built by Tegar homepage HeroArcade, inspected 2026-10-23.
 * Source snapshot: design/references/homepage-arcade.js. No input listeners, analytics or DOM hooks.
 * Retains the original five game behaviors and pixel sprites. Controlled by Arcade.tsx lifecycle.
 */
export function createArcade(d, game, random = Math.random) {
  let S = 0;
  const k = (value) => {
    S = value;
  };
  const A = () => false;
  const g = new Set();
  const q = (e, r, t = 24, n = 16) => {
      const f = Math.min(e / t, r / n);
      return {
        cell: f,
        ox: (e - f * t) / 2,
        oy: (r - f * n) / 2,
        columns: t,
        rows: n,
      };
    },
    v = (e, r, t, n, f = 0.13) => {
      const h = Math.max(1, t * f);
      ((d.fillStyle = n), d.fillRect(e + h, r + h, t - h * 2, t - h * 2));
    },
    V = (e, r, t, n, f) => {
      ((d.fillStyle = f),
        e.forEach((h, i) =>
          [...h].forEach((a, x) => {
            a === "1" &&
              d.fillRect(
                Math.round(r + x * n),
                Math.round(t + i * n),
                Math.ceil(n),
                Math.ceil(n),
              );
          }),
        ));
    },
    I = (e, r) => {
      ((d.globalAlpha = 0.28), (d.strokeStyle = r.line), (d.lineWidth = 1));
      for (let t = 0; t <= e.columns; t++)
        (d.beginPath(),
          d.moveTo(e.ox + t * e.cell + 0.5, e.oy),
          d.lineTo(e.ox + t * e.cell + 0.5, e.oy + e.rows * e.cell),
          d.stroke());
      for (let t = 0; t <= e.rows; t++)
        (d.beginPath(),
          d.moveTo(e.ox, e.oy + t * e.cell + 0.5),
          d.lineTo(e.ox + e.columns * e.cell, e.oy + t * e.cell + 0.5),
          d.stroke());
      d.globalAlpha = 1;
    },
    ae = (() => {
      const e = [
        { x: 1, y: 0, key: "right" },
        { x: 0, y: 1, key: "down" },
        { x: -1, y: 0, key: "left" },
        { x: 0, y: -1, key: "up" },
      ];
      let r = e[0],
        t = r,
        n = Array.from({ length: 7 }, (a, x) => ({ x: 9 - x, y: 8 })),
        f = { x: 18, y: 5 };
      const h = (a) => n.some((x) => x.x === a.x && x.y === a.y),
        i = () =>
          e
            .filter((a) => a.x !== -r.x || a.y !== -r.y)
            .sort(() => random() - 0.5)[0];
      return {
        input(a) {
          const x = {
              ArrowRight: "right",
              d: "right",
              ArrowDown: "down",
              s: "down",
              ArrowLeft: "left",
              a: "left",
              ArrowUp: "up",
              w: "up",
            },
            m = e.find((c) => c.key === x[a]);
          m && (m.x !== -r.x || m.y !== -r.y) && (t = m);
        },
        update() {
          (!A() && random() < 0.18 && (t = i()), (r = t));
          let a = { x: (n[0].x + r.x + 24) % 24, y: (n[0].y + r.y + 16) % 16 };
          if (
            (h(a) &&
              ((n = n.slice(0, Math.max(4, n.length - 2))),
              (r = i()),
              (t = r),
              (a = {
                x: (n[0].x + r.x + 24) % 24,
                y: (n[0].y + r.y + 16) % 16,
              })),
            n.unshift(a),
            a.x === f.x && a.y === f.y)
          ) {
            k(S + 10);
            do
              f = {
                x: 1 + Math.floor(random() * 22),
                y: 1 + Math.floor(random() * 14),
              };
            while (h(f));
          } else n.pop();
        },
        draw(a, x, m) {
          const c = q(a, x);
          (I(c, m),
            n.forEach((p, w) =>
              v(
                c.ox + p.x * c.cell,
                c.oy + p.y * c.cell,
                c.cell,
                w ? m.primary : m.secondary,
              ),
            ),
            v(
              c.ox + f.x * c.cell,
              c.oy + f.y * c.cell,
              c.cell,
              m.accent,
              0.25,
            ));
        },
      };
    })(),
    le = (() => {
      let e = 6,
        r = 6,
        t = { x: 12, y: 8, vx: 0.16, vy: 0.105 };
      return {
        input() {},
        update() {
          const n =
            g.has("ArrowUp") || g.has("w")
              ? -1
              : g.has("ArrowDown") || g.has("s")
                ? 1
                : 0;
          ((e = Math.max(
            1,
            Math.min(12, e + (A() ? n * 0.16 : t.y > e + 1.5 ? 0.08 : -0.08)),
          )),
            (r = Math.max(
              1,
              Math.min(12, r + (t.y > r + 1.5 ? 0.067 : -0.067)),
            )),
            (t.x += t.vx),
            (t.y += t.vy),
            (t.y < 1 || t.y > 15) &&
              ((t.vy *= -1), (t.y = Math.max(1, Math.min(15, t.y)))),
            t.x < 2 &&
              t.y >= e &&
              t.y <= e + 3 &&
              ((t.vx = Math.abs(t.vx)), k(S + 1)),
            t.x > 22 && t.y >= r && t.y <= r + 3 && (t.vx = -Math.abs(t.vx)),
            (t.x < 0 || t.x > 24) &&
              ((t = {
                x: 12,
                y: 4 + random() * 8,
                vx: t.x < 0 ? 0.16 : -0.16,
                vy: (random() - 0.5) * 0.24,
              }),
              k(0)));
        },
        draw(n, f, h) {
          const i = q(n, f);
          I(i, h);
          for (let a = 0; a < 3; a++)
            (v(i.ox + i.cell, i.oy + (e + a) * i.cell, i.cell, h.secondary),
              v(
                i.ox + 22 * i.cell,
                i.oy + (r + a) * i.cell,
                i.cell,
                h.primary,
              ));
          v(i.ox + t.x * i.cell, i.oy + t.y * i.cell, i.cell, h.accent, 0.22);
        },
      };
    })(),
    oe = (() => {
      const t = Array.from({ length: 18 }, () => Array(10).fill(0)),
        n = [
          [[1, 1, 1, 1]],
          [
            [1, 1],
            [1, 1],
          ],
          [
            [0, 1, 0],
            [1, 1, 1],
          ],
          [
            [1, 0],
            [1, 0],
            [1, 1],
          ],
          [
            [0, 1],
            [0, 1],
            [1, 1],
          ],
          [
            [0, 1, 1],
            [1, 1, 0],
          ],
        ];
      let f = n[0],
        h = 3,
        i = 0,
        a = 0,
        x = 0;
      const m = (l) => l[0].map((s, o) => l.map((y) => y[o]).reverse()),
        c = (l = f, s = h, o = i) =>
          l.every((y, M) =>
            y.every(
              (P, R) =>
                !P ||
                (s + R >= 0 &&
                  s + R < 10 &&
                  o + M < 18 &&
                  (o + M < 0 || !t[o + M][s + R])),
            ),
          ),
        p = () => {
          if (
            ((f = n[Math.floor(random() * n.length)]),
            (h = Math.floor((10 - f[0].length) / 2)),
            (i = 0),
            (x = 0),
            !c())
          )
            for (let l = 0; l < 6; l++) t[l].fill(0);
        },
        w = () => {
          if (((x = 0), c(f, h, i + 1))) i++;
          else {
            f.forEach((s, o) =>
              s.forEach((y, M) => {
                y && i + o >= 0 && (t[i + o][h + M] = 1);
              }),
            );
            let l = 0;
            for (let s = 17; s >= 0; s--)
              t[s].every(Boolean) &&
                (t.splice(s, 1), t.unshift(Array(10).fill(0)), l++, s++);
            (k(S + (l ? l * 100 : 1)), p());
          }
        };
      return (
        p(),
        {
          input(l) {
            if (
              ((l === "ArrowLeft" || l === "a") && c(f, h - 1, i) && h--,
              (l === "ArrowRight" || l === "d") && c(f, h + 1, i) && h++,
              l === "ArrowUp" || l === "w")
            ) {
              const s = m(f);
              c(s) && (f = s);
            }
            (l === "ArrowDown" || l === "s" || l === " ") && (w(), (x = 0));
          },
          update() {
            if ((a++, (x += A() ? 0.052 : 0.032), !A() && a % 28 === 0)) {
              if (random() < 0.25) {
                const s = m(f);
                c(s) && (f = s);
              }
              const l = random() < 0.5 ? -1 : 1;
              c(f, h + l, i) && (h += l);
            }
            x >= 1 && w();
          },
          draw(l, s, o) {
            const y = q(l, s, 16, 18);
            I(y, o);
            const M = y.ox + 3 * y.cell;
            t.forEach((R, K) =>
              R.forEach(
                (Y, _) =>
                  Y && v(M + _ * y.cell, y.oy + K * y.cell, y.cell, o.primary),
              ),
            );
            const P = i + (c(f, h, i + 1) ? x : 0);
            f.forEach((R, K) =>
              R.forEach(
                (Y, _) =>
                  Y &&
                  v(
                    M + (h + _) * y.cell,
                    y.oy + (P + K) * y.cell,
                    y.cell,
                    o.secondary,
                  ),
              ),
            );
          },
        }
      );
    })(),
    re = (() => {
      const e = [
          ["01110", "11011", "11111", "10101"],
          ["10101", "01110", "11111", "01010"],
          ["01110", "10101", "11111", "01010"],
        ],
        r = ["0001000", "0011100", "0111110", "1111111", "1011101"],
        t = Array.from({ length: 30 }, (w, l) => ({
          x: ((l * 37) % 239) / 10,
          y: ((l * 61) % 157) / 10,
          size: l % 7 === 0 ? 2 : 1,
        }));
      let n = 12,
        f = 1,
        h = 0,
        i = 0,
        a = 0,
        x = 1,
        m = [],
        c = [],
        p = Array.from({ length: 18 }, (w, l) => ({
          x: 4 + (l % 6) * 3.15,
          y: 3 + Math.floor(l / 6) * 2.3,
          type: Math.floor(l / 6),
          alive: !0,
        }));
      return {
        input(w) {
          w === " " && m.push({ x: n, y: 13 });
        },
        update() {
          h++;
          const w =
            g.has("ArrowLeft") || g.has("a")
              ? -1
              : g.has("ArrowRight") || g.has("d")
                ? 1
                : 0;
          if (
            ((n = Math.max(1, Math.min(22, n + (A() ? w * 0.24 : f * 0.075)))),
            !A() && (n > 20 || n < 4) && (f *= -1),
            (i += x * 0.018),
            Math.abs(i) > 1.2 && ((x *= -1), (a = Math.min(2, a + 0.18))),
            ((!A() && h % 34 === 0) || (A() && g.has(" ") && h % 8 === 0)) &&
              m.push({ x: n, y: 13 }),
            h % 68 === 0)
          ) {
            const l = p.filter((o) => o.alive),
              s = l[Math.floor(random() * l.length)];
            s && c.push({ x: s.x + i, y: s.y + a + 1 });
          }
          (m.forEach((l) => (l.y -= 0.29)),
            c.forEach((l) => (l.y += 0.13)),
            (m = m.filter((l) => l.y > -1)),
            (c = c.filter((l) => l.y < 16)),
            m.forEach((l) =>
              p.forEach((s) => {
                s.alive &&
                  Math.abs(s.x + i - l.x) < 0.85 &&
                  Math.abs(s.y + a - l.y) < 0.75 &&
                  ((s.alive = !1), (l.y = -2), k(S + 10));
              }),
            ),
            p.some((l) => l.alive) ||
              (p.forEach((l) => (l.alive = !0)), (a = 0), k(S + 100)));
        },
        draw(w, l, s) {
          const o = q(w, l);
          (I(o, s),
            (d.globalAlpha = 0.55),
            t.forEach((y) => {
              ((d.fillStyle = y.size === 2 ? s.primary : s.text),
                d.fillRect(
                  o.ox + y.x * o.cell,
                  o.oy + y.y * o.cell,
                  y.size,
                  y.size,
                ));
            }),
            (d.globalAlpha = 0.18),
            (d.fillStyle = s.secondary),
            d.beginPath(),
            d.arc(
              o.ox + 20.5 * o.cell,
              o.oy + 3 * o.cell,
              o.cell * 1.25,
              0,
              Math.PI * 2,
            ),
            d.fill(),
            (d.globalAlpha = 1),
            p
              .filter((y) => y.alive)
              .forEach((y) =>
                V(
                  e[y.type],
                  o.ox + (y.x + i) * o.cell,
                  o.oy + (y.y + a) * o.cell,
                  o.cell * 0.18,
                  y.type === 0
                    ? s.accent
                    : y.type === 1
                      ? s.primary
                      : s.secondary,
                ),
              ),
            m.forEach((y) => {
              ((d.fillStyle = s.accent),
                d.fillRect(
                  o.ox + y.x * o.cell,
                  o.oy + y.y * o.cell,
                  o.cell * 0.12,
                  o.cell * 0.62,
                ));
            }),
            c.forEach((y) => {
              ((d.fillStyle = s.secondary),
                d.fillRect(
                  o.ox + y.x * o.cell,
                  o.oy + y.y * o.cell,
                  o.cell * 0.11,
                  o.cell * 0.45,
                ));
            }),
            V(
              r,
              o.ox + (n - 0.62) * o.cell,
              o.oy + 13.65 * o.cell,
              o.cell * 0.19,
              s.primary,
            ),
            (d.fillStyle = s.accent),
            d.fillRect(
              o.ox + (n - 0.1) * o.cell,
              o.oy + 14.62 * o.cell,
              o.cell * 0.2,
              o.cell * 0.38,
            ));
        },
      };
    })(),
    ne = (() => {
      const e = new Set();
      for (let a = 2; a < 22; a++)
        a !== 6 && a !== 17 && (e.add(`${a},3`), e.add(`${a},12`));
      for (let a = 4; a < 12; a++)
        a !== 7 && a !== 8 && (e.add(`4,${a}`), e.add(`19,${a}`));
      let r = { x: 12, y: 8 },
        t = { x: 1, y: 0 },
        n = !0;
      const f = new Set();
      for (let a = 1; a < 15; a += 2)
        for (let x = 1; x < 23; x += 2)
          e.has(`${x},${a}`) || f.add(`${x},${a}`);
      const h = [
          { x: 1, y: 0 },
          { x: 0, y: 1 },
          { x: -1, y: 0 },
          { x: 0, y: -1 },
        ],
        i = (a) => !e.has(`${(r.x + a.x + 24) % 24},${(r.y + a.y + 16) % 16}`);
      return {
        input(a) {
          const m =
            h[
              {
                ArrowRight: 0,
                d: 0,
                ArrowDown: 1,
                s: 1,
                ArrowLeft: 2,
                a: 2,
                ArrowUp: 3,
                w: 3,
              }[a]
            ];
          m && i(m) && (t = m);
        },
        update() {
          if (!A() && random() < 0.28) {
            const x = h.filter(i);
            t = x[Math.floor(random() * x.length)] || t;
          }
          (i(t) || (t = h.find(i) || t),
            (r = { x: (r.x + t.x + 24) % 24, y: (r.y + t.y + 16) % 16 }));
          const a = `${r.x},${r.y}`;
          if ((f.delete(a) && k(S + 1), !f.size))
            for (let x = 1; x < 15; x += 2)
              for (let m = 1; m < 23; m += 2)
                e.has(`${m},${x}`) || f.add(`${m},${x}`);
          n = !n;
        },
        draw(a, x, m) {
          const c = q(a, x);
          (I(c, m),
            e.forEach((y) => {
              const [M, P] = y.split(",").map(Number);
              v(c.ox + M * c.cell, c.oy + P * c.cell, c.cell, m.primary, 0.08);
            }),
            f.forEach((y) => {
              const [M, P] = y.split(",").map(Number);
              v(c.ox + M * c.cell, c.oy + P * c.cell, c.cell, m.text, 0.38);
            }),
            (d.fillStyle = m.accent),
            d.beginPath());
          const p = c.ox + (r.x + 0.5) * c.cell,
            w = c.oy + (r.y + 0.5) * c.cell,
            l = c.cell * 0.42,
            s = n ? 0.55 : 0.14,
            o = Math.atan2(t.y, t.x);
          (d.moveTo(p, w),
            d.arc(p, w, l, o + s, o + Math.PI * 2 - s),
            d.closePath(),
            d.fill());
        },
      };
    })(),
    C = { snake: ae, pong: le, tetris: oe, spaceInvaders: re, miniPacman: ne }[
      game
    ];
  return {
    update: () => C.update(),
    draw: (width, height, palette) => C.draw(width, height, palette),
  };
}
