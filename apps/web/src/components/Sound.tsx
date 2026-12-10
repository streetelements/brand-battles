import { useEffect, useState } from 'react';
import { audioSettings, currentThemeName, saveAudio, setTheme, sfx, unlockAudio, type Theme } from '../lib/audio';
import { Icon } from './Art';

function useAudioState() {
  const [a, setA] = useState(audioSettings);
  useEffect(() => {
    const on = () => setA(audioSettings());
    window.addEventListener('bb-audio', on);
    return () => window.removeEventListener('bb-audio', on);
  }, []);
  return a;
}

/** Header speaker button. Sound starts muted; the first press is the gesture browsers need to allow audio. */
export function SoundToggle() {
  const a = useAudioState();
  const toggle = () => {
    unlockAudio();
    saveAudio({ on: !a.on });
    if (!a.on) sfx('unlock');
  };
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-pressed={a.on} aria-label={a.on ? 'Sound on. Turn sound off' : 'Sound off. Turn sound and music on'} title={a.on ? 'Sound on' : 'Sound off'} data-sfx="none">
      <Icon name={a.on ? 'sound' : 'mute'} />
    </button>
  );
}

/** Text captions for sound cues and the music playing, for players who can't hear them. */
export function SoundCaptions() {
  const a = useAudioState();
  const [cue, setCue] = useState<{ text: string; n: number } | null>(null);
  const [music, setMusic] = useState<string | null>(null);
  useEffect(() => {
    let n = 0, t: number | undefined;
    const onCue = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      n += 1; setCue({ text, n });
      window.clearTimeout(t); t = window.setTimeout(() => setCue(null), 1800);
    };
    // The track name shows for a few seconds when the music changes, then gets out of the way.
    let last: string | null = null, mt: number | undefined;
    const onAudio = () => {
      const name = currentThemeName();
      if (name === last) return;
      last = name; setMusic(name);
      window.clearTimeout(mt); mt = window.setTimeout(() => setMusic(null), 3500);
    };
    onAudio();
    window.addEventListener('bb-caption', onCue);
    window.addEventListener('bb-audio', onAudio);
    return () => { window.removeEventListener('bb-caption', onCue); window.removeEventListener('bb-audio', onAudio); window.clearTimeout(t); window.clearTimeout(mt); };
  }, []);
  if (!a.on || !a.captions) return null;
  // Decorative: every cue accompanies on-screen text, so screen readers don't need a second announcement.
  return (
    <div className="sound-captions" aria-hidden="true">
      {music && a.music > 0 && <span className="cap cap-music">♪ {music}</span>}
      {cue && <span key={cue.n} className="cap">[{cue.text}]</span>}
    </div>
  );
}

/** Picks the music for the page; session pages set their own (with the round's intensity). */
export function useMusic(next: Theme | undefined, level = 0) {
  useEffect(() => { if (next !== undefined) setTheme(next, level); }, [next, level]);
}

/** A soft click for buttons and button-styled links, unless they play their own sound (data-sfx="none"). */
export function useClickSounds() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('button, a.btn, a.icon-btn, .bottomnav a, .navlinks a');
      if (el && !el.closest('[data-sfx="none"]') && !(el as HTMLButtonElement).disabled) sfx('tap');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
}

export function Music({ theme, level = 0 }: { theme: Theme; level?: number }) { useMusic(theme, level); return null; }

/** Settings page controls: master switch, volumes, captions and a test button. */
export function SoundSettings() {
  const a = useAudioState();
  const set = (patch: Parameters<typeof saveAudio>[0]) => { unlockAudio(); saveAudio(patch); };
  return (
    <fieldset>
      <legend>Sound and music</legend>
      <div className="stack" style={{ ['--s' as string]: '14px' }}>
        <label className="row" style={{ gap: 10 }}>
          <input type="checkbox" checked={a.on} onChange={(e) => { set({ on: e.target.checked }); if (e.target.checked) sfx('unlock'); }} />
          <span><strong>Play sound effects and music</strong><span className="small muted" style={{ display: 'block' }}>Off until you turn it on. Everything is synthesized in your browser; nothing is downloaded.</span></span>
        </label>
        <label className="stack" style={{ ['--s' as string]: '4px' }}>
          <span>Music volume: {a.music}%</span>
          <input type="range" min={0} max={100} step={5} value={a.music} disabled={!a.on} onChange={(e) => set({ music: Number(e.target.value) })} />
        </label>
        <label className="stack" style={{ ['--s' as string]: '4px' }}>
          <span>Sound effects volume: {a.sfx}%</span>
          <input type="range" min={0} max={100} step={5} value={a.sfx} disabled={!a.on} onChange={(e) => set({ sfx: Number(e.target.value) })} onPointerUp={() => sfx('gain')} onKeyUp={() => sfx('select')} />
        </label>
        <label className="row" style={{ gap: 10 }}>
          <input type="checkbox" checked={a.captions} onChange={(e) => set({ captions: e.target.checked })} />
          <span>Show sound captions (a short text label for each sound and the music playing)</span>
        </label>
        <div className="row"><button type="button" className="btn btn-secondary" disabled={!a.on} onClick={() => sfx('victory')} data-sfx="none">Play a test sound</button></div>
        <p className="small muted" style={{ margin: 0 }}>Sound never carries information you can't also read on screen. On supporting phones, locking a decision gives a short vibration while sound is on.</p>
      </div>
    </fieldset>
  );
}
