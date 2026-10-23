import type { Game } from "./arcade-session";
export type ArcadePalette = {
  line: string;
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  text: string;
};
export function createArcade(
  context: CanvasRenderingContext2D,
  game: Game,
  random?: () => number,
): {
  update: () => void;
  draw: (width: number, height: number, palette: ArcadePalette) => void;
};
