/**
 * Deterministic integer helpers. Only +, -, *, / on IEEE doubles and BigInt are used,
 * which are exactly specified and identical across JavaScript engines.
 * No Math.pow / Math.exp / Math.log / trig in the simulation path.
 */

export const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
export const clampIndex = (v: number) => clamp(Math.trunc(v), 0, 10000);

/** floor(a * b / d) computed exactly with BigInt. Throws if result is not a safe integer. */
export function mulDivFloor(a: number, b: number, d: number): number {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || !Number.isSafeInteger(d) || d === 0) {
    throw new RangeError(`mulDivFloor requires safe integers (got ${a}, ${b}, ${d})`);
  }
  const n = BigInt(a) * BigInt(b);
  const D = BigInt(d);
  let q = n / D; // truncates toward zero
  if ((n % D !== 0n) && ((n < 0n) !== (D < 0n))) q -= 1n; // floor for negatives
  const r = Number(q);
  if (!Number.isSafeInteger(r)) throw new RangeError('mulDivFloor overflow');
  return r;
}

/** Exact product of two safe integers, asserted safe. */
export function mulExact(a: number, b: number): number {
  const r = BigInt(a) * BigInt(b);
  const n = Number(r);
  if (!Number.isSafeInteger(n)) throw new RangeError('mulExact overflow');
  return n;
}

/**
 * Largest-remainder apportionment of an integer total by non-negative weights.
 * Deterministic: ties broken by lower index. Always sums exactly to `total` when any weight > 0.
 */
export function largestRemainder(total: number, weights: number[]): number[] {
  const n = weights.length;
  const out = new Array<number>(n).fill(0);
  if (total <= 0 || n === 0) return out;
  let W = 0;
  for (const w of weights) {
    if (!(w >= 0) || !Number.isFinite(w)) throw new RangeError('largestRemainder: invalid weight');
    W += w;
  }
  if (W <= 0) return out;
  const fracs: { i: number; f: number }[] = [];
  let assigned = 0;
  for (let i = 0; i < n; i++) {
    const exact = (total * (weights[i] as number)) / W;
    const fl = Math.floor(exact);
    out[i] = fl;
    assigned += fl;
    fracs.push({ i, f: exact - fl });
  }
  fracs.sort((a, b) => (b.f !== a.f ? b.f - a.f : a.i - b.i));
  let k = 0;
  while (assigned < total && fracs.length) {
    const idx = (fracs[k % fracs.length] as { i: number }).i;
    if ((weights[idx] as number) > 0) {
      out[idx] = (out[idx] as number) + 1;
      assigned++;
    }
    k++;
  }
  return out;
}
