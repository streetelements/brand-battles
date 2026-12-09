import json,sys
ROOT='/home/claude/brand-battles/content/scenarios/'
m=json.loads(sys.argv[1])   # {slug: {side: bp}}
for slug,sides in m.items():
    p=ROOT+slug+'.json'; d=json.load(open(p)); e=d['difficultyProfiles']['executive']
    e['sideFixedCostBp']=sides; e['fixedCostBp']=min(20000,max(5000,round(sum(sides.values())/len(sides))))
    L=e['loan']; desc=", ".join(f"{c['name']} x{sides[c['id']]/10000:.2f}" for c in d['companies'] if c['id'] in sides)
    e['description']=f"Lean and leveraged: 10% of normal cash plus a ${L['principalCents']//100:,} loan due at the end of round {L['dueRound']}, higher overhead ({desc}), a sharper rival, harsher shocks and no estimates."
    d['assumptionNotes']=[n for n in d['assumptionNotes'] if not n.startswith('Executive difficulty only')]+[f"Executive difficulty only: the player starts with 10% of normal cash plus a ${L['principalCents']//100:,} loan repaid at the end of round {L['dueRound']}; overhead is multiplied per company ({desc}) so a large leader and a small challenger face comparable pressure."]
    json.dump(d,open(p,'w'),indent=2,ensure_ascii=False)
