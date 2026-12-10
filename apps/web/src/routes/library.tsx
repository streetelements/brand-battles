import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CAMPAIGNS, CATALOG, COLLECTIONS, LOGOS, campaignSlugs, campaignSummaries, catalogEntry, getCampaign, getCampaignDetail, getScenario, publishedCatalog, type ScenarioSummary } from '../lib/content';
import { ContentGate } from '../components/ContentGate';
import type { CampaignRecord, Difficulty } from '@bb/schema';
import { ArenaBackdrop, HeroTitle, Icon } from '../components/Art';
import { AdSlot, LogoChip } from '../components/Campaign';
import { useSessions } from './public';
import { loadGame, startCampaignRun } from '../lib/game';
import { listRuns, type CampaignRun } from '../lib/storage';
import { campaignAchievements, campaignProgress, collectionProgress, runScore, scenarioProgress, verifiedFinished } from '../lib/campaigns';
import { money, share } from '../lib/format';

function useRuns(): CampaignRun[] {
  const [list, setList] = useState(listRuns);
  useEffect(() => {
    const f = () => setList(listRuns());
    window.addEventListener('bb-store', f);
    window.addEventListener('storage', f);
    return () => { window.removeEventListener('bb-store', f); window.removeEventListener('storage', f); };
  }, []);
  return list;
}

type Readiness = 'campaign' | 'quick' | 'planned';
function readiness(c: CampaignRecord): Readiness {
  if (getCampaignDetail(c.id)) return 'campaign';
  if (c.scenarioSlug && catalogEntry(c.scenarioSlug)) return 'quick';
  return 'planned';
}
const READY_LABEL: Record<Readiness, string> = { campaign: 'Full campaign', quick: 'Quick battle', planned: 'In production' };

/* ------------------------------------------------------------ campaign library */

