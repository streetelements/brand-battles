import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '@bb/content';
import { INDUSTRY_PROP, LEGACY_INDUSTRY } from '../../apps/web/src/components/productMap';

describe('product art', () => {
  it('every scenario industry has product art related to what the companies sell', () => {
    const missing = [...new Set(SCENARIOS.map((s) => s.industry.toLowerCase()))].filter((i) => !INDUSTRY_PROP[i] && !LEGACY_INDUSTRY.includes(i));
    expect(missing).toEqual([]);
  });
});
