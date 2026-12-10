import type { ReactNode } from 'react';
import { useScenarios, type GateState } from '../lib/content';

export function ContentStatus({ state }: { state: GateState }) {
  if (state === 'error') return (
    <div className="wrap page"><p className="notice notice-warn" role="alert">This battle could not load. Check your connection, then reload the page.</p></div>
  );
  return <div className="wrap page"><p className="muted" role="status" aria-live="polite">Loading battle…</p></div>;
}

/** Renders children only once the named scenarios are loaded, so code inside can read them synchronously. */
export function ContentGate({ slugs, children }: { slugs: string[]; children: () => ReactNode }) {
  const state = useScenarios(slugs);
  return state === 'ready' ? <>{children()}</> : <ContentStatus state={state} />;
}
