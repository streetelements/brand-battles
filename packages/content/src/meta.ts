import { CampaignDetail, CampaignMedia, CampaignRecord, Collection, type Scenario } from '@bb/schema';
import registry from '../../../content/registry/campaigns.json';
import collections from '../../../content/registry/collections.json';
import logoManifest from '../../../content/logos.json';
import catalog from '../../../content/catalog.json';
// <generated-details: scripts/gen-content-index.py>
import d_BB001 from '../../../content/campaigns/BB001.json';
import d_BB002 from '../../../content/campaigns/BB002.json';
import d_BB003 from '../../../content/campaigns/BB003.json';
import d_BB004 from '../../../content/campaigns/BB004.json';
import d_BB005 from '../../../content/campaigns/BB005.json';
import d_BB006 from '../../../content/campaigns/BB006.json';
import d_BB007 from '../../../content/campaigns/BB007.json';
import d_BB008 from '../../../content/campaigns/BB008.json';
import d_BB009 from '../../../content/campaigns/BB009.json';
import d_BB010 from '../../../content/campaigns/BB010.json';
import d_BB011 from '../../../content/campaigns/BB011.json';
import d_BB012 from '../../../content/campaigns/BB012.json';
import d_BB013 from '../../../content/campaigns/BB013.json';
import d_BB014 from '../../../content/campaigns/BB014.json';
import d_BB015 from '../../../content/campaigns/BB015.json';
import d_BB016 from '../../../content/campaigns/BB016.json';
import d_BB017 from '../../../content/campaigns/BB017.json';
import d_BB018 from '../../../content/campaigns/BB018.json';
import d_BB019 from '../../../content/campaigns/BB019.json';
import d_BB020 from '../../../content/campaigns/BB020.json';
import d_BB021 from '../../../content/campaigns/BB021.json';
import d_BB022 from '../../../content/campaigns/BB022.json';
import d_BB023 from '../../../content/campaigns/BB023.json';
import d_BB024 from '../../../content/campaigns/BB024.json';
import d_BB025 from '../../../content/campaigns/BB025.json';
import d_BB026 from '../../../content/campaigns/BB026.json';
import d_BB027 from '../../../content/campaigns/BB027.json';
import d_BB028 from '../../../content/campaigns/BB028.json';
import d_BB029 from '../../../content/campaigns/BB029.json';
import d_BB030 from '../../../content/campaigns/BB030.json';
import d_BB031 from '../../../content/campaigns/BB031.json';
import d_BB032 from '../../../content/campaigns/BB032.json';
import d_BB033 from '../../../content/campaigns/BB033.json';
import d_BB034 from '../../../content/campaigns/BB034.json';
import d_BB035 from '../../../content/campaigns/BB035.json';
import d_BB036 from '../../../content/campaigns/BB036.json';
import d_BB037 from '../../../content/campaigns/BB037.json';
import d_BB038 from '../../../content/campaigns/BB038.json';
import d_BB039 from '../../../content/campaigns/BB039.json';
import d_BB040 from '../../../content/campaigns/BB040.json';
import d_BB041 from '../../../content/campaigns/BB041.json';
import d_BB042 from '../../../content/campaigns/BB042.json';
import d_BB043 from '../../../content/campaigns/BB043.json';
import d_BB044 from '../../../content/campaigns/BB044.json';
import d_BB045 from '../../../content/campaigns/BB045.json';
import d_BB046 from '../../../content/campaigns/BB046.json';
import d_BB047 from '../../../content/campaigns/BB047.json';
import d_BB048 from '../../../content/campaigns/BB048.json';
import d_BB049 from '../../../content/campaigns/BB049.json';
import d_BB050 from '../../../content/campaigns/BB050.json';
import d_BB051 from '../../../content/campaigns/BB051.json';
import d_BB052 from '../../../content/campaigns/BB052.json';
import d_BB053 from '../../../content/campaigns/BB053.json';
import d_BB054 from '../../../content/campaigns/BB054.json';
import d_BB055 from '../../../content/campaigns/BB055.json';
import d_BB056 from '../../../content/campaigns/BB056.json';
import d_BB057 from '../../../content/campaigns/BB057.json';
import d_BB058 from '../../../content/campaigns/BB058.json';
import d_BB059 from '../../../content/campaigns/BB059.json';
import d_BB060 from '../../../content/campaigns/BB060.json';
import d_BB061 from '../../../content/campaigns/BB061.json';
import d_BB062 from '../../../content/campaigns/BB062.json';
import d_BB063 from '../../../content/campaigns/BB063.json';
import d_BB064 from '../../../content/campaigns/BB064.json';
import d_BB065 from '../../../content/campaigns/BB065.json';
import d_BB066 from '../../../content/campaigns/BB066.json';
import d_BB067 from '../../../content/campaigns/BB067.json';
import d_BB068 from '../../../content/campaigns/BB068.json';
import d_BB069 from '../../../content/campaigns/BB069.json';
import d_BB070 from '../../../content/campaigns/BB070.json';
import d_BB071 from '../../../content/campaigns/BB071.json';
import d_BB072 from '../../../content/campaigns/BB072.json';
import d_BB073 from '../../../content/campaigns/BB073.json';
import d_BB074 from '../../../content/campaigns/BB074.json';
import d_BB075 from '../../../content/campaigns/BB075.json';
import d_BB076 from '../../../content/campaigns/BB076.json';
import d_BB077 from '../../../content/campaigns/BB077.json';
import d_BB078 from '../../../content/campaigns/BB078.json';
const DETAIL_FILES: unknown[] = [d_BB001, d_BB002, d_BB003, d_BB004, d_BB005, d_BB006, d_BB007, d_BB008, d_BB009, d_BB010, d_BB011, d_BB012, d_BB013, d_BB014, d_BB015, d_BB016, d_BB017, d_BB018, d_BB019, d_BB020, d_BB021, d_BB022, d_BB023, d_BB024, d_BB025, d_BB026, d_BB027, d_BB028, d_BB029, d_BB030, d_BB031, d_BB032, d_BB033, d_BB034, d_BB035, d_BB036, d_BB037, d_BB038, d_BB039, d_BB040, d_BB041, d_BB042, d_BB043, d_BB044, d_BB045, d_BB046, d_BB047, d_BB048, d_BB049, d_BB050, d_BB051, d_BB052, d_BB053, d_BB054, d_BB055, d_BB056, d_BB057, d_BB058, d_BB059, d_BB060, d_BB061, d_BB062, d_BB063, d_BB064, d_BB065, d_BB066, d_BB067, d_BB068, d_BB069, d_BB070, d_BB071, d_BB072, d_BB073, d_BB074, d_BB075, d_BB076, d_BB077, d_BB078];
// </generated-details>
// <generated-media: scripts/gen-content-index.py>
import m_BB001 from '../../../content/media/BB001.json';
const MEDIA_FILES: unknown[] = [m_BB001];
// </generated-media>

