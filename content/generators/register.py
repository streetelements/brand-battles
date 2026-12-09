"""Mark built campaigns as playable research betas in the registry. Usage: python3 register.py BB011 BB012 ..."""
import json,sys,glob,os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
p=os.path.join(ROOT,'registry','campaigns.json'); r=json.load(open(p))
for cid in sys.argv[1:]:
    row=[c for c in r if c['id']==cid][0]
    files=sorted(glob.glob(os.path.join(ROOT,'scenarios',f'{cid.lower()}-s0*.json')))
    sc=[json.load(open(f)) for f in files]
    eras=[s['era'].split('-') for s in sc]
    row.update(periodStart=eras[0][0],periodEnd=eras[-1][-1],startYear=int(eras[0][0]),difficultyRating=row.get('difficultyRating') or 3,
      estimatedMinutes=row.get('estimatedMinutes') or 50,mechanics=["side-specific decisions","sourced record after each round","state carried between scenarios","choices that change later scenarios"],
      scenarioSlug=sc[0]['slug'],status='playtesting',contentVerification='sources_cited_pending_review')
    h=row.setdefault('versionHistory',[])
    if not any('five scenarios' in x['change'] for x in h): h.append({"date":"2026-12-09","change":"Researched and built: five scenarios with carry-forward full campaign."})
json.dump(r,open(p,'w'),indent=2,ensure_ascii=False); print('registered',sys.argv[1:])
