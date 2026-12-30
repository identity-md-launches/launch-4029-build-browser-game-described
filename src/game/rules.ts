// The numbers of a run: what each difficulty changes, and what things cost.
import type { RunOptions } from '../platform/kit/types';

export type Level = 'first' | 'patrol' | 'dark';

export interface Rules {
  /** Scales every blow he takes. */
  hurt: number;
  /** Scales how fast the men on the roofs see, swing and aim. */
  pace: number;
  /** Scales points. */
  score: number;
  /** Men on each generator roof. */
  guards: number;
  /** Men on roofs that hold nothing. */
  strays: number;
  /** Drones in the air with 0, 1, 2 and 3 districts lit. */
  drones: [number, number, number, number];
  /** Balloons adrift at once, on top of one for each lit district. */
  adrift: number;
  /** The searchlight comes on once this many districts are lit. */
  lampFrom: number;
  /** Hits a jammer takes: see JAMMER_THROW and the rest below. */
  jammer: number;
  /** Seconds the grid holds in the last fight. */
  grid: number;
}

const LEVELS: Record<Level, Rules> = {
  first: { hurt: 0.7, pace: 0.85, score: 0.8, guards: 1, strays: 3, drones: [0, 1, 1, 2], adrift: 0, lampFrom: 2, jammer: 4, grid: 170 },
  patrol: { hurt: 1, pace: 1, score: 1, guards: 2, strays: 4, drones: [0, 2, 2, 3], adrift: 1, lampFrom: 2, jammer: 5, grid: 140 },
  dark: { hurt: 1.05, pace: 1.12, score: 1.5, guards: 3, strays: 5, drones: [1, 2, 3, 3], adrift: 2, lampFrom: 1, jammer: 6, grid: 120 },
};

export function rulesFor(options: RunOptions): Rules {
  const level: Level = options.difficulty === 'dark' ? 'dark' : options.difficulty === 'patrol' ? 'patrol' : 'first';
  return LEVELS[level];
}

/** Power cells the first, the second and the last generator take. */
export const CELLS_NEEDED = [2, 2, 3];
export const COUNTED = ['no', 'one', 'two', 'three'];
/** What a throw, a shock and a strike in the air each take off a jammer. The strike means leaving the roof. */
export const JAMMER_THROW = 1;
export const JAMMER_SHOCK = 2;
export const JAMMER_STRIKE = 3;
/** Health a cell gives back. */
export const CELL_HEALS = 0.1;
/** Seconds of work to restart a generator by hand, and how much faster it goes on his own charge. */
export const RESTART_SECONDS = 10;
export const RESTART_BOOST = 2.1;
/** Charge the boost burns in a second. */
export const RESTART_BURN = 0.17;
/** Charge one shock takes, and how far it reaches. */
export const SHOCK_COST = 0.5;
export const SHOCK_REACH = 15;
/** How much sooner a torch finds him for each cell he carries. */
export const GLARE = 0.3;
