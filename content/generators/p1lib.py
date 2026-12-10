"""Phase 1 builder: scenarios written as story + archetype choices; balance rules applied uniformly."""
import json,copy,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from camplib import *

ARCH={ # tags, cost, effects
 'ads':   (["marketing"],1200000,lambda:[A("awareness",1000),A("loyalty",200)]),
 'brand': (["marketing","brand","loyalty"],1000000,lambda:[A("awareness",700),A("loyalty",600)]),
 'launch':(["innovation","marketing"],1400000,lambda:[A("innovation",1000),A("awareness",500)]),
 'rnd':   (["innovation"],1100000,lambda:[A("innovation",900)]),
 'reach': (["distribution"],1100000,lambda:[A("distribution",1000)]),
 'build': (["capacity","distribution"],1600000,lambda:[A("capacity",8000),A("distribution",500)]),
 'price': (["price"],0,lambda:[A("priceCents",-10),A("awareness",200)]),
 'premium':(["brand"],0,lambda:[A("priceCents",8),A("trust",-200)]),
 'trust': (["trust","quality"],900000,lambda:[A("trust",800),A("loyalty",200)]),
 'cut':   (["efficiency","conserve"],400000,lambda:[M("fixedCostCents",9000),A("loyalty",-200)]),
 'cost':  (["efficiency"],600000,lambda:[A("unitCostCents",-6),A("trust",-200)]),
 'bet':   (["marketing","innovation","brand"],2000000,lambda:[A("awareness",600),A("innovation",600)]),
 'buy':   (["distribution","innovation"],2200000,lambda:[A("distribution",900),A("innovation",500),A("fixedCostCents",200000)]),
 'raise': (["conserve"],500000,lambda:[A("cashCents",1800000),A("trust",100)]),
}
def P(arch,title,text,tradeoff,flag=None,extra=None,cost=None,risk=None,req=None,later=None,kind=None,tti=None,rev=True,replace=None):
    return dict(arch=arch,title=title,text=text,tradeoff=tradeoff,flag=flag,extra=extra or [],cost=cost,risk=risk,req=req,later=later,kind=kind,tti=tti,rev=rev,replace=replace)
def build_opt(oid,side,p):
    tags,cost,eff=ARCH[p['arch']]
    effects=(p['replace'] if p['replace'] is not None else eff())+p['extra']
    if p['flag']: effects.append(F(p['flag']))
    if p['later']: effects.append(S(1,p['later'][0],p['later'][1]))
    kind=p['kind'] or ('capex' if p['arch'] in ('build','buy') else 'opex')
    risk=None
    if p['risk']: risk={"chanceBp":p['risk'][0],"label":p['risk'][1],"effects":p['risk'][2]}
    tti=p['tti'] or ('next_round' if p['later'] else 'immediate')
    return O(oid,side,p['title'],p['text'],tags,p['cost'] if p['cost'] is not None else cost,effects,p['tradeoff'],kind=kind,req=p['req'],risk=risk,tti=tti,rev=p['rev'])
def rival_for(side,name,extra=None):
    out=[R(f"{side}-ads","Runs a big campaign",f"{name} launches a big ad campaign",["marketing"],1200000,[A("awareness",900),A("loyalty",200)],3000,side,[{"whenPlayerTag":"marketing","addWeight":1500}]),
     R(f"{side}-launch","Launches something new",f"{name} launches a new product",["innovation"],1300000,[A("innovation",900),A("awareness",300)],2500,side,[{"whenPlayerTag":"innovation","addWeight":1500}]),
     R(f"{side}-reach","Expands its reach",f"{name} expands into new locations and channels",["distribution"],1100000,[A("distribution",800)],2500,side,[{"whenPlayerTag":"distribution","addWeight":1500}]),
     R(f"{side}-price","Cuts prices",f"{name} cuts prices",["price"],0,[A("priceCents",-8)],1000,side,[{"whenPlayerTag":"price","addWeight":3000}]),
     R(f"{side}-cut","Trims costs",f"{name} trims costs",["efficiency"],500000,[M("fixedCostCents",9300)],1200,side,agg=False)]
    return out+(extra or [])
import json as _json, os as _os
_MAN=_json.load(open(_os.path.join(_os.path.dirname(__file__),'..','logos.json')))
# Supplied logo files for companies whose generator predates the file arriving.
LOGO_BY_ID={'monster':'monster-energy','wingstop':'wingstop','buffalo-wild-wings':'buffalo-wild-wings','death-row':'death-row-records','bad-boy':'bad-boy-records','usfl':'united-states-football-league','gimbels':'gimbels','hearst-journal':'hearst-communications'}
def logo_file(key):
    f=(_MAN.get(key) or {}).get('files',{}).get('original') if key else None
    return f
def company(cid,name,tagline,color,logo,init):
    logo=logo or LOGO_BY_ID.get(cid)
    base={"cashCents":26000000,"debtCents":0,"priceCents":200,"unitCostCents":100,"fixedCostCents":1500000,"capacity":60000,"awareness":8000,"loyalty":6200,"trust":7000,"innovation":6000,"distribution":7500,"risk":5000}
    base.update(init)
    if 'fixedCostCents' not in init: base['fixedCostCents']=base['cashCents']*6//100
    c={"id":cid,"name":name,"tagline":tagline,"playable":True,"color":color,"initial":base}
    if logo_file(logo): c["logo"]={"file":logo_file(logo),"rights":"pending"}
    return c
def others(name,tagline,init=None):
    base={"cashCents":100000000,"debtCents":0,"priceCents":185,"unitCostCents":85,"fixedCostCents":1300000,"capacity":110000,"awareness":8200,"loyalty":6000,"trust":6500,"innovation":5800,"distribution":9000,"risk":5000}
    base.update(init or {})
    return {"id":"others","name":name,"tagline":tagline,"playable":False,"color":"#9A95A8","initial":base}
