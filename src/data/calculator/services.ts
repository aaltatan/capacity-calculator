import type { RoundMethod } from "./models";

export function round(value: number, method: RoundMethod, nearest: number = 1): number {
  return Math[method](value / nearest) * nearest;
}
