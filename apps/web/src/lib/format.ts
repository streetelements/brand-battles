export function money(cents: number, opts: { compact?: boolean; sign?: boolean } = {}): string {
  const dollars = cents / 100;
  const abs = Math.abs(dollars);
  let body: string;
  if (opts.compact && abs >= 1000) body = `$${(abs / 1000).toFixed(abs >= 100000 ? 0 : 1)}k`;
  else body = `$${abs.toLocaleString('en-US', { minimumFractionDigits: abs < 100 && abs % 1 !== 0 ? 2 : 0, maximumFractionDigits: abs < 100 ? 2 : 0 })}`;
  const neg = cents < 0;
  if (neg) return `−${body}`;
  return opts.sign && cents > 0 ? `+${body}` : body;
}
export const price = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export const share = (bp: number | null) => (bp === null ? 'N/A' : `${(bp / 100).toFixed(1)}%`);
export const index = (v: number) => `${Math.round(v / 100)}`;
export const units = (n: number) => n.toLocaleString('en-US');
export function delta(n: number, fmt: (x: number) => string) {
  if (n === 0) return { text: 'no change', dir: 'flat' as const, glyph: '■' };
  return { text: fmt(Math.abs(n)), dir: n > 0 ? ('up' as const) : ('down' as const), glyph: n > 0 ? '▲' : '▼' };
}
