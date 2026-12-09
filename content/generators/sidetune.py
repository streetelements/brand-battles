"""Per-side Executive tuning. Start each side at the scenario's tuned value; each pass: informed>3.4% -> -1500; spender<50% and informed<=3.4 -> +1500. Caps: S01 17500, others 24000; floor 10000."""
import json,subprocess,sys,re,glob,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
ROOT='/home/claude/brand-battles/'
cid=sys.argv[1].lower(); N=sys.argv[2] if len(sys.argv)>2 else '24'
slugs=[os.path.basename(f)[:-5] for f in sorted(glob.glob(ROOT+f'content/scenarios/{cid}-s0*.json'))]
def side_ids(s): return [c['id'] for c in json.load(open(ROOT+f'content/scenarios/{s}.json'))['companies'] if c['playable']]
def cur(s):
    e=json.load(open(ROOT+f'content/scenarios/{s}.json'))['difficultyProfiles']['executive']
    return {k:e.get('sideFixedCostBp',{}).get(k,e['fixedCostBp']) for k in side_ids(s)}
st={s:cur(s) for s in slugs}
def apply(m): subprocess.run(['python3',os.path.join(os.path.dirname(os.path.abspath(__file__)),'tune_side.py'),json.dumps(m)],check=True)
def calib(s): subprocess.run(f'cd {ROOT} && SLUG={s} npx tsx scripts/calibrate-objectives.ts 600 --write',shell=True,capture_output=True)
def check(ss):
    ps={s:subprocess.Popen(f'cd {ROOT} && SLUG={s} npx tsx scripts/exec-check.ts executive {N}',shell=True,stdout=subprocess.PIPE,text=True) for s in ss}
    return {s:p.communicate()[0] for s,p in ps.items()}
def per_side(t,side,kind): m=re.search(rf'executive {re.escape(side)} {kind}: insolvent ([\d.]+)%',t); return float(m.group(1)) if m else None
todo=list(slugs); rep={}; bad={s:{} for s in slugs}
for it in range(6):
    apply({s:st[s] for s in todo}); out=check(todo); nxt=[]
    for s,t in out.items():
        rep[s]=t; cap=17500 if '-s01-' in s else 24000; changed=False
        for side in st[s]:
            inf=per_side(t,side,'informed'); sp=per_side(t,side,'big spender')
            if inf is None: continue
            if inf>3.4 and st[s][side]>10000:
                bad[s][side]=min(bad[s].get(side,99999),st[s][side]); st[s][side]-=1500; changed=True
            elif sp is not None and sp<50 and inf<=3.4 and st[s][side]+1500<=cap and st[s][side]+1500<bad[s].get(side,99999): st[s][side]+=1500; changed=True
        print('PASS',it,s,st[s],[(sd,per_side(t,sd,'informed'),per_side(t,sd,'big spender')) for sd in st[s]],flush=True)
        if changed: nxt.append(s)
    todo=nxt
    if not todo: break
apply(st)
for s in slugs: calib(s)
rep=check(slugs)
json.dump({"sides":st,"report":rep},open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'balance',f'side-{cid}.json'),'w'),indent=1)
for s in slugs: print(s,st[s]); print(re.sub(r'\n+','\n',rep[s]).strip())