GEN_EVENTS=[E("boom","Consumer spending rises","Simulated: demand grows across the market.",3000,[A("demandModifierBp",700,"market")]),
 E("squeeze","Costs rise across the industry","Simulated: supplier costs climb for everyone.",2500,[A("unitCostCents",5,"all_brands")]),
 E("downturn","Recession cools demand","Simulated: shoppers pull back.",2500,[A("demandModifierBp",-600,"market")]),
 E("press","A wave of press coverage","Simulated: media attention lifts both brands.",2500,[A("awareness",300,"all_brands")])]
def campaign(cid,camp):
    """camp: dict with A,B (id,name), companies(fn per scenario), segs, industry, juris, sources, vocab, lesson, scenarios[...], detail fields"""
    A_,B_=camp['A'],camp['B']; SRC=camp['sources']
    PARTIES=[A_,B_]+([camp['C']] if camp.get('C') else [])
    pick=lambda ids:[copy.deepcopy(SRC[i]) for i in ids]
    specs=[]
    for si,sc in enumerate(camp['scenarios']):
        n=si+1; sid=f"{cid}-S0{n}"; slug=f"{cid.lower()}-s0{n}-{sc['slug']}"
        rounds=[];hist_rounds={};used=set()
        for ri,rd in enumerate(sc['rounds']):
            rid=f"{cid.lower()}s{n}-r{ri+1}"
            opts=[]
            for side,cname in [(X[0],X[1]) for X in PARTIES]:
                for k,p in enumerate(rd['opts'][side]):
                    opts.append(build_opt(f"{rid}-{side[:3]}-{k+1}",side,p))
                opts.append(hold(f"{rid}-{side[:3]}-hold",side))
            evs=[]
            if 'hist' in rd:
                h=rd['hist']; evs=[E(f"{rid}-hist",h[0],h[1],10000,h[2],hist=True)]; quiet=0
            elif ri>0:
                evs=[copy.deepcopy(GEN_EVENTS[(si+ri)%4]),copy.deepcopy(GEN_EVENTS[(si+ri+1)%4])]
                for e in evs: e['id']=f"{rid}-{e['id']}"
                quiet=3000
            else: quiet=10000
            r={"id":rid,"title":rd['title'],"date":rd['date'],"brief":rd['brief'],"sideBriefs":rd['sb'],"quietWeight":quiet if evs else 10000,"events":evs,"options":opts}
            rounds.append(r)
            hist_rounds[rid]={"date":rd['date'],"actual":rd['record'][0],"sourceIds":rd['record'][1]}
            used|=set(rd['record'][1])
        for t in sc['timeline']: used|=set(t['sourceIds'])
        used|=set(sc['outcome'][1])
        for c in sc['claims']: used|=set(c['sourceIds'])
        srcs=[s for s in SRC if s in used]+(['business-wars'] if 'business-wars' in SRC else [])
        hist=H(sc['era'].split('-')[0],sc['era'].split('-')[-1],sc['summary'],hist_rounds,sc['timeline'],{"text":sc['outcome'][0],"sourceIds":sc['outcome'][1]},sc.get('contested',[]),sc['discussion'])
        br={"situation":sc['situation'],"challenges":camp['challenges'],"opportunities":camp['opportunities'],"companyNotes":camp['notes']}
        np_=len(PARTIES)
        cos=[company(*X[:2],X[2],X[3],X[4],sc['stats'][i]) for i,X in enumerate(PARTIES)]+[others(*camp['others'],sc['stats'][np_] if len(sc['stats'])>np_ else None)]
        rival=[r for X in PARTIES for r in rival_for(X[0],X[1])]
        d=scenario(cid,sid,slug,sc['title'],sc['sub'],sc['era'],camp['industry'],sc.get('juris',camp['juris']),cos,camp['segs'],{"baseDemandUnits":100000,"interestRateBpPerRound":200,"attractionExponent":2},rounds,rival,hist,br,pick(srcs),sc['claims'],sc.get('entry') if n>1 else None,sc['skills'],sc.get('notes',[])+camp.get('notes_all',[]),camp['vocab'],camp['lesson'])
        if n==1: d.pop('campaignEntry',None)
        write(d); specs.append((sid,slug,sc['title']))
    write_detail({"id":cid,"version":1,"overview":camp['overview'],
     "companies":[{k:v for k,v in {"id":X[0],"name":X[1],"color":X[3],"logo":(X[4] or LOGO_BY_ID.get(X[0])) if logo_file(X[4] or LOGO_BY_ID.get(X[0])) else None}.items() if v} for X in PARTIES],
     "scenarios":[{"scenarioId":s[0],"slug":s[1],"order":i+1,"title":s[2],"prerequisites":[specs[i-1][0]] if i else []} for i,s in enumerate(specs)],
     "timeline":camp['timeline'],"objectives":camp['objectives'],"outcome":camp['outcome'][0],"sources":pick(camp['outcome'][1]),"quickBattleSlug":specs[0][1]})
    return specs
def srcs(*rows): return {r[0]:src(*r) for r in rows}
BW=("business-wars","Business Wars (podcast)","https://podcasts.apple.com/us/podcast/business-wars/id1335814741","Wondery","low","Discovery source only; facts in this scenario are cited to other sources.")
def entry(note_rules): return {"notes":"Continuing from the previous scenario: your business carries forward.","adjust":[{"note":n,"target":"both","when":[fl(f)],"effects":e} for n,f,e in note_rules]}
