import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { publishedScenarios } from '@bb/content';
import { Avatar, AVATAR_IDS } from '../components/Art';
import { computeProgress } from '../lib/progress';
import { deleteAllData, exportData, getProfile, getSettings, saveProfile, saveSettings, type Profile, type Settings } from '../lib/storage';
import { applyMotionClass } from '../lib/motion';
import { RunList, useSessions } from './public';

export function HQ() {
  const sessions = useSessions();
  const progress = useMemo(() => computeProgress(sessions), [sessions]);
  const profile = getProfile();
  const active = sessions.filter((s) => s.status === 'active');
  const finished = sessions.filter((s) => s.status !== 'active');
  const featured = publishedScenarios()[0]!;
  const pct = progress.nextRank ? Math.min(100, Math.round((progress.xp / progress.nextRank.xp) * 100)) : 100;
  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '28px' }}>
      <div className="row" style={{ gap: 20 }}>
        <div style={{ width: 72 }}><Avatar id={profile?.avatarId ?? 'a1'} label="Your avatar" /></div>
        <div>
          <h1 className="display h1">{profile?.alias ? `${profile.alias}'s HQ` : 'Headquarters'}</h1>
          <p className="muted" style={{ margin: 0 }}>{progress.rank} · {progress.xp} XP{profile?.company ? ` · ${profile.company}` : ''}</p>
        </div>
      </div>
      <section className="panel stack" aria-labelledby="rank">
        <h2 id="rank" className="title">Rank progress</h2>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={progress.nextRank?.xp ?? progress.xp} aria-valuenow={progress.xp} aria-label="XP toward next rank"><span style={{ width: `${pct}%` }} /></div>
        <p className="small muted" style={{ margin: 0 }}>{progress.nextRank ? `${progress.nextRank.xp - progress.xp} XP to ${progress.nextRank.name}.` : 'Top rank reached.'} XP comes from finishing battles (first five per battle) and mastering objectives (80%+ attainment, once each). It never buys an advantage.</p>
        {!profile && <p className="small" style={{ margin: 0 }}><Link to="/profile">Set up your profile</Link> to pick an avatar and alias. Optional.</p>}
      </section>
      <section aria-labelledby="resume">
        <h2 id="resume" className="display h3">Resume</h2>
        {active.length ? <RunList sessions={active} /> : (
          <div className="panel-quiet row" style={{ justifyContent: 'space-between', marginTop: 16 }}>
            <span>No battles in progress.</span>
            <Link className="btn btn-primary" to={`/battles/${featured.slug}/setup`}>Start {featured.title}</Link>
          </div>
        )}
      </section>
      <div className="grid-2">
        <section className="panel-quiet stack" aria-labelledby="best">
          <h2 id="best" className="title">Personal bests</h2>
          {progress.bestScores.length === 0 ? <p className="muted" style={{ margin: 0 }}>Finish a battle to set your first score. Scores only compare within the same battle, side and difficulty.</p> : (
            <ul style={{ margin: 0, paddingLeft: 20 }}>{progress.bestScores.map((b) => <li key={b.key}>{b.label}: <strong>{b.score}</strong></li>)}</ul>
          )}
        </section>
        <section className="panel-quiet stack" aria-labelledby="ach">
          <h2 id="ach" className="title">Achievements</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }} className="stack">
            {progress.achievements.map((a) => (
              <li key={a.id}><strong>{a.earned ? '★' : '☆'} {a.title}</strong> <span className="small muted">{a.earned ? 'Earned.' : a.requirement}</span></li>
            ))}
          </ul>
        </section>
      </div>
      {finished.length > 0 && <section aria-labelledby="hist"><h2 id="hist" className="display h3">Completed battles</h2><RunList sessions={finished} /></section>}
      <p className="small muted">Guest progress lives in this browser only. Clearing site data removes it. You can export it from Settings.</p>
    </div>
  );
}

