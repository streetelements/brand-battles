"""Shared builders for Battling Brands campaign scenarios. Every campaign uses the same shapes."""
import json,copy,os
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
A=lambda f,v,t='self':{"op":"add","target":t,"field":f,"value":v}
M=lambda f,b,t='self':{"op":"multiply","target":t,"field":f,"factorBp":b}
F=lambda flag,on=True,t='self':{"op":"setFlag","target":t,"flag":flag,"on":on}
S=lambda d,label,eff:{"op":"schedule","delay":d,"label":label,"effects":eff}
B=lambda c:{"op":"borrow","cents":c}
IF=lambda conds,then,els=None:{"op":"conditional","if":conds,"then":then,"else":els or []}
fl=lambda f,p=True:{"kind":"flag","flag":f,"present":p}
rfl=lambda f,p=True:{"kind":"rivalFlag","flag":f,"present":p}
ra=lambda n:{"kind":"roundAtLeast","round":n}; rm=lambda n:{"kind":"roundAtMost","round":n}
def src(id,title,url,pub,conf,ex,pd=None):
    d={"id":id,"title":title,"url":url,"publisher":pub,"accessDate":"2026-12-09","confidence":conf,"excerpt":ex}
    if pd: d["publishedDate"]=pd
    return d
def O(id,side,title,text,tags,cost,eff,tradeoff,kind='opex',req=None,risk=None,tti='immediate',rev=True):
    """Option. Balance rules learned on BB001: marketing costs x0.75, discounts cost trust, capex carries running costs."""
    if kind=='opex' and cost>0 and 'marketing' in tags: cost=int(cost*0.75)
    if tags==['price']: eff=eff+[A("trust",-250),A("loyalty",-200)]
    if kind=='capex': eff=eff+[A("fixedCostCents",max(150000,cost//10))]
    o={"id":id,"title":title,"text":text,"tags":tags,"costCents":cost,"costKind":kind,"effects":eff,"requirements":req or [],"tradeoff":tradeoff,"advisorNotes":{},"timeToImpact":tti,"reversible":rev,"sides":[side]}
    if risk: o["risk"]=risk
    return o
def hold(id,side): return O(id,side,"Hold course and protect cash","Trim overhead 1.5% and keep spending flat.",["conserve","efficiency"],0,[M("fixedCostCents",9850),A("risk",-500)],"Lowest risk. Your rival gets a free move.")
def E(id,head,body,w,eff,req=None,hist=False): return {"id":id,"headline":head+("" if hist else " (simulated event)"),"body":body,"weight":w,"requirements":req or [],"effects":eff,"once":True}
def R(id,label,head,tags,cost,eff,base,side,mods=None,agg=True,req=None):
    return {"id":id,"label":label,"headline":head,"tags":tags,"costCents":cost,"costKind":"opex","effects":eff,"requirements":req or [],"sides":[side],"baseWeight":base,"modifiers":mods or [],"aggressive":agg}
RH={"id":"hold","label":"Holds course","headline":"Rival sticks with its plan","tags":["conserve"],"costCents":0,"costKind":"opex","effects":[],"requirements":[],"baseWeight":2000,"modifiers":[],"aggressive":False}
def profiles(loan=14000000,due=3):
    return {"explorer":{"label":"Explorer","description":"More cash, a calmer rival, softer shocks, numeric estimates and definitions.","startingCashBp":12000,"rivalAggressionBp":6000,"eventSeverityBp":7000,"estimates":"numeric","definitions":True},
     "competitor":{"label":"Competitor","description":"Balanced. Estimates show direction only.","startingCashBp":10000,"rivalAggressionBp":10000,"eventSeverityBp":10000,"estimates":"directional","definitions":False},
     "executive":{"label":"Executive","description":"","startingCashBp":1000,"fixedCostBp":15000,"rivalAggressionBp":17000,"eventSeverityBp":16000,"estimates":"hidden","definitions":False,"loan":{"principalCents":loan,"dueRound":due}}}
def objectives():
    return [{"metric":"shareGainBp","label":"Market share gained","baseline":-300,"target":300,"direction":"higher","weight":25},
     {"metric":"cumulativeOperatingProfitCents","label":"Operating profit","baseline":-800000,"target":4000000,"direction":"higher","weight":30},
     {"metric":"cashRetainedBp","label":"Cash resilience (net of debt)","baseline":8000,"target":11500,"direction":"higher","weight":15},
     {"metric":"finalTrust","label":"Brand trust","baseline":6000,"target":8500,"direction":"higher","weight":20},
     {"metric":"finalInnovation","label":"Product edge","baseline":4500,"target":7000,"direction":"higher","weight":10}]
COMMON_NOTES=["Historical record: dates, events and figures in the round records, timeline and outcome are cited. Everything else is simulation.",
 "Normalized gameplay values: game dollars, units, prices, costs, cash and the 0-100 brand indices are teaching values, not company financials. Prices do not track inflation.",
 "Estimated historical conditions: starting positions are game calibration unless a cited figure is named.",
 "Player-generated alternative history: your choices and the rival's responses can change who wins. Events marked (simulated event) did not necessarily happen; events without that mark are historical and happen in every game.",
 "Each round settles in cash immediately. No taxes or depreciation. Interest is 2% of debt per round."]
def H(start,end,summary,rounds,timeline,outcome,contested,discussion):
    return {"periodStart":start,"periodEnd":end,"summary":summary,"rounds":rounds,"timeline":timeline,"outcome":outcome,"contested":contested,"discussion":discussion}
def round_(id,title,date,brief,side_briefs,options,events=None,quiet=3000):
    return {"id":id,"title":title,"date":date,"brief":brief,"sideBriefs":side_briefs,"quietWeight":quiet if events else 10000,"events":events or [],"options":options}
def scenario(camp,sid,slug,title,sub,era,industry,juris,companies,segments,market,rounds,rival,hist,briefing,sources,claims,entry,skills,extra_notes,vocab,objectives_lesson):
    d={"schemaVersion":"1.0.0","id":slug,"slug":slug,"version":1,"status":"published","mode":"historic","fictional":False,"campaignId":camp,"scenarioId":sid,
     "title":title,"subtitle":sub,"industry":industry,"era":era,"jurisdiction":juris,"currency":"USD","estimatedMinutes":10,"formats":["quick"],
     "companies":copy.deepcopy(companies),"segments":copy.deepcopy(segments),"market":copy.deepcopy(market),
     "objectives":objectives(),"rounds":rounds,"rivalPolicy":[RH]+rival,"difficultyProfiles":profiles(),
     "sources":sources,"factualClaims":claims,"assumptionNotes":COMMON_NOTES+extra_notes,"history":hist,"briefing":briefing,
     "lessonMetadata":{"objectives":objectives_lesson,"vocabulary":vocab},"skills":skills,"authorId":"better-brand-bureau","visibility":"public"}
    if entry: d["campaignEntry"]=entry
    return d
def check_rounds(d):
    """Every playable side needs 3+ options in every round under every flag combination we can reach; quick static check of base availability."""
    for r in d['rounds']:
        for c in [x['id'] for x in d['companies'] if x['playable']]:
            n=len([o for o in r['options'] if c in o['sides'] and not o['requirements']])
            assert n>=3,(d['slug'],r['id'],c,n)
def write(d):
    check_rounds(d)
    json.dump(d,open(ROOT+f"scenarios/{d['slug']}.json",'w'),indent=2,ensure_ascii=False)
def write_detail(detail):
    os.makedirs(ROOT+'campaigns',exist_ok=True)
    json.dump(detail,open(ROOT+f"campaigns/{detail['id']}.json",'w'),indent=2,ensure_ascii=False)
