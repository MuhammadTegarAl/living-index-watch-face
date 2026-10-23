export const games = [
  "snake",
  "pong",
  "tetris",
  "spaceInvaders",
  "miniPacman",
] as const;
export type Game = (typeof games)[number];
export const gameNames: Record<Game, string> = {
  snake: "Endless Snake",
  pong: "Tiny Pong",
  tetris: "Pixel Tetris",
  spaceInvaders: "Space Invaders",
  miniPacman: "Mini Pac-Man",
};
export type Session = { game: Game; seed: number; id: number };
export function chooseGame(previous: Game | null, random = Math.random): Game {
  const candidates = games.filter((game) => game !== previous);
  return candidates[
    Math.min(candidates.length - 1, Math.floor(random() * candidates.length))
  ];
}
export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
export function newSession(previous: Game | null, id = 1): Session {
  return {
    game: chooseGame(previous),
    seed: Math.floor(Math.random() * 0xffffffff),
    id,
  };
}
export function initialSession(active = true): Session {
  let previous: Game | null = null;
  try {
    const stored = sessionStorage.getItem("living-index.last-game");
    if (games.includes(stored as Game)) previous = stored as Game;
  } catch {}
  if (!active && previous) return { game: previous, seed: 0, id: 0 };
  return newSession(previous);
}
