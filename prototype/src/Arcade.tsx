import { useEffect, useRef } from "react";
import { createArcade, type ArcadePalette } from "./arcade-engine";
import { seededRandom, type Session } from "./arcade-session";
export default function Arcade({
  session,
  theme,
  running,
  accent,
}: {
  session: Session;
  theme: "light" | "dark";
  running: boolean;
  accent: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const palette: ArcadePalette =
      theme === "light"
        ? {
            line: "#c9c4af",
            primary: "#6b7137",
            secondary: "#59672f",
            accent,
            surface: "#fcfaf5",
            text: "#26251d",
          }
        : {
            line: "#382d21",
            primary: "#d49a3a",
            secondary: "#8aac55",
            accent,
            surface: "#19150f",
            text: "#f0e7d9",
          };
    const engine = createArcade(
      context,
      session.game,
      seededRandom(session.seed),
    );
    // Seed a recognisable scene instead of beginning with an empty Tetris well.
    const warmup =
      session.game === "tetris"
        ? 1600
        : session.game === "spaceInvaders"
          ? 90
          : session.game === "snake"
            ? 12
            : 0;
    for (let i = 0; i < warmup; i++) engine.update();
    let frame = 0;
    let accumulator = 0;
    const stepMs = {
      snake: 190,
      pong: 22,
      tetris: 22,
      spaceInvaders: 24,
      miniPacman: 180,
    }[session.game];
    const draw = () => {
      context.setTransform(2, 0, 0, 2, 0, 0);
      context.clearRect(0, 0, 466, 466);
      engine.draw(466, 466, palette);
      canvas.dataset.frame = String(frame);
    };
    draw();
    canvas.dataset.running = String(running);
    if (!running) return;
    // Bounded 20 fps drawing, slower than the desktop original; no background/AOD work.
    const timer = setInterval(() => {
      accumulator += 50;
      while (accumulator >= stepMs) {
        engine.update();
        accumulator -= stepMs;
      }
      frame++;
      draw();
    }, 50);
    return () => {
      clearInterval(timer);
      canvas.dataset.running = "false";
    };
  }, [session, theme, running, accent]);
  return (
    <canvas
      ref={ref}
      className="arcade-canvas"
      width={932}
      height={932}
      data-game={session.game}
      data-session={session.id}
      aria-hidden="true"
    />
  );
}
