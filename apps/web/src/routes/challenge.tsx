import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArenaBackdrop, HeroTitle, Icon } from '../components/Art';
import { ContentGate } from '../components/ContentGate';
import { catalogEntry, getScenario } from '../lib/content';
import { decodeChallenge, verifiedChallengeScore, type Challenge } from '../lib/challenge';
import { companyName, startSession } from '../lib/game';

export function ChallengePage() {
  const { code = '' } = useParams();
  const c = decodeChallenge(code);
  const entry = c ? catalogEntry(c.slug) : undefined;
  if (!c || !entry) {
    return (
      <div className="wrap page stack">
        <h1 className="display h2">This challenge link doesn&apos;t work</h1>
        <p className="lede">It may have been cut off when it was copied, or the battle is no longer in the game.</p>
        <div className="row"><Link className="btn btn-primary" to="/battles">Pick a battle</Link></div>
      </div>
    );
  }
  return <ContentGate slugs={[c.slug]}>{() => <ChallengeInner c={c} />}</ContentGate>;
}

function ChallengeInner({ c }: { c: Challenge }) {
  const nav = useNavigate();
  const s = getScenario(c.slug)!;
  const v = verifiedChallengeScore(s, c);
  const side = companyName(s, c.setup.side);
  const accept = () => {
    if (!v) return;
    const n = startSession(s, { ...c.setup }, { challenge: { from: c.from, score: v.score } });
    if (n) nav(`/session/${n.id}/brief`);
  };
  return (
    <>
      <section className="hero-band">
        <ArenaBackdrop variant="short" />
        <div className="wrap hero-band-inner" style={{ paddingBottom: 24 }}>
          <HeroTitle kicker="Challenge" line1={`${c.from} says:`} line2="Beat my score" sub={`${s.title}, playing ${side} on ${s.difficultyProfiles[c.setup.difficulty]!.label}. Same market, same rival moves, same luck.`} />
        </div>
      </section>
      <div className="wrap page stack" style={{ ['--s' as string]: '20px', maxWidth: 760 }}>
        {v ? (
          <section className="panel stack challenge-card" aria-labelledby="ch-score">
            <p className="small muted" style={{ margin: 0 }}>Score to beat</p>
            <p id="ch-score" className="score-big" style={{ margin: 0 }}>{v.score}</p>
            <p style={{ margin: 0 }}>{c.from} {v.status === 'insolvent' ? 'ran out of cash' : 'finished'} as {side}. This score comes from replaying their choices in the game, not from the link.</p>
            <div className="row"><button type="button" className="btn btn-primary btn-xl" onClick={accept}><Icon name="gamepad" />Accept the challenge</button></div>
          </section>
        ) : (
          <p className="notice notice-warn" role="alert">This challenge was made on an older version of the battle, or its moves don&apos;t replay, so the score can&apos;t be checked. You can still play the battle fresh. <Link to={`/battles/${s.slug}/setup`}>Play {s.title}</Link></p>
        )}
        <p className="small muted">Challenge links carry only the battle, the settings and your friend&apos;s moves. Nothing is uploaded, and no account is needed.</p>
      </div>
    </>
  );
}
