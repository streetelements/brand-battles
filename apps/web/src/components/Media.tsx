/**
 * Real footage and further reading. Clips play inside the game, after the player has decided the
 * round they belong to (same rule as the written record). Nothing loads from YouTube until the
 * player presses play, and then only YouTube's privacy-enhanced player. Long videos and books
 * open on their own sites as a deeper dive.
 */
import { useState } from 'react';
import type { CampaignMedia, MediaBook, MediaVideo } from '@bb/schema';
import { getMedia, SHELF } from '../lib/content';
import { setTheme, sfx } from '../lib/audio';
import { Icon } from './Art';

const KIND: Record<MediaVideo['kind'], string> = { news: 'News footage', commercial: 'Original commercial', documentary: 'Documentary', explainer: 'Explainer', interview: 'Interview' };
const watchUrl = (v: MediaVideo) => `https://www.youtube.com/watch?v=${v.youtubeId}${v.startSec ? `&t=${v.startSec}s` : ''}`;

export function mediaFor(campaignId: string | undefined): CampaignMedia | undefined {
  return campaignId ? getMedia(campaignId) : undefined;
}
export function clipsFor(campaignId: string | undefined, scenarioId: string | undefined, roundId: string) {
  return mediaFor(campaignId)?.clips.filter((c) => c.scenarioId === scenarioId && c.roundId === roundId) ?? [];
}

/** Archive footage, played in place. */
export function ClipCard({ clip }: { clip: MediaVideo }) {
  const [playing, setPlaying] = useState(false);
  const params = new URLSearchParams({ autoplay: '1', rel: '0', modestbranding: '1', playsinline: '1' });
  if (clip.startSec) params.set('start', String(clip.startSec));
  if (clip.endSec) params.set('end', String(clip.endSec));
  const play = () => {
    sfx('reveal');
    setTheme(null); // let the footage be heard; the next screen brings the music back
    setPlaying(true);
  };
  return (
    <figure className="clip">
      <div className="clip-screen">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${clip.youtubeId}?${params}`}
            title={`${clip.title} (video)`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
          />
        ) : (
          <button type="button" className="clip-play" onClick={play} data-sfx="none" aria-label={`Play archive footage: ${clip.title}, ${clip.year}`}>
            <span className="clip-rec" aria-hidden="true">● Archive</span>
            <span className="clip-year" aria-hidden="true">{clip.year}</span>
            <span className="clip-btn" aria-hidden="true"><Icon name="play" /></span>
            <span className="clip-title" aria-hidden="true">{clip.title}</span>
          </button>
        )}
      </div>
      <figcaption className="small">
        <strong>{KIND[clip.kind]}.</strong> {clip.note}{' '}
        <span className="muted">
          {clip.official ? `From ${clip.channel} on YouTube.` : `Uploaded to YouTube by ${clip.channel}, not by the company or broadcaster.`}{' '}
          Plays from YouTube when you press play. <a href={watchUrl(clip)} target="_blank" rel="noreferrer">Open on YouTube</a>
        </span>
      </figcaption>
    </figure>
  );
}

/** Bookshop.org affiliate (Street Elements Bookshelf). Public link ID, not a secret. */
export const BOOKSHOP_AFFILIATE_ID = '133044';
export const bookshopUrl = (isbn13: string) => `https://bookshop.org/a/${BOOKSHOP_AFFILIATE_ID}/${isbn13}`;

function BookItem({ b }: { b: MediaBook }) {
  return (
    <li className="book">
      <span className="book-spine" aria-hidden="true" />
      <div className="stack" style={{ ['--s' as string]: '4px' }}>
        <strong>{b.title}</strong>
        <span className="small muted">{b.authors.join(' and ')} · {b.publisher}, {b.year}</span>
        <span className="small">{b.note}</span>
        <span className="row small" style={{ gap: 14 }}>
          {b.bookshopVerifiedOn && <a href={bookshopUrl(b.isbn13)} target="_blank" rel="noreferrer sponsored">Buy at Bookshop.org</a>}
          <a href={`https://search.worldcat.org/search?q=bn:${b.isbn13}`} target="_blank" rel="noreferrer">Find it at a library</a>
        </span>
      </div>
    </li>
  );
}

/** Long-form videos and books, for after the battle. Not shown before play: titles can give away the ending.
 * Every battle ends with the rivalry's own books (when any checked out) and the Strategy Shelf. */
export function DeeperDive({ campaignId, heading = 'Go deeper' }: { campaignId: string | undefined; heading?: string }) {
  const m = mediaFor(campaignId);
  const videos = m ? [...m.videos, ...m.clips] : [];
  const books = m?.books ?? [];
  const shelf = SHELF.books;
  const affiliate = shelf.length > 0 || books.some((b) => b.bookshopVerifiedOn);
  const checked = [...videos, ...books, ...shelf].map((x) => x.verifiedOn).sort().at(-1);
  return (
    <section className="panel stack deeper" aria-labelledby="deeper-h">
      <div className="panel-head" style={{ marginBottom: 0 }}><Icon name="book" /><h2 id="deeper-h" className="title">{heading}</h2><span className="aside">{m ? 'Real footage and books about this rivalry, plus the Strategy Shelf' : 'The Strategy Shelf'}</span></div>
      {videos.length > 0 && (
        <div className="stack" style={{ ['--s' as string]: '8px' }}>
          <h3 className="small" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Watch</h3>
          <ul className="deeper-list">
            {videos.map((v) => (
              <li key={v.id}>
                <a href={watchUrl(v)} target="_blank" rel="noreferrer"><strong>{v.title}</strong></a>
                <span className="small muted"> · {KIND[v.kind]}, {v.year} · {v.channel}{v.minutes ? ` · ${v.minutes} min` : ''}</span>
                <div className="small">{v.note}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {books.length > 0 && (
        <div className="stack" style={{ ['--s' as string]: '8px' }}>
          <h3 className="small" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Read about this rivalry</h3>
          <ul className="books">{books.map((b) => <BookItem key={b.id} b={b} />)}</ul>
        </div>
      )}
      {shelf.length > 0 && (
        <details open className="stack shelf" style={{ ['--s' as string]: '8px' }}>
          <summary className="small" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer', fontWeight: 700 }}>Strategy Shelf: {shelf.length} classics on winning a market</summary>
          <ul className="books">{shelf.map((b) => <BookItem key={b.id} b={b} />)}</ul>
        </details>
      )}
      <p className="tiny muted" style={{ margin: 0 }}>Links open other sites. {affiliate && 'Bookshop.org links are affiliate links: if you buy, we may earn a small commission, and a matching share supports independent bookstores. Library links and videos earn nothing. '}Battling Brands is not affiliated with the companies, broadcasters, authors or publishers. Videos and books were checked to exist on {checked}.</p>
    </section>
  );
}
