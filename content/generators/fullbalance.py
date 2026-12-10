"""Full balance pipeline for new campaigns: calibrate objectives, per-side Executive tuning (sidetune), then
full-campaign tuning (chaintune) and safety backoff for any side whose reckless play rarely fails.
Usage: python3 fullbalance.py BB056 BB057 ..."""
import json, os, re, subprocess, sys
G = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(G, '..', '..')
def sh(c): return subprocess.run(f'cd {ROOT} && {c}', shell=True, capture_output=True, text=True).stdout
for cid in sys.argv[1:]:
    c = cid.lower()
    slugs = sorted(f[:-5] for f in os.listdir(os.path.join(ROOT, 'content', 'scenarios')) if f.startswith(c + '-s0'))
    for s in slugs: sh(f'SLUG={s} npx tsx scripts/calibrate-objectives.ts 600 --write')
    out = subprocess.run(['python3', os.path.join(G, 'sidetune.py'), c, '60'], capture_output=True, text=True).stdout
    open(f'/tmp/st-{c}.log', 'w').write(out)
    sides = [x['id'] for x in json.load(open(os.path.join(ROOT, 'content', 'scenarios', slugs[0] + '.json')))['companies'] if x['playable']]
    b = json.load(open(os.path.join(G, 'balance', f'side-{c}.json')))
    weak = []
    for side in sides:
        v = b['sides'][slugs[0]][side]
        r = sh(f'CAMPAIGN={cid} SIDE={side} VALUES={v} SPEND=60 CARE=20 npx tsx scripts/chain-tune.ts')
        m = re.search(r'spender ([\d.]+)%', r)
        if m and float(m.group(1)) < 50: weak.append(f'{cid}:{side}')
    if weak: subprocess.run(['python3', os.path.join(G, 'chaintune.py')] + weak)
    subprocess.run(['python3', os.path.join(G, 'backoff.py')] + [f'{cid}:{x}' for x in sides])
    b = json.load(open(os.path.join(G, 'balance', f'side-{c}.json')))
    subprocess.run(['python3', os.path.join(G, 'tune_side.py'), json.dumps(b['sides'])], check=True)
    sh(f'SLUG={slugs[0]} npx tsx scripts/calibrate-objectives.ts 600 --write')
    print('###', cid, flush=True)
    print(sh(f'CAMPAIGN={cid} npx tsx scripts/campaign-chain.ts 160 | grep -E "executive.*(careful|big)"'), flush=True)
