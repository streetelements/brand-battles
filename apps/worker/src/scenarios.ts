/**
 * Where the API gets full scenarios. Tests and local dev use the bundled content package.
 * The deployed worker stays small: it ships only a manifest of SHA-256 hashes and fetches each
 * scenario file from the public site on first use, rejecting any file whose hash does not match.
 */
import { parseScenario, type Scenario } from '@bb/schema';

export interface ManifestEntry { id: string; version: number; sha256: string; formats: string[]; fictional: boolean }
export interface Manifest { dailySlug: string | null; scenarios: Record<string, ManifestEntry> }

export interface ScenarioSource {
  get(slug: string): Promise<Scenario | undefined>;
  dailySlug(): string | null;
}

export async function sha256Hex(data: string | Uint8Array): Promise<string> {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const d = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** For tests and local dev: scenarios from memory. */
export function staticSource(lookup: (slug: string) => Scenario | undefined, dailySlug: string | null): ScenarioSource {
  return { get: async (slug) => lookup(slug), dailySlug: () => dailySlug };
}

/** For the deployed worker: hash-checked fetch from `${origin}/data/scenarios/<slug>.json`, cached per isolate. */
export function remoteSource(manifest: Manifest, origin: string, fetcher: typeof fetch = fetch): ScenarioSource {
  const cache = new Map<string, Promise<Scenario | undefined>>();
  const load = async (slug: string): Promise<Scenario | undefined> => {
    const entry = manifest.scenarios[slug];
    if (!entry) return undefined;
    const res = await fetcher(`${origin.replace(/\/$/, '')}/data/scenarios/${encodeURIComponent(slug)}.json`, { cf: { cacheTtl: 3600 } } as RequestInit);
    if (!res.ok) throw new Error(`content_fetch_${res.status}`);
    const text = await res.text();
    if ((await sha256Hex(text)) !== entry.sha256) throw new Error('content_hash_mismatch');
    const s = parseScenario(JSON.parse(text));
    if (s.version !== entry.version || s.slug !== slug) throw new Error('content_manifest_mismatch');
    return s;
  };
  return {
    get(slug) {
      let p = cache.get(slug);
      if (!p) { p = load(slug); cache.set(slug, p); p.catch(() => cache.delete(slug)); }
      return p;
    },
    dailySlug: () => manifest.dailySlug,
  };
}
