/**
 * Personal mode: put your own business (and a rival you name) into one of the fictional
 * industry templates. Everything stays in this browser: specs live in local storage, the
 * scenario is rebuilt from the template on load, and personal runs never post to leaderboards.
 * The economics are the template's simplified simulation, not a forecast for a real business.
 */
import type { Scenario } from '@bb/schema';
import { parseScenario } from '@bb/schema';
import { getScenario, registerScenario, setLocalResolver } from './content';

export const PERSONAL_TEMPLATES = [
  { slug: 'fizz-frontier', label: 'Food and drink brand', example: 'a beverage, snack or packaged food' },
  { slug: 'spin-cycle', label: 'Local service business', example: 'a shop, studio, salon, gym or other neighborhood service' },
  { slug: 'heat-check', label: 'Specialty product', example: 'a small-batch or niche product sold online and in stores' },
] as const;

export interface PersonalSpec {
  id: string;
  template: (typeof PERSONAL_TEMPLATES)[number]['slug'];
  brand: string;
  rival: string;
  createdAt: string;
}

const KEY = 'bb-personal';
const PREFIX = 'personal-';

export const isPersonalId = (id: string) => id.startsWith(PREFIX);

/** Letters, numbers, spaces and simple punctuation; trimmed to 32 characters. */
export function cleanName(raw: string): string {
  return raw.replace(/[^\p{L}\p{N} &'.,!-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 32);
}

export function listPersonal(): PersonalSpec[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as PersonalSpec[]; } catch { return []; }
}
function write(list: PersonalSpec[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage full or blocked */ }
}
export function savePersonal(spec: PersonalSpec) { write([spec, ...listPersonal().filter((s) => s.id !== spec.id)].slice(0, 20)); }
export function deletePersonal(id: string) { write(listPersonal().filter((s) => s.id !== id)); }

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Deep string replace across every text field of the template. */
function renameAll<T>(value: T, pairs: [RegExp, string][]): T {
  if (typeof value === 'string') return pairs.reduce((s, [re, to]) => s.replace(re, to), value as string) as T;
  if (Array.isArray(value)) return value.map((v) => renameAll(v, pairs)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = k === 'id' || k.endsWith('Id') || k === 'slug' ? v : renameAll(v, pairs);
    return out as T;
  }
  return value;
}

/** Builds a playable scenario from a spec. The player's company is the template's first playable company. */
export function buildPersonal(spec: PersonalSpec, base: Scenario): Scenario {
  const playable = base.companies.filter((c) => c.playable);
  const [mine, theirs] = [playable[0]!, playable[1]!];
  const pairs: [RegExp, string][] = [];
  for (const [c, name] of [[mine, spec.brand], [theirs, spec.rival]] as const) {
    pairs.push([new RegExp(escape(c.name), 'g'), name]);
    const short = c.name.split(' ')[0]!;
    if (short.length > 3 && short !== c.name) pairs.push([new RegExp(`\\b${escape(short)}\\b`, 'g'), name]);
  }
  const renamed = renameAll(base, pairs);
  const s = {
    ...renamed,
    id: `${PREFIX}${spec.id}`,
    slug: `${PREFIX}${spec.id}`,
    mode: 'personal' as const,
    fictional: true,
    title: `${spec.brand} vs. ${spec.rival}`,
    subtitle: `Your business in a ${base.industry.toLowerCase()} market. A simplified simulation built from a template, not a forecast.`,
    formats: base.formats.filter((f) => f !== 'daily'),
  };
  delete (s as { scenarioId?: string }).scenarioId;
  delete (s as { campaignId?: string }).campaignId;
  return parseScenario(s);
}

/** Registers every saved personal scenario whose template is loaded. Returns how many were registered. */
export function registerPersonal(): number {
  let n = 0;
  for (const spec of listPersonal()) {
    const base = getScenario(spec.template);
    if (!base) continue;
    try { registerScenario(buildPersonal(spec, base)); n++; } catch { /* template changed shape; skip */ }
  }
  return n;
}

setLocalResolver((id) => {
  if (!isPersonalId(id)) return null;
  const spec = listPersonal().find((s) => `${PREFIX}${s.id}` === id);
  return spec ? { template: spec.template, build: (base) => buildPersonal(spec, base) } : null;
});
