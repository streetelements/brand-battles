/**
 * Stable serialization and a non-cryptographic 64-bit state fingerprint.
 * Used for determinism checks (browser vs server). Ranked trust comes from server replay,
 * never from a client-supplied hash.
 */
export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    if (typeof value === 'number' && !Number.isFinite(value)) throw new RangeError('non-finite number in state');
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).filter((k) => obj[k] !== undefined).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k])}`).join(',')}}`;
}

function fnv1a32(str: string, seed: number): number {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function fingerprint(value: unknown): string {
  const s = stableStringify(value);
  const a = fnv1a32(s, 2166136261).toString(16).padStart(8, '0');
  const b = fnv1a32(s, 0x811c9dc5 ^ 0x5bd1e995).toString(16).padStart(8, '0');
  return a + b;
}
