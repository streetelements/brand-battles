import { getSettings } from './storage';

export function prefersReducedMotion(): boolean {
  const s = getSettings().motion;
  if (s === 'reduced') return true;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function applyMotionClass() {
  document.documentElement.classList.toggle('reduce-motion', getSettings().motion === 'reduced');
}