export function CampaignLibrary() {
  const runs = useRuns();
  const [only, setOnly] = useState<'all' | 'playable'>('all');
  const playable = CAMPAIGNS.filter((c) => readiness(c) !== 'planned').length;
  return (
    <>
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner">
          <HeroTitle line1="The campaign" line2="library" sub={`${CAMPAIGNS.length} historic rivalries in ${COLLECTIONS.length} collections. ${playable} are playable today; the rest are in production and say so.`} />
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '36px' }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="seg" role="group" aria-label="Show campaigns">
            <button aria-pressed={only === 'all'} onClick={() => setOnly('all')}>All {CAMPAIGNS.length}</button>
            <button aria-pressed={only === 'playable'} onClick={() => setOnly('playable')}>Playable now</button>
          </div>
          <Link className="btn btn-secondary" to="/scenarios"><Icon name="search" />Browse every scenario</Link>
        </div>
        {COLLECTIONS.map((col) => {
          const list = CAMPAIGNS.filter((c) => c.collection === col.id && (only === 'all' || readiness(c) !== 'planned'));
          if (!list.length) return null;
          const p = collectionProgress(col.id, runs);
          return (
            <section key={col.id} className="collection" aria-labelledby={`col-${col.id}`}>
              <div className="collection-head">
                <div>
                  <p className="small muted" style={{ margin: 0 }}>Phase {col.phase} of 6, {col.firstId} to {col.lastId}</p>
                  <h2 id={`col-${col.id}`} className="display h2" style={{ margin: 0 }}>{col.title}</h2>
                </div>
                <p className="small" style={{ margin: 0, color: 'var(--platinum)' }}>{col.subtitle}. {p.playable} of {p.campaigns} playable{p.completed ? `, ${p.completed} completed by you` : ''}.</p>
              </div>
              <div className="campaign-grid">
                {list.map((c) => <CampaignCard key={c.id} c={c} runs={runs} />)}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function CampaignCard({ c, runs }: { c: CampaignRecord; runs: CampaignRun[] }) {
  const r = readiness(c);
  const done = runs.filter((x) => x.campaignId === c.id && x.status === 'complete').length;
  return (
    <Link className="panel campaign-card" to={`/campaigns/${c.id}`} data-ready={r !== 'planned'}>
      <div className="logo-row">{c.logos.slice(0, 3).map((k, i) => <LogoChip key={k} logoKey={k} name={c.playableCompanies[i] ?? k} height={26} />)}</div>
      <span className="cid">{c.id}, from {c.startYear}</span>
      <h3>{c.title}</h3>
      <p>{c.strategicChallenge}</p>
      <div className="row" style={{ gap: 8 }}>
        <span className={r === 'planned' ? 'badge badge-quiet' : 'badge badge-live'}>{READY_LABEL[r]}</span>
        {r === 'campaign' && <span className="badge badge-quiet">{campaignSummaries(c.id).length} scenarios</span>}
        {done > 0 && <span className="badge">Completed {done}x</span>}
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------ campaign detail */

export function CampaignPage() {
  const { id = '' } = useParams();
  return <ContentGate slugs={campaignSlugs(id.toUpperCase())}>{() => <CampaignPageInner id={id} />}</ContentGate>;
}

function CampaignPageInner({ id }: { id: string }) {
  const nav = useNavigate();
  const c = getCampaign(id.toUpperCase());
  const sessions = useSessions();
  const runs = useRuns();
  const verified = useMemo(() => verifiedFinished(sessions), [sessions]);
  const detail = c ? getCampaignDetail(c.id) : undefined;
  const scen = c ? campaignSummaries(c.id) : [];
  const [side, setSide] = useState(detail?.companies[0]?.id ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty>('competitor');
  const [err, setErr] = useState<string | null>(null);
  if (!c) return <div className="wrap page"><h1 className="display h1">Campaign not found</h1><p>There is no campaign with that ID. <Link to="/campaigns">Back to the library</Link>.</p></div>;
  const r = readiness(c);
  const prog = campaignProgress(c.id, verified, runs);
  const myRuns = runs.filter((x) => x.campaignId === c.id);
  const minutes = scen.reduce((a, x) => a + x.scenario.estimatedMinutes, 0);
  const sample = scen[0] ? getScenario(scen[0].scenario.slug) : undefined;
  // Executive bridge loans in later scenarios are set per company (difficulty tuning), so say so only when this company has them.
  const bridged = scen.slice(1).some((x) => !!getScenario(x.scenario.slug)?.difficultyProfiles.executive?.sideCampaignLoanCents?.[side]);
  const start = () => {
    const out = startCampaignRun(c.id, side, difficulty);
    if (!out) { setErr('Could not start the campaign. Your browser storage may be full or blocked.'); return; }
    nav(`/session/${out.session.id}/brief`);
  };
  return (
    <>
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner stack" style={{ ['--s' as string]: '14px', textAlign: 'center' }}>
          <div className="logo-row" style={{ justifyContent: 'center' }}>{c.logos.map((k, i) => <LogoChip key={k} logoKey={k} name={c.playableCompanies[i] ?? k} height={44} />)}</div>
          <HeroTitle kicker={`${c.id}, ${COLLECTIONS.find((x) => x.id === c.collection)?.title}`} line1={c.title.split(' vs. ')[0] ?? c.title} line2={c.title.includes(' vs. ') ? `vs. ${c.title.split(' vs. ').slice(1).join(' vs. ')}` : undefined} sub={detail?.overview ?? `${c.strategicChallenge}, starting ${c.startYear}.`} />
          <div className="facts" style={{ justifyContent: 'center' }}>
            <span>{c.industry}</span><span>From {c.startYear}</span>
            {r === 'campaign' && <><span>{scen.length} scenarios</span><span>About {minutes} min for the full campaign</span></>}
            <span>{READY_LABEL[r]}</span>
          </div>
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
        {r === 'planned' && (
          <section className="notice">
            <p style={{ margin: 0 }}><strong>In production.</strong> This campaign is on the roadmap but is not playable yet. Its research has not been verified, so nothing here makes historical claims. The start year {c.startYear} is a proposed simulation date.</p>
          </section>
        )}
        {r === 'quick' && (
          <section className="panel stack">
            <h2 className="title">Play the quick battle</h2>
            <p style={{ margin: 0 }}>This rivalry has a researched five-round quick battle today. Its full campaign of individual scenarios is in production.</p>
            <div className="row"><Link className="btn btn-primary" to={`/battles/${c.scenarioSlug}/setup`}><Icon name="play" />Play the quick battle</Link></div>
          </section>
        )}
        {detail && sample && (
          <>
            <section className="panel stack" aria-labelledby="full-h">
              <div className="panel-head"><Icon name="trophy" /><h2 id="full-h" className="title">Full campaign</h2><span className="aside">{scen.length} scenarios, about {minutes} min</span></div>
              <p style={{ margin: 0 }}>Play the decade as one company. Your cash, debt, prices, costs, brand strength and past decisions carry into every next scenario. History is not reset: if you change it, you live with it.</p>
              <div className="label" id="cs-l" style={{ fontWeight: 800, fontSize: 14 }}>Your company</div>
              <div className="row" role="group" aria-labelledby="cs-l">
                {detail.companies.map((co) => (
                  <button key={co.id} className="side-btn" aria-pressed={side === co.id} onClick={() => setSide(co.id)}>
                    <LogoChip logoKey={co.logo} name={co.name} height={24} /><span className="side-name">{co.name}</span>
                  </button>
                ))}
              </div>
              <div className="label" id="cd-l" style={{ fontWeight: 800, fontSize: 14 }}>Difficulty</div>
              <div className="diff-grid" role="group" aria-labelledby="cd-l">
                {(['explorer', 'competitor', 'executive', 'legend'] as Difficulty[]).map((d) => (
                  <button key={d} className="diff-btn" aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}>
                    <strong>{sample.difficultyProfiles[d]!.label}</strong><span>{d === 'executive' || d === 'legend' ? (d === 'legend' ? 'Executive money, and a rival that never takes a round off.' : (bridged ? 'Starts lean with a loan, and every later scenario opens with a bridge loan due at its end.' : 'Starts lean with a loan in the first scenario.')) : sample.difficultyProfiles[d]!.description}</span>
                  </button>
                ))}
              </div>
              <div className="row"><button className="btn btn-primary btn-xl" onClick={start}><Icon name="play" />Start full campaign</button></div>
              {err && <p role="alert" className="notice notice-warn">{err}</p>}
              <AdSlot placement="pre-game" />
            </section>

            {myRuns.length > 0 && (
              <section className="panel-quiet stack" aria-labelledby="runs-h">
                <h2 id="runs-h" className="title">Your campaign runs</h2>
                <ul className="quick-list">
                  {myRuns.map((run) => {
                    const sc = runScore(run, verified);
                    const current = run.sessionIds[run.sessionIds.length - 1]!;
                    return (
                      <li key={run.id} className="row" style={{ justifyContent: 'space-between' }}>
                        <span>{detail.companies.find((x) => x.id === run.side)?.name}, {sample.difficultyProfiles[run.difficulty]!.label}: {run.status === 'active' ? `scenario ${run.sessionIds.length} of ${scen.length}` : run.status === 'complete' ? `complete${sc !== null ? `, campaign score ${sc}` : ''}` : 'ended in insolvency'}</span>
                        <span className="row" style={{ gap: 8 }}>
                          {run.status === 'active' && <Link className="btn btn-secondary" to={`/session/${current}/brief`}>Resume</Link>}
                          <Link className="btn btn-ghost" to={`/campaigns/${c.id}/run/${run.id}`}>Summary</Link>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <section aria-labelledby="scen-h" className="stack" style={{ ['--s' as string]: '12px' }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <h2 id="scen-h" className="title" style={{ margin: 0 }}>Play a single scenario</h2>
                <span className="small muted">{prog.scenariosDone} of {prog.total} finished by you</span>
              </div>
              {scen.map(({ entry, scenario }) => {
                const p = scenarioProgress(verified, scenario.slug);
                return (
                  <article key={entry.scenarioId} className="panel scenario-row">
                    <span className="num" aria-hidden="true">{String(entry.order).padStart(2, '0')}</span>
                    <div className="stack" style={{ ['--s' as string]: '4px' }}>
                      <p className="small muted" style={{ margin: 0 }}>{entry.scenarioId}, {scenario.era}, about {scenario.estimatedMinutes} min</p>
                      <h3 className="title" style={{ margin: 0, fontSize: 22 }}>{scenario.title}</h3>
                      <p className="small" style={{ margin: 0, color: 'var(--platinum)' }}>{scenario.subtitle}</p>
                      <p className="tiny muted" style={{ margin: 0 }}>{p.best !== null ? `Best ${p.best}${p.standalone ? ', finished standalone' : ''}${p.inCampaign ? ', finished in a campaign' : ''}.` : 'Not played yet.'}{scenario.skills?.length ? ` Skills: ${scenario.skills.join(', ')}.` : ''}</p>
                    </div>
                    <Link className="btn btn-secondary" to={`/battles/${scenario.slug}/setup`}>Play standalone</Link>
                  </article>
                );
              })}
            </section>

            <section className="grid-2">
              <div className="panel-quiet stack">
                <h2 className="title">Timeline</h2>
                <ol className="timeline">{detail.timeline.map((t) => <li key={t.date + t.event}><p style={{ margin: 0 }}><strong>{t.date}:</strong> {t.event}</p></li>)}</ol>
              </div>
              <div className="panel-quiet stack">
                <h2 className="title">Campaign objectives</h2>
                <ul className="bullets">{detail.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                <details><summary>How it really ended (spoiler)</summary><p className="small">{detail.outcome}</p></details>
              </div>
            </section>

            <section className="grid-2">
              <div className="panel-quiet stack">
                <h2 className="title">Achievements</h2>
                <ul className="quick-list">{campaignAchievements(id, verified, myRuns).map((a) => <li key={a.id}><strong>{a.earned ? '★ ' : '☆ '}{a.title}</strong>: <span className="small">{a.requirement}</span> <span className="sr-only">{a.earned ? 'Earned' : 'Not earned yet'}</span></li>)}</ul>
              </div>
              <div className="panel-quiet stack">
                <h2 className="title">Leaderboards</h2>
                <p className="small" style={{ margin: 0 }}>Leaderboards need player accounts and a server to verify scores, which are not built yet. Your own best scores are kept on this device. Scores only ever compare the same scenario version, company, difficulty and format.</p>
                {prog.bestRun !== null && <p style={{ margin: 0 }}>Your best full campaign: <strong>{prog.bestRun}</strong></p>}
              </div>
            </section>
          </>
        )}
        <p className="tiny muted">Logos are current marks supplied by the product owner and may differ from those used in a scenario's era. Trademarks belong to their owners; no affiliation or endorsement is implied. <Link to="/credits">Logo credits</Link>.</p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ campaign run summary */

export function CampaignRunPage() {
  const { id = '', runId = '' } = useParams();
  const runs = useRuns();
  const run = runs.find((r) => r.id === runId);
  const detail = getCampaignDetail(id.toUpperCase());
  if (!run || !detail) return <div className="wrap page"><h1 className="display h1">Run not found</h1><p>This campaign run is not saved on this device. <Link to={`/campaigns/${id}`}>Back to the campaign</Link>.</p></div>;
  const stages = run.sessionIds.map((sid) => ({ sid, r: loadGame(sid) }));
  const ok = stages.filter((x) => x.r.ok).map((x) => (x.r as Extract<typeof x.r, { ok: true }>).game);
  const first = ok[0];
  const last = ok[ok.length - 1];
  const me = (g: typeof first) => g!.state.companies.find((c) => c.id === run.side)!;
  const totalProfit = ok.reduce((a, g) => a + me(g).cumulativeOperatingProfitCents, 0);
  const verified = verifiedFinished(ok.map((g) => g.saved));
  const score = runScore(run, verified);
  const co = detail.companies.find((c) => c.id === run.side)!;
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <HeroTitle level={1} line1="Campaign" line2={run.status === 'complete' ? 'complete' : run.status === 'failed' ? 'ended' : 'in progress'} sub={`${getCampaign(detail.id)?.title}, as ${co.name}, ${run.difficulty}.`} />
      {run.status === 'failed' && <p className="notice notice-warn">The company ran out of cash in scenario {run.sessionIds.length}, so the campaign ended there. Earlier scenarios still count toward scenario mastery.</p>}
      {first && last && (
        <section className="statgrid" aria-label="Campaign results">
          <div className="metric"><span className="k">Campaign score</span><strong>{score ?? 'n/a'}</strong><span className="small muted">Average of your scenario scores</span></div>
          <div className="metric"><span className="k">Share, start to now</span><strong>{share(first.state.playerStartShareBp)} to {share(me(last).shareBp)}</strong></div>
          <div className="metric"><span className="k">Operating profit, all scenarios</span><strong>{money(totalProfit)}</strong></div>
          <div className="metric"><span className="k">Cash now</span><strong>{money(me(last).cashCents)}</strong><span className="small muted">Debt {money(me(last).debtCents)}</span></div>
        </section>
      )}
      <section className="panel stack" aria-labelledby="st-h">
        <h2 id="st-h" className="title">Scenarios played</h2>
        <ol className="timeline">
          {stages.map(({ sid, r }, i) => r.ok ? (
            <li key={sid}><p style={{ margin: 0 }}><strong>{r.game.scenario.scenarioId}: {r.game.scenario.title}</strong> ({r.game.scenario.era}). {r.game.state.status === 'active' ? 'In progress.' : `${r.game.state.status === 'complete' ? 'Finished' : 'Insolvent'}, score ${r.game.saved.score ?? 'n/a'}.`} Your choices: {r.game.results.map((x) => x.optionTitle).join('; ') || 'none yet'}. <Link to={`/session/${sid}/${r.game.state.status === 'active' ? 'brief' : 'final'}`}>Open</Link></p></li>
          ) : <li key={sid}><p style={{ margin: 0 }}>Scenario {i + 1} could not be verified on this device.</p></li>)}
        </ol>
      </section>
      {run.status === 'complete' && <AdSlot placement="campaign-complete" />}
      <div className="row"><Link className="btn btn-secondary" to={`/campaigns/${detail.id}`}>Back to the campaign</Link></div>
    </div>
  );
}

/* ------------------------------------------------------------ scenario library */

const decade = (era: string) => { const m = era.match(/\d{4}/); return m ? `${m[0].slice(0, 3)}0s` : 'Present day'; };
const timeBand = (m: number) => (m <= 10 ? 'Up to 10 min' : m <= 15 ? '11 to 15 min' : 'Over 15 min');

export function ScenarioLibrary() {
  const sessions = useSessions();
  const verified = useMemo(() => verifiedFinished(sessions), [sessions]);
  const all = publishedCatalog();
  const [f, setF] = useState({ company: '', industry: '', era: '', difficulty: '', skill: '', time: '', kind: '' });
  const opts = {
    company: [...new Set(all.flatMap((s) => s.companies.filter((c) => c.playable).map((c) => c.name)))].sort(),
    industry: [...new Set(all.map((s) => s.industry))].sort(),
    era: [...new Set(all.map((s) => decade(s.era)))].sort(),
    skill: [...new Set(all.flatMap((s) => s.skills ?? []))].sort(),
    time: ['Up to 10 min', '11 to 15 min', 'Over 15 min'],
  };
  const list = all.filter((s) =>
    (!f.company || s.companies.some((c) => c.playable && c.name === f.company)) &&
    (!f.industry || s.industry === f.industry) && (!f.era || decade(s.era) === f.era) &&
    (!f.difficulty || s.difficulties.includes(f.difficulty as Difficulty)) && (!f.skill || (s.skills ?? []).includes(f.skill)) &&
    (!f.time || timeBand(s.estimatedMinutes) === f.time) && (!f.kind || (f.kind === 'historic') === !s.fictional));
  const sel = (k: keyof typeof f, label: string, values: string[]) => (
    <label>{label}
      <select className="input" aria-label={label} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}>
        <option value="">Any</option>{values.map((v) => <option key={v} value={v}>{v}</option>)}
      </select>
    </label>
  );
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <HeroTitle level={1} line1="Scenario" line2="library" sub="Every playable scenario, historic and fictional. Each one plays on its own in 10 to 15 minutes." />
      <section className="filters" aria-label="Filter scenarios">
        {sel('kind', 'Type', ['historic', 'fictional'])}
        {sel('company', 'Company', opts.company)}
        {sel('industry', 'Industry', opts.industry)}
        {sel('era', 'Era', opts.era)}
        {sel('difficulty', 'Difficulty', ['explorer', 'competitor', 'executive', 'legend'])}
        {sel('skill', 'Strategic skill', opts.skill)}
        {sel('time', 'Playing time', opts.time)}
      </section>
      <p className="small muted" role="status" style={{ margin: 0 }}>{list.length} of {all.length} scenarios</p>
      <div className="campaign-grid">
        {list.map((s) => <ScenarioCard key={s.slug} s={s} best={scenarioProgress(verified, s.slug).best} />)}
      </div>
      {list.length === 0 && <p className="notice">No scenario matches all of these filters. Clear one to see more.</p>}
    </div>
  );
}

function ScenarioCard({ s, best }: { s: ScenarioSummary; best: number | null }) {
  const cos = s.companies.filter((c) => c.playable);
  return (
    <article className="panel campaign-card">
      {!s.fictional && <div className="logo-row">{cos.map((c) => <LogoChip key={c.id} logoKey={c.logo?.file?.split('/')[0]} name={c.name} height={24} />)}</div>}
      <span className="cid">{s.scenarioId ?? s.campaignId ?? (s.fictional ? 'Fictional' : 'Historic')}, {s.era}</span>
      <h3>{s.title}</h3>
      <p>{s.subtitle}</p>
      <p className="tiny muted">{s.industry}, about {s.estimatedMinutes} min{s.skills?.length ? `, ${s.skills.join(', ')}` : ''}. {best !== null ? `Your best: ${best}.` : 'Not played yet.'}</p>
      <div className="row"><Link className="btn btn-secondary" to={`/battles/${s.slug}/setup`}>Play</Link>{s.campaignId && getCampaignDetail(s.campaignId) && <Link className="btn btn-ghost" to={`/campaigns/${s.campaignId}`}>Campaign</Link>}</div>
    </article>
  );
}

/* ------------------------------------------------------------ credits */

export function Credits() {
  const rows = Object.entries(LOGOS).sort((a, b) => a[1].name.localeCompare(b[1].name));
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '20px' }}>
      <h1 className="display h1">Logo credits</h1>
      <p>Company logos were supplied by the product owner from Wikimedia Commons. They are trademarks of their owners and are used for identification and education only. No affiliation or endorsement is implied. These are current marks and may differ from those used in a scenario's era. Licence terms below are as recorded on each file's source page; some require attribution.</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Logo credits">
        <table className="ledger">
          <thead><tr><th scope="col">Logo</th><th scope="col">Company</th><th scope="col">Licence</th><th scope="col">Source</th></tr></thead>
          <tbody>
            {rows.map(([k, r]) => (
              <tr key={k}><td><LogoChip logoKey={k} name={r.name} height={22} /></td><th scope="row">{r.name}</th><td>{r.licence}</td><td>{r.source ? <a href={r.source} target="_blank" rel="noreferrer">Wikimedia Commons</a> : 'Not recorded'}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ production tracker */

export function Studio() {
  const counts = CAMPAIGNS.reduce<Record<string, number>>((a, c) => { a[c.status] = (a[c.status] ?? 0) + 1; return a; }, {});
  const scenarioCount = (id: string) => CATALOG.filter((s) => s.campaignId === id && s.scenarioId).length;
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px' }}>
      <h1 className="display h1">Production tracker</h1>
      <p className="notice">Read-only view of the content pipeline, generated from the files in the repository. Editing campaigns and scenarios in the browser needs administrator accounts and a database, which are not built yet. Today, content is created as JSON files, checked with the validation and balance scripts, and published by merging to the main branch.</p>
      <section className="statgrid" aria-label="Pipeline totals">
        <div className="metric"><span className="k">Campaigns</span><strong>{CAMPAIGNS.length}</strong></div>
        <div className="metric"><span className="k">Playable campaigns</span><strong>{CAMPAIGNS.filter((c) => readiness(c) !== 'planned').length}</strong></div>
        <div className="metric"><span className="k">Historic scenarios built</span><strong>{CATALOG.filter((s) => s.scenarioId).length}</strong><span className="small muted">Target 390 or more</span></div>
        <div className="metric"><span className="k">Published (verified and cleared)</span><strong>{counts.published ?? 0}</strong></div>
      </section>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Campaign pipeline">
        <table className="ledger">
          <thead><tr><th scope="col">ID</th><th scope="col">Campaign</th><th scope="col">Phase</th><th scope="col">Status</th><th scope="col">Research</th><th scope="col">Rights</th><th scope="col">Scenarios</th><th scope="col">Logos</th></tr></thead>
          <tbody>
            {CAMPAIGNS.map((c) => (
              <tr key={c.id}><th scope="row"><Link to={`/campaigns/${c.id}`}>{c.id}</Link></th><td>{c.title}</td><td>{c.phase}</td><td>{c.status.replace(/_/g, ' ')}</td><td>{c.contentVerification.replace(/_/g, ' ')}</td><td>{c.rightsReview.replace(/_/g, ' ')}</td><td>{scenarioCount(c.id) || (c.scenarioSlug ? 'quick battle' : 0)}</td><td>{c.logos.length}/{c.playableCompanies.length}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
