import type { RoundMethod } from "./models";

export function round(value: number, nearest: number, method: RoundMethod): number {
  return Math[method](value / nearest) * nearest;
}
