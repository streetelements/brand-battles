/** Leaderboard UI. Renders nothing unless the build has an API configured (VITE_API_URL). */
import { useEffect, useState } from 'react';
import type { LoadedGame } from '../lib/game';
import {
  apiMessage, cohortFor, deleteOnline, exportOnline, fetchRankings, joinOnline, onlineEnabled, onlinePlayer, postRun, rankable,
  refreshAlias, rerollAlias, type PostResult, type Rankings,
} from '../lib/api';
import { Icon } from './Art';

export function RankingsTable({ cohort, refreshKey = 0, label }: { cohort: string; refreshKey?: number; label: string }) {
  const [data, setData] = useState<Rankings | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    setErr(null);
    fetchRankings(cohort).then((d) => live && setData(d)).catch((e) => live && setErr(apiMessage(e)));
    return () => { live = false; };
  }, [cohort, refreshKey]);
  if (err) return <p className="small muted">{err}</p>;
  if (!data) return <p className="small muted">Loading the leaderboard…</p>;
  if (!data.rows.length) return <p className="small muted">No ranked runs yet. Be the first.</p>;
  return (
    <div className="stack" style={{ ['--s' as string]: '6px' }}>
      <table className="ranks">
        <caption className="sr-only">{label}</caption>
        <thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" className="num">Score</th></tr></thead>
        <tbody>
          {data.rows.map((r) => (
            <tr key={r.rank} className={r.you ? 'you' : undefined}><td>{r.rank}</td><td>{r.alias}{r.you && <span className="tiny"> (you)</span>}</td><td className="num">{r.score}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="tiny muted" style={{ margin: 0 }}>
        {data.players} {data.players === 1 ? 'player' : 'players'} ranked.{data.you && !data.rows.some((r) => r.you) ? ` You are #${data.you.rank} with ${data.you.score}.` : ''} Scores are checked by replaying every move on the server.
      </p>
    </div>
  );
}

/** Post a finished standalone or daily run. Joining is explicit; the public name is generated. */
export function OnlineScore({ g }: { g: LoadedGame }) {
  const [player, setPlayer] = useState(onlinePlayer());
  const [res, setRes] = useState<PostResult | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [bump, setBump] = useState(0);
  if (!onlineEnabled() || !rankable(g.saved)) return null;
  const cohort = cohortFor(g.saved, g.scenario.slug);
  const post = async () => {
    setBusy(true); setMsg(null);
    try {
      if (!onlinePlayer()) setPlayer(await joinOnline());
      const r = await postRun(g.saved, g.scenario.slug);
      setRes(r); setBump((n) => n + 1);
    } catch (e) { setMsg(apiMessage(e)); } finally { setBusy(false); }
  };
  return (
    <section className="panel stack leaderboard" aria-labelledby="lb-h">
      <div className="panel-head"><Icon name="trophy" /><h2 id="lb-h" className="title">Leaderboard</h2>{player && <span className="aside">{player.alias}</span>}</div>
      <p className="small muted" style={{ margin: 0 }}>Same battle, same side, same difficulty{g.saved.dailyDate ? ', same day' : ''}. {g.saved.dailyDate ? 'Only your first finished daily run counts.' : 'Your best run counts.'}</p>
      {!res && (
        <div className="stack" style={{ ['--s' as string]: '6px' }}>
          {!player && <p className="small" style={{ margin: 0 }}>Posting gives you a random public name like "Neon Strategist 42". No email, no sign-up, nothing personal.</p>}
          <button type="button" className="btn btn-primary" onClick={post} disabled={busy}>{busy ? 'Posting…' : player ? 'Post my score' : 'Join and post my score'}</button>
        </div>
      )}
      {res && <p role="status" className="small" style={{ margin: 0 }}>{res.counted ? `Ranked #${res.rank} of ${res.players} with ${res.score}.` : `Not counted: your ${g.saved.dailyDate ? 'first run today' : 'best run'} (${res.entryScore}) stands at #${res.rank} of ${res.players}.`}</p>}
      {msg && <p role="status" className="small" style={{ margin: 0 }}>{msg}</p>}
      <RankingsTable cohort={cohort} refreshKey={bump} label={`Leaderboard for ${g.scenario.title}`} />
    </section>
  );
}

/** Settings: public name, reroll, export and delete server data. */
export function OnlineSettings() {
  const [player, setPlayer] = useState(onlinePlayer());
  const [left, setLeft] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { if (player) refreshAlias().then((r) => { setLeft(r.rerollsLeft); setPlayer(onlinePlayer()); }).catch(() => undefined); }, []);
  if (!onlineEnabled()) return null;
  const act = async (f: () => Promise<void>) => { setMsg(null); try { await f(); } catch (e) { setMsg(apiMessage(e)); } };
  return (
    <section className="panel stack" aria-labelledby="online-h">
      <div className="panel-head"><Icon name="users" /><h2 id="online-h" className="title">Leaderboards</h2></div>
      {!player ? (
        <p className="small" style={{ margin: 0 }}>You have not joined the leaderboards. You can join from any finished battle. Nothing is sent until you post a score.</p>
      ) : (
        <>
          <p style={{ margin: 0 }}>Your public name: <strong>{player.alias}</strong></p>
          <p className="small muted" style={{ margin: 0 }}>The server stores this name, a scrambled copy of your access key and your posted runs. Clearing this browser's data removes your access, so export first if you care about your runs.</p>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" disabled={left === 0} onClick={() => act(async () => { const r = await rerollAlias(); setPlayer(onlinePlayer()); setLeft(r.rerollsLeft); })}>New name{left !== null ? ` (${left} left)` : ''}</button>
            <button type="button" className="btn btn-ghost" onClick={() => act(async () => {
              const data = await exportOnline();
              const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
              a.download = 'battling-brands-leaderboard-data.json'; a.click(); URL.revokeObjectURL(a.href);
            })}>Export my runs</button>
            <button type="button" className="btn btn-ghost" onClick={() => act(async () => { await deleteOnline(); setPlayer(null); setMsg('Deleted from the leaderboards.'); })}>Delete my leaderboard data</button>
          </div>
        </>
      )}
      {msg && <p role="status" className="small" style={{ margin: 0 }}>{msg}</p>}
    </section>
  );
}
