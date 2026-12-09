"""Raise Executive overhead where reckless spending survives for a side (<50% insolvent) and careful play stays <=3.4%. Two passes of +1500; S01 capped at 17500, others 20000."""
import json,subprocess,sys,re
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from autotune import apply,calib,check
cid=sys.argv[1].lower(); st=json.load(open(f'/tmp/tune-{cid}.json')); fb=st['fb']; res=st['report']
def parse(t):
    inf=[float(x) for x in re.findall(r'informed: insolvent ([\d.]+)%',t)]; sp=[float(x) for x in re.findall(r'big spender: insolvent ([\d.]+)%',t)]
    return inf,sp
for it in range(2):
    cand=[]
    for s,t in res.items():
        inf,sp=parse(t); cap=17500 if '-s01-' in s else 20000
        if inf and max(inf)<=3.4 and sp and min(sp)<50 and fb[s]+1500<=cap: cand.append(s)
    if not cand: break
    trial={s:fb[s]+1500 for s in cand}; apply(trial)
    for s in cand: calib(s)
    out=check(cand)
    for s,t in out.items():
        inf,sp=parse(t)
        if inf and max(inf)<=3.4: fb[s]=trial[s]; res[s]=t
        else: apply({s:fb[s]})
for s in fb: calib(s)
json.dump({"fb":fb,"report":res},open(f'/tmp/tune-{cid}.json','w'),indent=1)
for s in sorted(fb): print(s,fb[s]); print(re.sub(r'\n+','\n',res[s]).strip())