export type { CampaignDetail };

/** The six production collections, in phase order. */
export const COLLECTIONS: Collection[] = Collection.array().parse(collections);
/** Master Campaign Library registry (BB001 to BB078). Validated at import. */
export const CAMPAIGNS: CampaignRecord[] = CampaignRecord.array().parse(registry);
/** Campaign details (scenario graph, overview, timeline) for campaigns that have playable scenarios. */
export const CAMPAIGN_DETAILS: CampaignDetail[] = DETAIL_FILES.map((d) => CampaignDetail.parse(d));

export function getCampaign(id: string): CampaignRecord | undefined {
  return CAMPAIGNS.find((c) => c.id === id);
}
export function getCampaignDetail(id: string): CampaignDetail | undefined {
  return CAMPAIGN_DETAILS.find((c) => c.id === id);
}

export interface LogoRecord { name: string; files: { original?: string; light?: string; dark?: string }; source: string | null; licence: string; note: string }
/** Logo files supplied by the product owner (apps/web/public/logos), with source and licence. */
export const LOGOS: Record<string, LogoRecord> = logoManifest as Record<string, LogoRecord>;

/**
 * What lists, cards and search need about a scenario, without its rounds, options or rival policy.
 * Generated into content/catalog.json by scripts/gen-catalog.ts; a unit test keeps it equal to
 * summarize(parseScenario(file)) for every scenario.
 */
export type ScenarioSummary = Pick<Scenario, 'id' | 'slug' | 'scenarioId' | 'campaignId' | 'version' | 'status' | 'fictional' | 'title' | 'subtitle' | 'industry' | 'era' | 'estimatedMinutes' | 'formats'> & {
  companies: Pick<Scenario['companies'][number], 'id' | 'name' | 'tagline' | 'playable' | 'color' | 'logo'>[];
  /** Rounds in the quick and campaign formats, and the number of cited sources. */
  quickRounds: number;
  campaignRounds: number;
  sourceCount: number;
  /** Difficulty levels this scenario defines (after Legend is derived). */
  difficulties: (keyof Scenario['difficultyProfiles'])[];
  skills?: string[];
};

export function summarize(s: Scenario): ScenarioSummary {
  const rounds = (f: 'quick' | 'campaign') => s.formatConfig?.[f]?.rounds.length ?? s.rounds.length;
  const out: ScenarioSummary = {
    id: s.id, slug: s.slug, version: s.version, status: s.status, fictional: s.fictional, title: s.title, subtitle: s.subtitle,
    industry: s.industry, era: s.era, estimatedMinutes: s.estimatedMinutes, formats: s.formats,
    companies: s.companies.map((c) => ({ id: c.id, name: c.name, tagline: c.tagline, playable: c.playable, color: c.color, ...(c.logo ? { logo: c.logo } : {}) })),
    quickRounds: rounds('quick'), campaignRounds: rounds('campaign'), sourceCount: s.sources.length,
    difficulties: (['explorer', 'competitor', 'executive', 'legend'] as const).filter((d) => !!s.difficultyProfiles[d]),
  };
  if (s.skills !== undefined) out.skills = s.skills;
  if (s.scenarioId !== undefined) out.scenarioId = s.scenarioId;
  if (s.campaignId !== undefined) out.campaignId = s.campaignId;
  return out;
}

/** Every scenario's summary, in bundle order. Small enough to ship with the app; full scenarios load on demand. */
export const CATALOG: ScenarioSummary[] = catalog as ScenarioSummary[];
export function publishedCatalog(): ScenarioSummary[] {
  return CATALOG.filter((s) => s.status === 'published');
}
export function catalogEntry(slugOrId: string): ScenarioSummary | undefined {
  return CATALOG.find((s) => (s.slug === slugOrId || s.id === slugOrId) && s.status === 'published');
}

/** Verified videos and books per campaign (content/media/BBxxx.json). Campaigns without a file have none yet. */
export const MEDIA: CampaignMedia[] = MEDIA_FILES.map((m) => CampaignMedia.parse(m));
export function getMedia(campaignId: string): CampaignMedia | undefined {
  return MEDIA.find((m) => m.campaignId === campaignId);
}
