import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { OnlineSettings } from '../components/Online';
import { publishedCatalog } from '../lib/content';
import { ArenaBackdrop, Avatar, AVATAR_IDS, HeroTitle, Icon } from '../components/Art';
import { computeProgress, RANKS } from '../lib/progress';
import { officialAttempt, timeLeft, utcDate } from '../lib/daily';
import { deleteAllData, exportData, getProfile, getSettings, saveProfile, saveSettings, type PlayStyle, type Profile, type Settings } from '../lib/storage';
import { applyMotionClass } from '../lib/motion';
import { SoundSettings } from '../components/Sound';
import { RunList, useSessions } from './public';

export function HQ() {
  const sessions = useSessions();
  const progress = useMemo(() => computeProgress(sessions), [sessions]);
  const profile = getProfile();
  const active = sessions.filter((s) => s.status === 'active');
  const finished = sessions.filter((s) => s.status !== 'active');
  const featured = publishedCatalog()[0]!;
  const date = utcDate();
  const todaysOfficial = (['explorer', 'competitor', 'executive', 'legend'] as const).map((d) => officialAttempt(sessions, date, d)).filter(Boolean);
  const pct = progress.nextRank ? Math.min(100, Math.round((progress.xp / progress.nextRank.xp) * 100)) : 100;
  const earned = progress.achievements.filter((a) => a.earned).length;
  const rankIdx = RANKS.findIndex((r) => r.name === progress.rank);
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 20 }}>
      <div className="hq-top">
        <section className="panel stack" style={{ ['--s' as string]: '14px' }} aria-labelledby="id-h">
          <div className="id-card">
            <Avatar id={profile?.avatarId ?? 'a1'} label="Your avatar (fictional preset)" />
            <div>
              <h2 id="id-h" className="id-name">{profile?.alias || 'Guest executive'}</h2>
              <p className="small" style={{ margin: '4px 0 0', color: 'var(--platinum)', fontStyle: 'italic' }}>{profile?.title || 'CEO'}{profile?.company ? `, ${profile.company}` : ''}</p>
              <span className="level-chip">{progress.rank}</span>
            </div>
          </div>
          <div>
            <div className="row between small"><strong>XP {progress.xp.toLocaleString('en-US')}{progress.nextRank ? ` / ${progress.nextRank.xp.toLocaleString('en-US')}` : ''}</strong><span>{pct}%</span></div>
            <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={progress.nextRank?.xp ?? progress.xp} aria-valuenow={progress.xp} aria-label="XP toward next rank"><span style={{ width: `${pct}%` }} /></div>
          </div>
          <div className="statgrid">
            <div><Icon name="gamepad" />Played<b>{sessions.length}</b></div>
            <div><Icon name="check" />Finished<b>{finished.length}</b></div>
            <div><Icon name="trophy" />Best<b>{progress.bestScores[0]?.score ?? '–'}</b></div>
            <div><Icon name="star" />Trophies<b>{earned}</b></div>
          </div>
          {!profile && <Link className="btn btn-secondary btn-block" to="/profile">Create your executive profile</Link>}
        </section>
        <section className="hq-center" aria-labelledby="hq-h">
          <ArenaBackdrop variant="short" />
          <HeroTitle id="hq-h" line1="Executive" line2="headquarters" sub="Run. Compete. Outstrategize." />
        </section>
        <nav className="panel" aria-labelledby="qa-h">
          <div className="panel-head"><Icon name="bolt" /><h2 id="qa-h" className="title">Quick actions</h2></div>
          <div className="quick-list">
            <Link className="quick primary" to={`/battles/${featured.slug}/setup`}><Icon name="gamepad" /><strong>Play a battle</strong><span>Pick a side and launch</span><Icon name="arrow" className="icon chev" /></Link>
            <Link className="quick" to="/daily"><Icon name="calendar" /><strong>Today's challenge</strong><span>Resets in {timeLeft()}</span><Icon name="arrow" className="icon chev" /></Link>
            {active[0] && <Link className="quick" to={`/session/${active[0].id}/war-room`}><Icon name="play" /><strong>Resume battle</strong><span>Round {active[0].choices.length + 1} waiting</span><Icon name="arrow" className="icon chev" /></Link>}
            <Link className="quick" to="/profile"><Icon name="profile" /><strong>Edit profile</strong><span>Avatar, style and goals</span><Icon name="arrow" className="icon chev" /></Link>
          </div>
        </nav>
      </div>

      <div className="grid-3 align-start">
        <section className="panel stack" aria-labelledby="ab-h">
          <div className="panel-head"><Icon name="target" /><h2 id="ab-h" className="title">Active battles</h2></div>
          {active.length ? <RunList sessions={active} /> : <p className="muted" style={{ margin: 0 }}>No battles in progress. <Link to={`/battles/${featured.slug}/setup`}>Start {featured.title}</Link>.</p>}
        </section>
        <section className="panel stack" aria-labelledby="dd-h">
          <div className="panel-head"><Icon name="calendar" /><h2 id="dd-h" className="title">Today's daily challenge</h2></div>
          <p style={{ margin: 0 }}><strong>{featured.title}</strong>, {date} UTC. {todaysOfficial.length ? `Official runs today: ${todaysOfficial.map((x) => `${x!.setup.difficulty} ${x!.score}`).join(', ')}.` : 'No official run yet today.'}</p>
          <Link className="btn btn-primary" to="/daily">Play today</Link>
        </section>
        <section className="panel" aria-labelledby="ach-h">
          <div className="panel-head"><Icon name="trophy" /><h2 id="ach-h" className="title">Trophy room</h2><span className="aside">{earned} of {progress.achievements.length}</span></div>
          {(['gold', 'silver', 'bronze'] as const).map((tier) => {
            const shelf = progress.achievements.filter((a) => a.tier === tier);
            return (
              <div key={tier} className={`shelf shelf-${tier}`}>
                <h3 className="shelf-h">{tier === 'gold' ? 'Gold' : tier === 'silver' ? 'Silver' : 'Bronze'} <span className="tiny muted">{shelf.filter((a) => a.earned).length} of {shelf.length}</span></h3>
                <ul className="trophies">
                  {shelf.map((a) => (
                    <li key={a.id} className={`trophy ${a.earned ? 'earned' : ''}`}>
                      <span className="trophy-cup" aria-hidden="true"><Icon name={a.earned ? 'trophy' : 'star'} /></span>
                      <strong>{a.title}</strong>
                      <span className="state">{a.earned ? 'Unlocked' : 'Locked'}</span>
                      <span className="small">{a.requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      </div>

      <section className="panel stack" aria-labelledby="jr-h">
        <div className="panel-head"><Icon name="trend" /><h2 id="jr-h" className="title">Your executive journey</h2><span className="aside">{progress.nextRank ? `${(progress.nextRank.xp - progress.xp).toLocaleString('en-US')} XP to ${progress.nextRank.name}` : 'Top rank reached'}</span></div>
        <Journey reached={rankIdx} />
        <p className="tiny muted" style={{ margin: 0 }}>XP comes from finishing battles (first five per battle) and mastering objectives (80%+ attainment, once each). It unlocks recognition, never a gameplay advantage.</p>
      </section>

      <section className="panel stack" aria-labelledby="sk-h">
        <div className="panel-head"><Icon name="star" /><h2 id="sk-h" className="title">Skill tree</h2><span className="aside">Grows from objectives you master</span></div>
        <ul className="skills">
          {progress.skills.map((k) => (
            <li key={k.id} className="skill">
              <div className="row" style={{ justifyContent: 'space-between' }}><strong>{k.label}</strong><span className="small">{k.level}</span></div>
              <span className="skill-bar" aria-hidden="true"><span style={{ width: `${Math.min(100, (k.mastered / 15) * 100)}%` }} /></span>
              <span className="tiny muted">{k.description} {k.mastered} mastered{k.next !== null ? `, ${k.next - k.mastered} to the next level` : ', top level'}.</span>
            </li>
          ))}
        </ul>
        <p className="tiny muted" style={{ margin: 0 }}>Each objective counts once per battle, side and difficulty, so the way to grow is to play new battles, both sides and harder levels. This measures play in the game, not a credential.</p>
      </section>

      <div className="grid-2">
        <section className="panel stack" aria-labelledby="best">
          <div className="panel-head"><Icon name="chart" /><h2 id="best" className="title">Personal bests</h2></div>
          {progress.bestScores.length === 0 ? <p className="muted" style={{ margin: 0 }}>Finish a battle to set your first score. Scores only compare within the same battle, side and difficulty.</p> : (
            <ul className="bullets">{progress.bestScores.map((b) => <li key={b.key}>{b.label}: <strong>{b.score}</strong></li>)}</ul>
          )}
        </section>
        <section className="panel stack" aria-labelledby="hist">
          <div className="panel-head"><Icon name="book" /><h2 id="hist" className="title">Completed battles</h2></div>
          {finished.length ? <RunList sessions={finished.slice(0, 6)} /> : <p className="muted" style={{ margin: 0 }}>Nothing finished yet.</p>}
        </section>
      </div>
      <p className="small muted">Guest progress lives in this browser only. Clearing site data removes it. You can export it from Settings.</p>
    </div>
  );
}

const RANK_ICONS = ['star', 'trend', 'chart', 'trophy', 'shield'];
export function Journey({ reached }: { reached: number }) {
  return (
    <ol className="journey" aria-label="Rank ladder">
      {RANKS.map((r, i) => (
        <li key={r.name}>
          {i > 0 && <span className="link" aria-hidden="true" />}
          <span className={`rank ${i <= reached ? 'reached' : ''} ${i === reached ? 'current' : ''}`} aria-current={i === reached ? 'step' : undefined}>
            <Icon name={RANK_ICONS[i]!} />{r.name}<span className="tiny" style={{ fontStyle: 'normal', fontFamily: 'var(--font-body)', fontWeight: 700, color: 'var(--platinum)' }}>{r.xp.toLocaleString('en-US')} XP</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

const TITLES = ['CEO', 'Founder', 'Chief Marketing Officer', 'Brand Manager', 'Student', 'Educator'];
const STYLES: { id: PlayStyle; icon: string; title: string; text: string; difficulty: Profile['defaultDifficulty']; defs: boolean }[] = [
  { id: 'casual', icon: 'gamepad', title: 'Casual gamer', text: 'Play at your own pace with estimates on. Fun first.', difficulty: 'explorer', defs: false },
  { id: 'student', icon: 'cap', title: 'Student mode', text: 'Guided play with business terms explained as you go.', difficulty: 'explorer', defs: true },
  { id: 'pro', icon: 'chart', title: 'Business pro', text: 'Tighter budgets, sharper rivals and no estimates.', difficulty: 'executive', defs: false },
];
const GOALS = ['Grow my brand strategy skills', 'Learn real-world marketing', 'Understand business finance', 'Prepare for class or work', 'Just have fun and play'];

export function ProfilePage() {
  const nav = useNavigate();
  const existing = getProfile();
  const [p, setP] = useState<Profile>(existing ?? { alias: '', avatarId: 'a1', company: '', title: 'CEO', playStyle: 'casual', goals: [], defaultDifficulty: 'explorer', showDefinitions: false });
  const [err, setErr] = useState<string | null>(null);
  const goals = p.goals ?? [];
  const done = [true, p.alias.trim().length > 0, !!p.playStyle, goals.length > 0];
  const firstOpen = done.findIndex((d) => !d);
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const alias = p.alias.trim();
    if (alias.length > 24 || !/^[\p{L}\p{N} _.-]*$/u.test(alias)) { setErr('Executive name: use up to 24 letters, numbers, spaces, dots, dashes or underscores.'); return; }
    setErr(null);
    if (!saveProfile({ ...p, alias, company: p.company.trim().slice(0, 60) })) { setErr('Your browser blocked saving. Nothing was stored.'); return; }
    nav('/hq');
  };
  const toggleGoal = (g: string) => {
    if (goals.includes(g)) setP({ ...p, goals: goals.filter((x) => x !== g) });
    else if (goals.length < 3) setP({ ...p, goals: [...goals, g] });
  };
  return (
    <>
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner" style={{ paddingBottom: 20 }}>
          <HeroTitle line1="Create your" line2="executive profile" sub="Build your executive identity and step into headquarters. Optional: you can play as a guest any time." />
        </div>
      </section>
      <form className="wrap page stack" style={{ ['--s' as string]: '20px', paddingTop: 12 }} onSubmit={save}>
        <ol className="steps wizard-steps" aria-label="Profile steps">
          {['Choose avatar', 'Executive details', 'Play style', 'Set goals'].map((t, i) => (
            <li key={t} className={done[i] && i !== firstOpen ? 'done' : i === (firstOpen === -1 ? 3 : firstOpen) ? 'now' : ''}><span className="num">{i + 1}</span>{t}{done[i] ? <span className="sr-only"> (complete)</span> : null}</li>
          ))}
        </ol>
        <div className="grid-4" style={{ alignItems: 'start' }}>
          <fieldset className="panel stack" style={{ ['--s' as string]: '12px' }}>
            <legend className="panel-head" style={{ float: 'left', width: '100%' }}><span className="badge">1</span><span className="title">Choose your avatar</span></legend>
            <p className="small muted" style={{ margin: 0, clear: 'both' }}>Fictional executive presets. Not real people.</p>
            <div className="avatar-grid">
              {AVATAR_IDS.map((id, i) => (
                <label key={id} className="choice">
                  <input type="radio" name="avatar" checked={p.avatarId === id} onChange={() => setP({ ...p, avatarId: id })} aria-label={`Avatar ${i + 1}`} />
                  <span className="choice-body"><Avatar id={id} label="" /></span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="panel stack" style={{ ['--s' as string]: '14px' }}>
            <legend className="panel-head" style={{ float: 'left', width: '100%' }}><span className="badge">2</span><span className="title">Executive identity</span></legend>
            <div className="field" style={{ clear: 'both' }}>
              <label htmlFor="alias">Executive name</label>
              <input id="alias" className="input" value={p.alias} maxLength={24} onChange={(e) => setP({ ...p, alias: e.target.value })} placeholder="e.g. NightShiftCEO" aria-describedby="alias-help" />
              <span id="alias-help" className="tiny muted">An alias is best. Do not use your full legal name.</span>
            </div>
            <div className="field">
              <label htmlFor="company">Company or brand (optional)</label>
              <input id="company" className="input" value={p.company} maxLength={60} onChange={(e) => setP({ ...p, company: e.target.value })} placeholder="e.g. Carter Brands" />
            </div>
            <div className="field">
              <label htmlFor="title">Title</label>
              <select id="title" className="input" value={p.title ?? 'CEO'} onChange={(e) => setP({ ...p, title: e.target.value })}>{TITLES.map((t) => <option key={t}>{t}</option>)}</select>
            </div>
          </fieldset>
          <fieldset className="panel stack" style={{ ['--s' as string]: '10px' }}>
            <legend className="panel-head" style={{ float: 'left', width: '100%' }}><span className="badge">3</span><span className="title">Choose your play style</span></legend>
            <div style={{ clear: 'both' }} />
            {STYLES.map((st) => (
              <label key={st.id} className="choice style-card">
                <input type="radio" name="playstyle" checked={p.playStyle === st.id} onChange={() => setP({ ...p, playStyle: st.id, defaultDifficulty: st.difficulty, showDefinitions: st.defs })} />
                <span className="choice-body"><Icon name={st.icon} /><strong className="title" style={{ fontSize: 20 }}>{st.title}</strong><span className="choice-check" aria-hidden="true" /><span className="tiny" style={{ color: 'var(--platinum)' }}>{st.text}</span></span>
              </label>
            ))}
            <div className="field">
              <label htmlFor="diff">Default difficulty</label>
              <select id="diff" className="input" value={p.defaultDifficulty} onChange={(e) => setP({ ...p, defaultDifficulty: e.target.value as Profile['defaultDifficulty'] })}>
                <option value="explorer">Explorer</option><option value="competitor">Competitor</option><option value="executive">Executive</option>
              </select>
            </div>
            <label className="check-row small"><input type="checkbox" checked={p.showDefinitions} onChange={(e) => setP({ ...p, showDefinitions: e.target.checked })} />Explain business terms during battles</label>
          </fieldset>
          <fieldset className="panel stack" style={{ ['--s' as string]: '8px' }}>
            <legend className="panel-head" style={{ float: 'left', width: '100%' }}><span className="badge">4</span><span className="title">Set your goals</span></legend>
            <p className="small muted" style={{ margin: 0, clear: 'both' }} id="goal-help">Pick up to 3. {goals.length}/3 selected.</p>
            {GOALS.map((g) => (
              <label key={g} className="choice">
                <input type="checkbox" checked={goals.includes(g)} disabled={!goals.includes(g) && goals.length >= 3} onChange={() => toggleGoal(g)} aria-describedby="goal-help" />
                <span className="choice-body"><span className="choice-title" style={{ fontWeight: 700 }}><span className="choice-check" aria-hidden="true" style={{ marginLeft: 0 }} />{g}</span></span>
              </label>
            ))}
          </fieldset>
        </div>
        <section className="panel row" style={{ gap: 20 }} aria-labelledby="jy">
          <h2 id="jy" className="title" style={{ fontSize: 26 }}>Your executive journey</h2>
          <p className="small muted" style={{ margin: 0, flex: '1 1 220px' }}>Start as a rising executive and climb the ranks through strategy, learning and finished battles.</p>
          <Journey reached={0} />
        </section>
        {err && <p className="notice notice-warn" role="alert">{err}</p>}
        <div className="row center">
          <button className="btn btn-primary btn-xl" type="submit">{existing ? 'Save profile & enter HQ' : 'Create profile & enter HQ'}<Icon name="arrow" /></button>
          <Link className="btn btn-ghost" to="/hq">Skip for now</Link>
        </div>
        <p className="tiny muted centered">Your profile is stored only in this browser.</p>
      </form>
    </>
  );
}

export function SettingsPage() {
  const [s, setS] = useState<Settings>(getSettings());
  const [msg, setMsg] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const update = (motion: Settings['motion']) => { const v = { ...getSettings(), motion }; setS(v); saveSettings(v); applyMotionClass(); setMsg('Motion setting saved.'); };
  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `battling-brands-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg('Export downloaded.');
  };
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px', maxWidth: 820 }}>
      <h1 className="display h1">Settings</h1>
      <fieldset>
        <legend>Motion</legend>
        <div className="choice-grid">
          {([['system', 'Match my device'], ['reduced', 'Reduce motion'], ['full', 'Full motion']] as const).map(([v, label]) => (
            <label key={v} className="choice">
              <input type="radio" name="motion" checked={s.motion === v} onChange={() => update(v)} />
              <span className="choice-body"><span className="choice-title">{label}</span></span>
            </label>
          ))}
        </div>
        <p className="small muted">Your device's reduced-motion preference is always respected. Nothing important is shown only through animation.</p>
      </fieldset>
      <SoundSettings />
      <OnlineSettings />
      <section className="stack">
        <h2 className="title">Your data</h2>
        <p className="muted" style={{ margin: 0 }}>Guest saves, profile and settings are stored only in this browser.</p>
        <div className="row">
          <button className="btn btn-secondary" onClick={download}>Export my data</button>
          {!confirming ? <button className="btn btn-ghost" onClick={() => setConfirming(true)}>Delete all local data</button> : (
            <span className="row"><span>This removes every save, your profile and settings from this browser.</span>
              <button className="btn btn-primary" onClick={() => { deleteAllData(); applyMotionClass(); setS(getSettings()); setConfirming(false); setMsg('All local data deleted.'); }}>Delete everything</button>
              <button className="btn btn-ghost" onClick={() => setConfirming(false)}>Keep my data</button></span>
          )}
        </div>
      </section>
      {msg && <p className="notice" role="status">{msg}</p>}
    </div>
  );
}

export function Help() {
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '24px', maxWidth: 860 }}>
      <h1 className="display h1">How to play</h1>
      <ol className="timeline">
        <li><strong>Pick a battle and a side.</strong> Choose a difficulty. Explorer shows estimates and definitions; Executive shows neither.</li>
        <li><strong>Read the dossier.</strong> Know your objectives, your starting numbers and the market before you spend.</li>
        <li><strong>Hear out the war room.</strong> Five advisors each read a different part of the business. Expect disagreement.</li>
        <li><strong>Make the call.</strong> Choose one strategy you can afford and lock it in. Options are shuffled, so position means nothing.</li>
        <li><strong>Read the ledger.</strong> Your rival responds, the market may throw an event, and the round settles. See exactly where every dollar went.</li>
        <li><strong>Finish and reflect.</strong> Get a scored report, audit your decisions, then replay or switch sides.</li>
      </ol>
      <section className="panel-quiet stack">
        <h2 className="title">Controls</h2>
        <p style={{ margin: 0 }}>Everything works with a keyboard: Tab to move, Enter or Space to choose, and a visible focus ring shows where you are. On phones, battle sections live in the bottom bar.</p>
      </section>
      <section className="panel-quiet stack">
        <h2 className="title">Is this real data?</h2>
        <p style={{ margin: 0 }}>The current battle is fully fictional. Results come from a simplified simulation, not a forecast. Historical battles will only publish once every factual claim has a cited source.</p>
      </section>
      <section className="panel-quiet stack">
        <h2 className="title">Does it cost anything?</h2>
        <p style={{ margin: 0 }}>No. Core play is free and unlimited, with no energy timers and no paid advantages.</p>
      </section>
    </div>
  );
}

export function Privacy() {
  return (
    <div className="wrap page stack prose" style={{ maxWidth: 820 }}>
      <h1 className="display h1">Privacy</h1>
      <p className="notice">Plain-language summary, last updated December 11, 2026. Draft pending legal review.</p>
      <h2 className="title">What stays on your device</h2>
      <p>Your saved battles, profile name, trophies, streaks and settings live in your own browser's local storage. Battling Brands does not send them to a server today, and the game makes no calls to AI services while you play. You can export or delete all of it from Settings.</p>
      <h2 className="title">Hosting</h2>
      <p>The site is hosted on GitHub Pages, with domain name service from Cloudflare. Like any website host, they receive standard request data such as your IP address and browser type to deliver the page. We do not use advertising or tracking cookies.</p>
      <h2 className="title">Videos</h2>
      <p>Archive clips use YouTube's privacy-enhanced mode and load only after you press play. Once you do, YouTube's own privacy policy applies to that video.</p>
      <h2 className="title">Book links</h2>
      <p>Some book links go to Bookshop.org through our affiliate account. If you buy, Bookshop.org knows the sale came from us so it can pay a commission. We never see who bought or what else was in the order. See the <Link to="/affiliate-disclosure">affiliate disclosure</Link>.</p>
      <h2 className="title">Challenge links</h2>
      <p>A challenge link holds the battle setup, your moves and the display name you chose, encoded in the address itself. Anyone you send it to can see that name and your score.</p>
      <h2 className="title">Changes</h2>
      <p>If we add accounts, public leaderboards or classrooms, this page will say exactly what is stored and where before those features go live.</p>
      <p>Questions: <a href="mailto:hello@betterbrandbureau.com">hello@betterbrandbureau.com</a></p>
    </div>
  );
}

export function Terms() {
  return (
    <div className="wrap page stack prose" style={{ maxWidth: 820 }}>
      <h1 className="display h1">Terms</h1>
      <p className="notice">Plain-language summary, last updated December 11, 2026. Draft pending legal review.</p>
      <p>Battling Brands is a strategy game by Street Elements Inc., powered by Better Brand Bureau. Outcomes are simulated and simplified for learning and play. They are not financial, legal or business advice and are not forecasts for any real company.</p>
      <p>Historic battles use real company names and documented events with cited sources, plus estimated conditions and game values that are labeled as such. What happens after your decisions is alternative history, not a record. Battling Brands is not affiliated with, sponsored by or endorsed by any company shown. Names and logos belong to their owners.</p>
      <p>Fictional battles use invented companies. Any resemblance to real brands is unintended.</p>
      <p>The core game is free. There are no cash prizes, wagers or paid advantages.</p>
      <p>Some links earn a commission. See the <Link to="/affiliate-disclosure">affiliate disclosure</Link>.</p>
    </div>
  );
}

export function AffiliateDisclosure() {
  return (
    <div className="wrap page stack prose" style={{ maxWidth: 820 }}>
      <h1 className="display h1">Affiliate disclosure</h1>
      <p>Battling Brands is an affiliate of Bookshop.org, an online bookstore that shares its profits with independent bookstores. When a "Buy at Bookshop.org" link leads to a purchase, we may earn a commission at no extra cost to you, and a matching share goes to independent bookstores.</p>
      <p>We only show a buy link for books we have confirmed are on sale there. Library links and archive videos earn nothing. Books are chosen because they cover the battle, not because of commission.</p>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="wrap page stack">
      <h1 className="display h1">Wrong aisle</h1>
      <p className="lede">That page does not exist.</p>
      <div className="row"><Link className="btn btn-primary" to="/">Go home</Link><Link className="btn btn-secondary" to="/battles">See battles</Link></div>
    </div>
  );
}
