/** Personal mode: your business and a rival you name, in a fictional industry template. Local only. */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Difficulty } from '@bb/schema';
import { ContentGate } from '../components/ContentGate';
import { Icon } from '../components/Art';
import { getScenario, registerScenario } from '../lib/content';
import { startSession } from '../lib/game';
import { getProfile, newId } from '../lib/storage';
import { buildPersonal, cleanName, deletePersonal, listPersonal, PERSONAL_TEMPLATES, savePersonal, type PersonalSpec } from '../lib/personal';
import { DIFF_META } from './public';

export function PersonalPage() {
  return <ContentGate slugs={PERSONAL_TEMPLATES.map((t) => t.slug)}>{() => <PersonalInner />}</ContentGate>;
}

function PersonalInner() {
  const nav = useNavigate();
  const [brand, setBrand] = useState(getProfile()?.company ?? '');
  const [rival, setRival] = useState('');
  const [template, setTemplate] = useState<PersonalSpec['template']>('fizz-frontier');
  const [difficulty, setDifficulty] = useState<Difficulty>('competitor');
  const [saved, setSaved] = useState(listPersonal());
  const [error, setError] = useState<string | null>(null);

  const start = (spec: PersonalSpec) => {
    const base = getScenario(spec.template);
    if (!base) { setError('That template could not load. Reload and try again.'); return; }
    const s = buildPersonal(spec, base);
    registerScenario(s);
    const side = s.companies.find((c) => c.playable)!.id;
    const created = startSession(s, { side, difficulty, format: 'quick' });
    if (!created) { setError('Your browser blocked saving. Free up storage or leave private browsing, then try again.'); return; }
    nav(`/session/${created.id}/brief`);
  };
  const create = () => {
    const b = cleanName(brand), r = cleanName(rival);
    if (!b) { setError('Enter your business name.'); return; }
    if (!r) { setError('Name a rival. It can be a real competitor or a made-up one.'); return; }
    if (b.toLowerCase() === r.toLowerCase()) { setError('Your business and the rival need different names.'); return; }
    const spec: PersonalSpec = { id: newId().slice(0, 12).toLowerCase().replace(/[^a-z0-9]/g, 'x'), template, brand: b, rival: r, createdAt: new Date().toISOString() };
    savePersonal(spec);
    setSaved(listPersonal());
    start(spec);
  };

  return (
    <div className="wrap page stack" style={{ ['--s' as string]: '22px', maxWidth: 900 }}>
      <h1 className="display h1">Personal mode</h1>
      <p className="lede" style={{ margin: 0 }}>Put your business in the arena. Name it, name your rival, pick the market that fits, and play it out.</p>
      <p className="notice" style={{ margin: 0 }}>Stays in this browser. Personal battles are never sent to a server or posted to leaderboards. The numbers come from a simplified template, so treat it as practice thinking, not a forecast for your business.</p>

      <section className="panel stack" aria-labelledby="pm-h">
        <h2 id="pm-h" className="title" style={{ margin: 0 }}>Set up your battle</h2>
        <div className="grid-2">
          <label className="field stack" style={{ ['--s' as string]: '6px' }}>
            <span style={{ fontWeight: 800 }}>Your business</span>
            <input className="input" value={brand} maxLength={32} onChange={(e) => setBrand(e.target.value)} placeholder="Street Elements" autoComplete="organization" />
          </label>
          <label className="field stack" style={{ ['--s' as string]: '6px' }}>
            <span style={{ fontWeight: 800 }}>Your rival</span>
            <input className="input" value={rival} maxLength={32} onChange={(e) => setRival(e.target.value)} placeholder="The shop across town" autoComplete="off" />
          </label>
        </div>
        <div className="label" id="tpl-l" style={{ fontWeight: 800, fontSize: 14 }}>Which market fits?</div>
        <div className="diff-grid fmt-grid" role="group" aria-labelledby="tpl-l">
          {PERSONAL_TEMPLATES.map((t) => (
            <button key={t.slug} type="button" className="diff-btn" aria-pressed={template === t.slug} onClick={() => setTemplate(t.slug)}>
              <Icon name={t.slug === 'spin-cycle' ? 'home' : t.slug === 'heat-check' ? 'bolt' : 'star'} /><strong>{t.label}</strong><span>For {t.example}</span>
            </button>
          ))}
        </div>
        <div className="label" id="pdiff-l" style={{ fontWeight: 800, fontSize: 14 }}>Difficulty</div>
        <div className="diff-grid" role="group" aria-labelledby="pdiff-l">
          {(['explorer', 'competitor', 'executive', 'legend'] as const).map((d) => (
            <button key={d} type="button" className="diff-btn" aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}>
              <Icon name={DIFF_META[d].icon} /><strong>{d[0]!.toUpperCase() + d.slice(1)}</strong><span>{DIFF_META[d].hint}</span>
            </button>
          ))}
        </div>
        {error && <p className="notice notice-warn" role="alert" style={{ margin: 0 }}>{error}</p>}
        <div className="row"><button type="button" className="btn btn-primary" onClick={create}><Icon name="play" />Start my battle</button></div>
      </section>

      {saved.length > 0 && (
        <section className="panel stack" aria-labelledby="pm-saved">
          <h2 id="pm-saved" className="title" style={{ margin: 0 }}>Your battles</h2>
          <ul className="stack" style={{ listStyle: 'none', padding: 0, margin: 0, ['--s' as string]: '10px' }}>
            {saved.map((sp) => (
              <li key={sp.id} className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <span><strong>{sp.brand}</strong> vs. {sp.rival} <span className="small muted">({PERSONAL_TEMPLATES.find((t) => t.slug === sp.template)?.label})</span></span>
                <span className="row" style={{ gap: 8 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => start(sp)}>Play again</button>
                  <button type="button" className="btn btn-ghost" onClick={() => { deletePersonal(sp.id); setSaved(listPersonal()); }}>Remove</button>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="small muted" style={{ margin: 0 }}>Want to learn from real rivalries instead? <Link to="/battles?kind=real">Play a historic battle</Link>.</p>
    </div>
  );
}
