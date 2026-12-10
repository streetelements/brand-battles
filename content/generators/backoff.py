"""Lower a side's first-stage Executive overhead in 1500 bp steps until standalone informed play stays at or under 3.4%
insolvent and full-campaign careful play under 5%. Usage: python3 backoff.py BB046:hbo ..."""
import json, os, re, subprocess, sys
G = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(G, '..', '..')
def sh(c): return subprocess.run(f'cd {ROOT} && {c}', shell=True, capture_output=True, text=True).stdout
for arg in sys.argv[1:]:
    cid, side = arg.split(':'); bp = os.path.join(G, 'balance', f'side-{cid.lower()}.json'); b = json.load(open(bp))
    slug = sorted(k for k in b['sides'] if '-s01-' in k)[0]
    while True:
        v = b['sides'][slug][side]
        subprocess.run(['python3', os.path.join(G, 'tune_side.py'), json.dumps(b['sides'])], check=True)
        sh(f'SLUG={slug} npx tsx scripts/calibrate-objectives.ts 600 --write')
        ex = sh(f'SLUG={slug} npx tsx scripts/exec-check.ts executive 60')
        inf = float(re.search(rf'executive {re.escape(side)} informed: insolvent ([\d.]+)%', ex).group(1))
        ch = sh(f'CAMPAIGN={cid} SIDE={side} VALUES={v} SPEND=80 CARE=40 npx tsx scripts/chain-tune.ts')
        m = re.search(r'spender ([\d.]+)% careful ([\d.]+)%', ch); sp, ca = float(m.group(1)), float(m.group(2))
        print(cid, side, v, f'informed {inf}% spender {sp}% careful {ca}%', flush=True)
        if inf <= 3.4 and ca < 5: break
        if v - 1500 < 10000: print(cid, side, 'floor reached', flush=True); break
        b['sides'][slug][side] = v - 1500; b.setdefault('chainTuned', {})[f'{slug}:{side}'] = v - 1500
        json.dump(b, open(bp, 'w'), indent=1)
