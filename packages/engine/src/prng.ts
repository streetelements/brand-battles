/**
 * Seeded PRNG with independent namespaces. Each (seed, namespace, round) triple derives
 * its own stream, so drawing in one namespace can never shift another. UI ordering
 * (namespace "options") therefore cannot affect rival or event outcomes.
 */

function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

export interface Rng {
  /** Uniform uint32. */
  nextU32(): number;
  /** Integer in [0, n). Uses rejection sampling for an unbiased result. */
  nextInt(n: number): number;
}

/** `rival:<companyId>` is the stream for each extra rival in a battle with three or more playable companies. */
export type RngNamespace = 'options' | 'rival' | 'event' | 'risk' | 'seedgen' | `rival:${string}`;

export function makeRng(seed: string, ns: RngNamespace, round: number): Rng {
  const h = xmur3(`${seed}|${ns}|${round}`);
  let a = h(), b = h(), c = h(), d = h();
  const nextU32 = () => {
    // sfc32
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return t >>> 0;
  };
  for (let i = 0; i < 12; i++) nextU32();
  return {
    nextU32,
    nextInt(n: number) {
      if (!Number.isInteger(n) || n <= 0 || n > 0x100000000) throw new RangeError('nextInt range');
      const limit = 0x100000000 - (0x100000000 % n);
      let x = nextU32();
      while (x >= limit) x = nextU32();
      return x % n;
    },
  };
}

/** Weighted pick by integer weights. Returns -1 if all weights are zero. */
export function weightedPick(rng: Rng, weights: number[]): number {
  let total = 0;
  for (const w of weights) total += Math.max(0, Math.trunc(w));
  if (total <= 0) return -1;
  let r = rng.nextInt(total);
  for (let i = 0; i < weights.length; i++) {
    const w = Math.max(0, Math.trunc(weights[i] as number));
    if (r < w) return i;
    r -= w;
  }
  return weights.length - 1;
}

export function shuffle<T>(rng: Rng, items: readonly T[]): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rng.nextInt(i + 1);
    const tmp = a[i] as T;
    a[i] = a[j] as T;
    a[j] = tmp;
  }
  return a;
}
