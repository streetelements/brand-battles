/**
 * Web content access. Lists, search and cards use the small catalog that ships with the app;
 * full scenarios (rounds, options, rival policy) load on demand, one chunk per campaign, and
 * are validated with parseScenario when they arrive. Once loaded, getScenario is synchronous,
 * so the engine and replay code stay unchanged. Pages that need a full scenario render inside
 * <ContentGate>, which loads what they need first.
 */
import { useEffect, useState } from 'react';
import { CATALOG, catalogEntry, getCampaignDetail, type ScenarioSummary } from '@bb/content/meta';
import { parseScenario, type Scenario } from '@bb/schema';
import { listSessions } from './storage';

export { CAMPAIGNS, COLLECTIONS, LOGOS, CATALOG, getCampaign, getCampaignDetail, getMedia, SHELF, publishedCatalog, catalogEntry, type ScenarioSummary } from '@bb/content/meta';

const FILES = import.meta.glob<{ default: unknown }>('../../../../content/scenarios/*.json');
const fileFor = (slug: string) => FILES[`../../../../content/scenarios/${slug}.json`];

const loaded = new Map<string, Scenario>();
const pending = new Map<string, Promise<Scenario | undefined>>();

/** A loaded, published scenario by slug or id; undefined until it has been loaded. */
export function getScenario(slugOrId: string): Scenario | undefined {
  return loaded.get(slugOrId);
}
export function isLoaded(slugOrId: string): boolean {
  return loaded.has(slugOrId) || (!catalogEntry(slugOrId) && !localResolver?.(slugOrId));
}

/** Adds a scenario built in this browser (personal mode). Never shipped, never ranked. */
export function registerScenario(s: Scenario): void {
  loaded.set(s.slug, s);
  loaded.set(s.id, s);
}

/** Resolves locally built scenarios (personal mode) to the template they are built from. */
type LocalResolver = (id: string) => { template: string; build: (base: Scenario) => Scenario } | null;
let localResolver: LocalResolver | null = null;
export function setLocalResolver(r: LocalResolver): void { localResolver = r; }

function loadOne(slugOrId: string): Promise<Scenario | undefined> {
  const local = !catalogEntry(slugOrId) ? localResolver?.(slugOrId) : null;
  if (local) {
    if (loaded.has(slugOrId)) return Promise.resolve(loaded.get(slugOrId));
    return loadOne(local.template).then((base) => {
      if (!base) return undefined;
      const s = local.build(base);
      registerScenario(s);
      return s;
    });
  }
  const summary = catalogEntry(slugOrId);
  if (!summary) return Promise.resolve(undefined);
  const hit = loaded.get(summary.slug);
  if (hit) return Promise.resolve(hit);
  let p = pending.get(summary.slug);
  if (!p) {
    const file = fileFor(summary.slug);
    p = (file ? file() : Promise.resolve(undefined)).then((m) => {
      if (!m) return undefined;
      const s = parseScenario(m.default);
      loaded.set(s.slug, s);
      loaded.set(s.id, s);
      return s;
    }).finally(() => pending.delete(summary.slug));
    pending.set(summary.slug, p);
  }
  return p;
}

/** Slugs to load for a scenario: the scenario itself, or its whole campaign when it belongs to one. */
export function slugsFor(slugOrId: string): string[] {
  const s = catalogEntry(slugOrId);
  if (!s) return [];
  const detail = s.campaignId ? getCampaignDetail(s.campaignId) : undefined;
  return detail ? detail.scenarios.map((x) => x.slug) : [s.slug];
}
export function campaignSlugs(campaignId: string): string[] {
  return getCampaignDetail(campaignId)?.scenarios.map((x) => x.slug) ?? [];
}

export async function ensureScenarios(slugsOrIds: string[]): Promise<void> {
  await Promise.all(slugsOrIds.map(loadOne));
}

/** Catalog entries of a campaign's scenarios in play order. */
export function campaignSummaries(id: string): { entry: NonNullable<ReturnType<typeof getCampaignDetail>>['scenarios'][number]; scenario: ScenarioSummary }[] {
  const d = getCampaignDetail(id);
  if (!d) return [];
  return [...d.scenarios].sort((a, b) => a.order - b.order)
    .map((entry) => ({ entry, scenario: catalogEntry(entry.slug)! }))
    .filter((x) => x.scenario);
}
/** Loaded scenarios of a campaign in play order (call inside a ContentGate for that campaign). */
export function campaignScenarios(id: string): { entry: NonNullable<ReturnType<typeof getCampaignDetail>>['scenarios'][number]; scenario: Scenario }[] {
  return campaignSummaries(id).map(({ entry }) => ({ entry, scenario: getScenario(entry.slug)! })).filter((x) => x.scenario);
}

export type GateState = 'ready' | 'loading' | 'error';
/** Loads the given scenarios; ready immediately when they are already in memory. */
export function useScenarios(slugsOrIds: string[]): GateState {
  const key = slugsOrIds.join('|');
  const ready = () => slugsOrIds.every(isLoaded);
  const [state, setState] = useState<GateState>(ready() ? 'ready' : 'loading');
  useEffect(() => {
    if (ready()) { setState('ready'); return; }
    let live = true;
    setState('loading');
    ensureScenarios(slugsOrIds).then(() => { if (live) setState('ready'); }, () => { if (live) setState('error'); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return ready() ? 'ready' : state;
}

/** Every scenario in the catalog, for code that must see all of them (tests, tools). Not used by pages. */
export const ALL_SLUGS: string[] = CATALOG.map((s) => s.slug);

/**
 * Scenarios behind the player's saved sessions (the whole campaign for a campaign-run stage, since
 * the next stage is picked from it), so replay,
 * progress and session pages can rebuild state synchronously. Rechecks when storage changes.
 */
export function usePlayedContent(): GateState {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    window.addEventListener('bb-store', bump);
    window.addEventListener('storage', bump);
    return () => { window.removeEventListener('bb-store', bump); window.removeEventListener('storage', bump); };
  }, []);
  const slugs = [...new Set(listSessions().flatMap((s) => (s.campaign ? slugsFor(s.scenarioId) : [s.scenarioId])))].sort();
  void tick;
  return useScenarios(slugs);
}
