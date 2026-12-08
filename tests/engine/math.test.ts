import { describe, expect, it } from 'vitest';
import { largestRemainder, mulDivFloor, makeRng, shuffle } from '@bb/engine';

describe('integer math', () => {
  it('largest remainder always sums to total and is deterministic', () => {
    const rng = makeRng('lr', 'seedgen', 1);
    for (let i = 0; i < 2000; i++) {
      const n = 1 + rng.nextInt(6);
      const w = Array.from({ length: n }, () => rng.nextInt(1000) / 7);
      const total = rng.nextInt(200000);
      const a = largestRemainder(total, w);
      const sum = a.reduce((x, y) => x + y, 0);
      if (w.some((x) => x > 0)) expect(sum).toBe(total); else expect(sum).toBe(0);
      expect(a).toEqual(largestRemainder(total, w));
      a.forEach((v, idx) => { if (w[idx] === 0) expect(v).toBe(0); });
    }
  });
  it('mulDivFloor floors correctly for negatives and rejects unsafe input', () => {
    expect(mulDivFloor(7, 3, 2)).toBe(10);
    expect(mulDivFloor(-7, 3, 2)).toBe(-11);
    expect(mulDivFloor(1_000_000_000_000, 30000, 10000)).toBe(3_000_000_000_000);
    expect(() => mulDivFloor(0.5, 1, 1)).toThrow();
    expect(() => mulDivFloor(1, 1, 0)).toThrow();
  });
  it('prng namespaces are independent and reproducible', () => {
    const a = makeRng('seed', 'rival', 1).nextU32();
    const b = makeRng('seed', 'rival', 1).nextU32();
    const c = makeRng('seed', 'event', 1).nextU32();
    expect(a).toBe(b);
    expect(a).not.toBe(c);
    expect(shuffle(makeRng('s', 'options', 2), [1, 2, 3, 4, 5])).toEqual(shuffle(makeRng('s', 'options', 2), [1, 2, 3, 4, 5]));
  });
});
