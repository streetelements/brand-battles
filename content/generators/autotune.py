"""Auto-tune Executive overhead per scenario: start S01 15000, others 16500; lower by 1500 where informed insolvency > 3.4%; up to 3 passes."""
import json,glob,subprocess,sys,re,os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/'
def apply(d): subprocess.run(['python3',os.path.join(os.path.dirname(os.path.abspath(__file__)),'tune.py'),json.dumps(d)],check=True)
def calib(s): subprocess.run(f'cd {ROOT} && SLUG={s} npx tsx scripts/calibrate-objectives.ts 600 --write',shell=True,capture_output=True)
def check(ss):
    ps={s:subprocess.Popen(f'cd {ROOT} && SLUG={s} npx tsx scripts/exec-check.ts executive 40',shell=True,stdout=subprocess.PIPE,text=True) for s in ss}
    out={}
    for s,p in ps.items():
        t=p.communicate()[0]; out[s]=t
    return out
if __name__=='__main__':
    cid=sys.argv[1].lower()
    files=sorted(glob.glob(ROOT+f'content/scenarios/{cid}-s0*.json')); slugs=[os.path.basename(f)[:-5] for f in files]
    fb={s:(15000 if '-s01-' in s else 16500) for s in slugs}
    todo=list(slugs); res={}
    for it in range(3):
        apply({s:fb[s] for s in todo})
        for s in todo: calib(s)
        out=check(todo); nxt=[]
        for s,t in out.items():
            res[s]=t
            bad=[float(m) for m in re.findall(r'informed: insolvent ([\d.]+)%',t)]
            if any(b>3.4 for b in bad) and fb[s]>11000: fb[s]-=1500; nxt.append(s)
        todo=nxt
        if not todo: break
    apply(fb)
    for s in slugs: calib(s)
    json.dump({"fb":fb,"report":res},open(f'/tmp/tune-{cid}.json','w'),indent=1)
    for s in slugs: print(s,fb[s]); print(re.sub(r'\n+','\n',res[s]).strip())
