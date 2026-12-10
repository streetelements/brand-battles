"""Raise a company's first-stage Executive overhead until reckless play fails most full campaigns, keeping careful play safe.
Usage: python3 chaintune.py BB041:death-row BB042:wwf ...  Writes the chosen value into the S01 scenario and balance/side-*.json."""
import json, os, re, subprocess, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def s01(cid):
    d = json.load(open(os.path.join(ROOT, 'content', 'campaigns', f'{cid}.json')))
    return sorted(d['scenarios'], key=lambda x: x['order'])[0]['slug']
for arg in sys.argv[1:]:
    cid, side = arg.split(':')
    slug = s01(cid); p = os.path.join(ROOT, 'content', 'scenarios', slug + '.json'); sc = json.load(open(p))
    e = sc['difficultyProfiles']['executive']; cur = (e.get('sideFixedCostBp') or {}).get(side, e['fixedCostBp'])
    vals = list(range(cur + 1500, 25001, 1500))
    out = subprocess.run(f"cd {ROOT} && CAMPAIGN={cid} SIDE={side} VALUES={','.join(map(str, vals))} SPEND=60 CARE=20 npx tsx scripts/chain-tune.ts", shell=True, capture_output=True, text=True).stdout
    best, bsp = cur, None
    for line in out.splitlines():
        m = re.search(r' (\d+): spender ([\d.]+)% careful ([\d.]+)%', line)
        if not m: continue
        v, sp, ca = int(m.group(1)), float(m.group(2)), float(m.group(3))
        if ca > 0: break
        if sp > 0: best, bsp = v, sp
    if bsp is None: print(cid, side, 'no improvement', out.strip().splitlines()[-1:] if out.strip() else ''); continue
    e.setdefault('sideFixedCostBp', {})[side] = best
    json.dump(sc, open(p, 'w'), indent=2, ensure_ascii=False)
    bp = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'balance', f'side-{cid.lower()}.json')
    if os.path.exists(bp):
        b = json.load(open(bp)); b['sides'].setdefault(slug, {})[side] = best; b.setdefault('chainTuned', {})[f'{slug}:{side}'] = best
        json.dump(b, open(bp, 'w'), indent=1)
    print(cid, side, cur, '->', best, f'spender {bsp}%', flush=True)
