import json,sys
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','scenarios')+'/'
FB=json.loads(sys.argv[1])
for slug,fb in FB.items():
    p=ROOT+slug+'.json'; d=json.load(open(p)); e=d['difficultyProfiles']['executive']; e['fixedCostBp']=fb
    L=e['loan']; e['description']=f"Lean and leveraged: 10% of normal cash plus a ${L['principalCents']//100:,} loan due at the end of round {L['dueRound']}, overhead x{fb/10000:.2f}, a sharper rival, harsher shocks and no estimates."
    d['assumptionNotes']=[n for n in d['assumptionNotes'] if not n.startswith('Executive difficulty only')]+[f"Executive difficulty only: the player starts with 10% of normal cash plus a ${L['principalCents']//100:,} loan repaid at the end of round {L['dueRound']}, and overhead is multiplied by {fb/10000:.2f}."]
    json.dump(d,open(p,'w'),indent=2,ensure_ascii=False)