export function ProfilePage() {
  const existing = getProfile();
  const [p, setP] = useState<Profile>(existing ?? { alias: '', avatarId: 'a1', company: '', defaultDifficulty: 'competitor', showDefinitions: true });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const alias = p.alias.trim();
    if (alias.length > 24 || !/^[\p{L}\p{N} _.-]*$/u.test(alias)) { setErr('Use up to 24 letters, numbers, spaces, dots, dashes or underscores.'); return; }
    setErr(null);
    setMsg(saveProfile({ ...p, alias, company: p.company.trim().slice(0, 60) }) ? 'Profile saved in this browser.' : 'Your browser blocked saving. Nothing was stored.');
  };
  return (
    <div className="wrap page">
      <form className="stack" style={{ ['--s' as string]: '28px', maxWidth: 760 }} onSubmit={save}>
        <h1 className="display h1">Profile</h1>
        <p className="lede">Optional. Skip it and play as a guest any time. Nothing here leaves your browser.</p>
        <fieldset>
          <legend>Avatar</legend>
          <div className="avatar-grid">
            {AVATAR_IDS.map((id, i) => (
              <label key={id} className="choice">
                <input type="radio" name="avatar" checked={p.avatarId === id} onChange={() => setP({ ...p, avatarId: id })} aria-label={`Avatar preset ${i + 1}`} />
                <span className="choice-body"><Avatar id={id} /></span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field">
          <label htmlFor="alias">Display alias</label>
          <input id="alias" className="input" value={p.alias} maxLength={24} onChange={(e) => setP({ ...p, alias: e.target.value })} placeholder="e.g. NightShiftCEO" aria-describedby="alias-help" />
          <span id="alias-help" className="small muted">Shown only to you for now. Do not use your full name.</span>
        </div>
        <div className="field">
          <label htmlFor="company">Company or school (optional)</label>
          <input id="company" className="input" value={p.company} maxLength={60} onChange={(e) => setP({ ...p, company: e.target.value })} />
        </div>
        <fieldset>
          <legend>Default difficulty</legend>
          <div className="choice-grid">
            {(['explorer', 'competitor', 'executive'] as const).map((d) => (
              <label key={d} className="choice">
                <input type="radio" name="diff" checked={p.defaultDifficulty === d} onChange={() => setP({ ...p, defaultDifficulty: d })} />
                <span className="choice-body"><span className="choice-title">{d[0]!.toUpperCase() + d.slice(1)}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="row" style={{ gap: 10 }}>
          <input type="checkbox" checked={p.showDefinitions} onChange={(e) => setP({ ...p, showDefinitions: e.target.checked })} style={{ width: 22, height: 22 }} />
          Show business term definitions during battles
        </label>
        {err && <p className="notice notice-warn" role="alert">{err}</p>}
        {msg && <p className="notice" role="status">{msg}</p>}
        <div className="row"><button className="btn btn-primary" type="submit">Save profile</button><Link className="btn btn-ghost" to="/hq">Skip for now</Link></div>
      </form>
    </div>
  );
}

export function SettingsPage() {
  const [s, setS] = useState<Settings>(getSettings());
  const [msg, setMsg] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const update = (motion: Settings['motion']) => { const v = { ...s, motion }; setS(v); saveSettings(v); applyMotionClass(); setMsg('Motion setting saved.'); };
  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `brand-battles-export-${new Date().toISOString().slice(0, 10)}.json`;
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
      <section className="stack">
        <h2 className="title">Sound</h2>
        <p className="muted" style={{ margin: 0 }}>Brand Battles currently has no audio. When sound is added it will be off by default, with captions.</p>
      </section>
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
    <div className="wrap page stack" style={{ maxWidth: 820 }}>
      <h1 className="display h1">Privacy</h1>
      <p className="notice">Draft for owner and legal review. Not a final policy.</p>
      <p>As a guest, your saves, profile and settings are stored in your own browser's local storage. This prototype sends no gameplay data to any server, uses no advertising or tracking cookies, and makes no calls to external AI services.</p>
      <p>You can export or delete everything from Settings at any time. Accounts, classrooms and any server-side storage will come with an updated policy before launch.</p>
    </div>
  );
}

export function Terms() {
  return (
    <div className="wrap page stack" style={{ maxWidth: 820 }}>
      <h1 className="display h1">Terms</h1>
      <p className="notice">Draft for owner and legal review. Not final terms.</p>
      <p>Brand Battles is a strategy game. Outcomes are simulated and simplified for learning and play. They are not financial, legal or business advice and are not forecasts for any real company.</p>
      <p>Companies in the current battle are fictional. Any resemblance to real brands is unintended, and no affiliation or endorsement is implied. There are no cash prizes or gambling mechanics.</p>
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
