import { describe, expect, it } from 'vitest';
import { getScenario } from '@bb/content';
import { applyTurn, availableOptions, createSession, scoreSession } from '@bb/engine';
import { buildPersonal, cleanName, PERSONAL_TEMPLATES } from '../../apps/web/src/lib/personal';

describe('personal mode', () => {
  for (const t of PERSONAL_TEMPLATES) {
    it(`${t.slug}: renames both companies everywhere, keeps ids, and plays to the end`, () => {
      const base = getScenario(t.slug)!;
      const s = buildPersonal({ id: 'abc123', template: t.slug, brand: 'Corner Store', rival: 'Big Box Co', createdAt: '' }, base);
      expect(s.mode).toBe('personal');
      expect(s.id).toBe('personal-abc123');
      expect(s.formats).not.toContain('daily');
      const [a, b] = base.companies.filter((c) => c.playable);
      const text = JSON.stringify({ ...s, companies: s.companies.map(({ id: _i, ...c }) => c) });
      expect(text).not.toContain(a!.name);
      expect(text).not.toContain(b!.name);
      expect(text).toContain('Corner Store');
      expect(s.companies.map((c) => c.id)).toEqual(base.companies.map((c) => c.id));
      let st = createSession(s, { seed: 'p', side: a!.id, difficulty: 'competitor', format: 'quick' });
      while (st.status === 'active') st = applyTurn(s, st, availableOptions(s, st).filter((v) => v.affordable)[0]!.option.id).state;
      expect(scoreSession(s, st).score).toBeGreaterThanOrEqual(0);
    });
  }
  it('cleans names', () => {
    expect(cleanName('  <b>Joe\'s   Tacos</b> ')).toBe("bJoe's Tacosb");
    expect(cleanName('x'.repeat(50))).toHaveLength(32);
  });
});
