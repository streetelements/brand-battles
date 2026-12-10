import { LOGOS } from '../lib/content';

/** Owner-supplied logo on a light chip. Current marks; they may differ from the logo used in a scenario's era. */
export function LogoChip({ logoKey, name, height = 34 }: { logoKey?: string; name: string; height?: number }) {
  const rec = logoKey ? LOGOS[logoKey] : undefined;
  const file = rec?.files.original ?? rec?.files.dark;
  if (!file) return <span className="logo-chip logo-chip-text" style={{ height: height + 16 }}>{name}</span>;
  return (
    <span className="logo-chip" style={{ height: height + 16 }} title={`${name}: current logo. Trademark of its owner; no affiliation implied.`}>
      <img src={`${import.meta.env.BASE_URL}logos/${file}`} alt={`${name} logo`} style={{ height, width: 'auto', maxWidth: height * 3.2 }} loading="lazy" />
    </span>
  );
}

/**
 * Advertising slot at a natural transition (before play, between scenarios, at campaign completion).
 * Never placed inside a decision. Renders nothing until an ad network is configured and approved, so
 * no placeholder or fake ads ever appear. Classroom and premium experiences pass adFree.
 */
export const ADS = { enabled: false as boolean };
export type AdPlacement = 'pre-game' | 'between-scenarios' | 'campaign-complete';
export function AdSlot({ placement, adFree = false }: { placement: AdPlacement; adFree?: boolean }) {
  if (!ADS.enabled || adFree) return null;
  return <aside className="ad-slot" aria-label="Advertisement" data-placement={placement} />;
}
