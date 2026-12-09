import json,copy
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
base=json.load(open(ROOT+'scenarios/coca-cola-vs-pepsi.json'))
SRC={s['id']:s for s in base['sources']}
def src(id,title,url,pub,conf,ex,pd=None):
    d={"id":id,"title":title,"url":url,"publisher":pub,"accessDate":"2026-12-09","confidence":conf,"excerpt":ex}
    if pd: d["publishedDate"]=pd
    return d
NEW=[src("warc-challenge-campaign","Pepsi-Cola Company: Pepsi Challenge campaign","https://www.warc.com/en/article/pepsi-cola-company%3A-pepsi-challenge-campaign-e95ced0df47b4ff2b981d94a4ff990ce","WARC / Encyclopedia of Major Marketing Campaigns","high","Ran 1975 to 1983; began regional; by 1980 in about 35% of the U.S. (WSJ, Oct 2, 1981); the next year in 75% of Pepsi's markets."),
 src("mentalfloss-mq","11 Classic Blind Taste Test Commercials","https://www.mentalfloss.com/article/649033/classic-blind-taste-test-commercials","Mental Floss","medium","Coca-Cola retorted with its own experiment, filling both glasses with Coke but labeling them M and Q."),
 src("ebsco-hfcs","High fructose corn syrup (HFCS)","https://www.ebsco.com/research-starters/nutrition-and-dietetics/high-fructose-corn-syrup-hfcs","EBSCO Research Starters","high","Coca-Cola switched to HFCS in 1980; Pepsi followed suit shortly thereafter."),
 src("csm-1982-pepsifree","US develops a taste for caffeine-free colas","https://csmonitor.com/1982/0727/072741.html","Christian Science Monitor","high","PepsiCo will test market regular and sugar-free Pepsi Free in eight cities beginning Aug. 2.","1982-07-27"),
 src("csm-1983-caffeinefree","Coca-Cola follows rivals into caffeine-free market","https://csmonitor.com/1983/0429/042912.html","Christian Science Monitor","high","Coca-Cola introduced caffeine-free Coca-Cola, Diet Coke and Tab, aiming for 80% of U.S. markets by year-end.","1983-04-29"),
 src("wiki-diet-coke","Diet Coke","https://en.wikipedia.org/wiki/Diet_Coke","Wikipedia","medium","Unveiled July 8, 1982 and introduced in the U.S. one month later; the first new brand to use the Coca-Cola trademark."),
 src("history-pepsi-navy","How Pepsi briefly acquired a navy","https://www.history.com/articles/pepsi-navy-soviet-submarines","History.com (Christopher Klein)","high","In 1989 PepsiCo traded cola syrup for vodka and a decommissioned fleet of warships."),
 src("atlas-pepsi-1990","The Soviet Union's Pepsi deal","https://atlasobscura.com/articles/soviet-union-pepsi-ships","Atlas Obscura","medium","On April 9, 1990, newspapers reported a three billion dollar Pepsi agreement with the Soviet Union."),
 src("fortune-berlin","Coca-Cola's Berlin Wall blitz","https://fortune.com/2009/11/09/coca-colas-berlin-wall-blitz-lessons-in-leadership-20-years-later/","Fortune","high","Coca-Cola's aggressive ramp-up in East Germany after the Wall fell; it had left competitors in the dust there.","2009-11-09"),
 src("bangkokpost-india","Fizz gets bigger for Indian soft drink makers","https://www.bangkokpost.com/business/general/375646/fizz-gets-bigger-for-indian-soft-drink-makers","Bangkok Post","medium","Pepsi began selling cola in India in 1989; Coca-Cola returned in 1993 and bought Parle's leading brands for an instant 60% share, while Pepsi had less than 30%."),
 src("wiki-thums-up","Thums Up","https://en.wikipedia.org/wiki/Thums_Up","Wikipedia","medium","Coca-Cola bought Parle's Gold Spot, Limca and Thums Up for $60 million; Thums Up then held 85% of its market."),
 src("theprint-thums","Thums Up: the Indian cola Coca-Cola tried to kill","https://theprint.in/feature/brandma/thums-up-legendary-indian-cola-that-beverage-giant-coca-cola-tried-to-kill/1012208","ThePrint","medium","Thums Up launched in 1977 after Coca-Cola left India; Coca-Cola acquired it in 1993."),
 src("slideshare-india","Coke and Pepsi learn to compete in India","https://www.slideshare.net/slideshow/coke-and-pepsi-learn-to-compete-in-india/15470309","Case study slides (SlideShare)","low","Pepsi enters India in 1986; Coca-Cola follows in 1993.")]
for n in NEW: SRC[n['id']]=n
def pick(*ids): return [copy.deepcopy(SRC[i]) for i in ids]
A=lambda f,v,t='self':{"op":"add","target":t,"field":f,"value":v}
M=lambda f,b,t='self':{"op":"multiply","target":t,"field":f,"factorBp":b}
F=lambda flag,on=True,t='self':{"op":"setFlag","target":t,"flag":flag,"on":on}
S=lambda d,label,eff:{"op":"schedule","delay":d,"label":label,"effects":eff}
IF=lambda conds,then,els=None:{"op":"conditional","if":conds,"then":then,"else":els or []}
fl=lambda f,p=True:{"kind":"flag","flag":f,"present":p}
rfl=lambda f,p=True:{"kind":"rivalFlag","flag":f,"present":p}
C,P='coca-cola','pepsi'
def O(id,side,title,text,tags,cost,eff,tradeoff,kind='opex',req=None,risk=None,tti='immediate',rev=True):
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
ra=lambda n:{"kind":"roundAtLeast","round":n}; rm=lambda n:{"kind":"roundAtMost","round":n}
def companies(coke,pepsi,others=None,era_names=None):
    cs=copy.deepcopy(base['companies'])
    cs[0]['initial'].update(coke); cs[1]['initial'].update(pepsi)
    for c in cs[:2]: c['logo']={"file":("coca-cola" if c['id']==C else "pepsi")+"/original.svg","rights":"pending"}
    if others: cs=cs[:2]+others
    return cs
def profiles(loan,due=3):
    p=copy.deepcopy(base['difficultyProfiles'])
    p['executive'].update({"startingCashBp":1000,"fixedCostBp":15000,"loan":{"principalCents":loan,"dueRound":due},"description":f"Lean and leveraged: a sliver of your own cash plus a ${loan//100:,} loan due at the end of round {due}, higher overhead, a sharper rival, harsher shocks and no estimates."})
    return p
def objectives(profit_t, share_t=300):
    return [{"metric":"shareGainBp","label":"Market share gained","baseline":-300,"target":share_t,"direction":"higher","weight":25},
     {"metric":"cumulativeOperatingProfitCents","label":"Operating profit","baseline":-800000,"target":profit_t,"direction":"higher","weight":30},
     {"metric":"cashRetainedBp","label":"Cash resilience (net of debt)","baseline":8000,"target":11500,"direction":"higher","weight":15},
     {"metric":"finalTrust","label":"Consumer trust","baseline":6000,"target":8500,"direction":"higher","weight":20},
     {"metric":"finalInnovation","label":"Product appeal","baseline":4500,"target":7000,"direction":"higher","weight":10}]
COMMON_NOTES=["Historical record: dates, events and figures in the round records, timeline and outcome are cited. Everything else is simulation.",
 "Normalized gameplay values: game dollars, cases, prices, costs, cash and the 0-100 brand indices are teaching values, not company financials. Prices do not track inflation.",
 "Estimated historical conditions: starting positions are calibrated to documented share figures where they exist and labeled as calibration where they do not.",
 "Player-generated alternative history: your choices and the rival's responses can change who wins. Events marked (simulated event) did not necessarily happen.",
 "Each round settles in cash immediately. No taxes or depreciation. Interest is 2% of debt per round."]
def scen(sid,slug,title,sub,era,rounds,rival,cos,segs,hist,briefing,srcs,claims,entry,skills,profit_t,loan,extra_notes,minutes=10,market=None,share_t=300):
    return {"schemaVersion":"1.0.0","id":slug,"slug":slug,"version":1,"status":"published","mode":"historic","fictional":False,"campaignId":"BB001","scenarioId":sid,
     "title":title,"subtitle":sub,"industry":"Soft drinks","era":era,"jurisdiction":"United States" if sid!="BB001-S05" else "International markets","currency":"USD","estimatedMinutes":minutes,"formats":["quick"],
     "companies":cos,"segments":segs or copy.deepcopy(base['segments']),"market":market or copy.deepcopy(base['market']),
     "objectives":objectives(profit_t,share_t),"rounds":rounds,"rivalPolicy":[RH]+rival,"difficultyProfiles":profiles(loan),
     "sources":srcs,"factualClaims":claims,"assumptionNotes":COMMON_NOTES+extra_notes,"history":hist,"briefing":briefing,
     "lessonMetadata":{"objectives":["Explain how a challenger attacks a market leader","Weigh short-term profit against long-term brand strength","Compare a historical decision with alternatives"],"vocabulary":base['lessonMetadata']['vocabulary']},
     "skills":skills,"campaignEntry":entry,"authorId":"better-brand-bureau","visibility":"public"}
def H(start,end,summary,rounds,timeline,outcome,contested,discussion):
    return {"periodStart":start,"periodEnd":end,"summary":summary,"rounds":rounds,"timeline":timeline,"outcome":outcome,"contested":contested,"discussion":discussion}
BR=lambda sit,ch,op,cn:{"situation":sit,"challenges":ch,"opportunities":op,"companyNotes":cn}

# ====================== S01 The Pepsi Challenge ======================
s01_rounds=[
 {"id":"s01-dallas","title":"The Dallas Test","date":"1975","brief":"1975. Coca-Cola outsells Pepsi in nearly every American market. In Dallas, Pepsi is barely a factor.",
  "sideBriefs":{P:"1975. You run Pepsi. In Dallas you are a rounding error, and a regional manager has a bold idea: put Coke drinkers in front of a camera, hide the labels and let them choose.",C:"1975. You run Coca-Cola, the most famous brand on earth. Pepsi is about to film Coke drinkers in Dallas choosing its cola in unlabeled taste tests. Your own researchers are asking to run the same test."},
  "quietWeight":10000,"events":[],
  "options":[
   O("s01-p-blind-test",P,"Launch blind taste tests in Dallas","Set up tables in shopping centers and film Coke drinkers choosing between unlabeled colas.",["marketing","innovation"],600000,[A("awareness",800),A("innovation",800),F("challenge-live")],"Cheap and bold. If people pick Coke on camera, you have paid to advertise your rival.",risk={"chanceBp":1500,"label":"A local station questions how fair the test is","effects":[A("trust",-400)]}),
   O("s01-p-lifestyle",P,"Run youth lifestyle ads","Sell Pepsi as the drink of a young, optimistic generation.",["marketing","brand"],700000,[A("awareness",1000),A("loyalty",200)],"Safe and on-brand. Does nothing to make Coke drinkers switch."),
   O("s01-p-bottlers",P,"Fund bottlers in weak markets","Help local bottlers add trucks and coolers where you are thin.",["distribution"],1500000,[S(1,"Bottler investments reach store shelves",[A("distribution",1300)])],"Builds reach that lasts. Pays off next round.",tti="next_round"),
   O("s01-p-price",P,"Undercut on price","Cut the shelf price in grocery stores.",["price"],0,[A("priceCents",-12),A("awareness",200)],"Moves cases fast. Coke can match it."),
   O("s01-c-own-tests",C,"Run your own blind taste tests","Commission quiet research to see if Pepsi's claim holds up.",["innovation","trust"],500000,[A("innovation",300),F("coke-tested")],"Tells you the truth before Pepsi tells everyone. Changes nothing in stores yet."),
   O("s01-c-heritage",C,"Double down on heritage advertising","Remind America that Coke is part of its life.",["marketing","loyalty"],900000,[A("awareness",800),A("loyalty",500)],"Strengthens the base. Does not answer the taste claim."),
   O("s01-c-price",C,"Match Pepsi on price in Texas","Cut price where Pepsi attacks.",["price"],0,[A("priceCents",-10),A("awareness",200)],"Shuts down the attack locally. Trains shoppers to wait for deals."),
   hold("s01-c-hold-r1",C)]},
 {"id":"s01-ads-war","title":"The Ad War","date":"1976-1977","brief":"1976. The taste tests are spreading. Coca-Cola's new advertising theme is warm but soft; Pepsi's is sunny and young. Both companies are deciding how hard to hit back.",
  "sideBriefs":{P:"1976. The Challenge is working in Texas. Your agency wants to take it to more cities and pair it with an upbeat new campaign. Coca-Cola is preparing ads that mock taste tests.",C:"1976. Pepsi's taste tests are spreading city by city. Your team has drafted ads that poke fun at the Challenge's method. Others say to stay above the fight."},
  "quietWeight":3000,
  "events":[E("summer-heat","Hot summer lifts cold-drink sales","Simulated: demand rises across the market.",3000,[A("demandModifierBp",800,"market")]),
            E("sugar-squeeze","Sugar costs climb","Simulated: sweetener costs rise for every cola maker.",2500,[A("unitCostCents",5,"all_brands")])],
  "options":[
   O("s01-p-expand",P,"Take the Challenge to more cities","Roll the taste tests and ads into a new region every quarter.",["marketing","innovation"],1200000,[A("awareness",1300),A("innovation",500),F("challenge-national")],"Builds momentum. Costs more each time, and Coke will notice.",req=[fl("challenge-live")]),
   O("s01-p-sunny",P,"Launch an upbeat national campaign","Feel-good ads about summer, music and being young.",["marketing","brand","loyalty"],1000000,[A("awareness",1000),A("loyalty",500)],"Builds warmth for the brand everywhere at once."),
   O("s01-p-fountain",P,"Chase restaurant fountain contracts","Offer chains better terms to pour Pepsi.",["distribution"],900000,[A("distribution",1100)],"Wins visibility where people eat. Chains bargain hard."),
   O("s01-p-start-test",P,"Start the taste tests now","Launch the blind tests you passed on last year.",["marketing","innovation"],700000,[A("awareness",700),A("innovation",700),F("challenge-live")],"Late, but still a story Coke cannot easily answer.",req=[fl("challenge-live",False)]),
   hold("s01-p-hold-r2",P),
   O("s01-c-mock-test",C,"Run ads that mock the taste test","Show that people pick letters, not colas, when glasses are labeled.",["marketing"],700000,[A("rival","trust",0) if False else A("trust",-400,"rival"),A("awareness",300)],"Puts doubt on Pepsi's claim. Also repeats Pepsi's message for them."),
   O("s01-c-warm-ads",C,"Launch a warm new brand campaign","Emotional ads about Coke's place in everyday life.",["marketing","loyalty","brand"],1000000,[A("awareness",900),A("loyalty",600)],"Plays to your strength. Ignores the taste question entirely."),
   O("s01-c-bottler-push",C,"Lean on your bottler network","Ask bottlers for extra displays and better shelf space.",["distribution"],0,[A("distribution",700),A("priceCents",-6)],"Uses your biggest advantage for free. Bottlers want price support in return."),
   hold("s01-c-hold-r2",C)]},
 {"id":"s01-supermarket","title":"The Supermarket Front","date":"1977-1979","brief":"1977. Grocery stores are where shoppers choose for themselves, and that is where Pepsi is gaining. Coca-Cola still dominates restaurants and vending machines.",
  "sideBriefs":{P:"1977. In grocery stores, where people pick their own cola, you are catching Coke. The question is whether to press there or fight Coke on its home turf: restaurants and vending.",C:"1977. Pepsi is gaining in grocery stores. You still own restaurants and vending, and you have more money to spend. Growth is slowing."},
  "quietWeight":3500,
  "events":[E("grocery-chains","Grocery chains demand bigger promotions","Simulated: retailers squeeze both brands for discounts.",3000,[A("priceCents",-5,"all_brands")]),
            E("vending-boom","Vending machines spread to offices and schools","Simulated: more drinks sold through machines.",2500,[A("distribution",300,"all_brands")])],
  "options":[
   O("s01-p-grocery-blitz",P,"Blitz grocery stores","End-of-aisle displays, coupons and the Challenge in every big chain.",["marketing","distribution"],1300000,[A("awareness",900),A("distribution",900)],"Presses where you are winning. Costly coupons eat margin."),
   O("s01-p-vending",P,"Attack Coke's vending machines","Place your own machines in offices and schools.",["distribution","capacity"],1600000,[A("distribution",1200),A("capacity",6000)],"Takes the fight to Coke's stronghold. Expensive to place machines.",kind='capex',rev=False),
   O("s01-p-quality",P,"Improve consistency across bottlers","Tighten quality checks so Pepsi tastes the same everywhere.",["trust","quality"],800000,[A("trust",800),A("loyalty",300)],"Protects the taste claim that is winning you customers."),
   hold("s01-p-hold-r3",P),
   O("s01-c-outspend",C,"Outspend Pepsi on advertising","Use your bigger budget to drown out the Challenge.",["marketing"],1500000,[A("awareness",1500),A("loyalty",200)],"Your budget is bigger. Spending more does not change what people taste."),
   O("s01-c-grocery-deals",C,"Win grocery chains with deals","Offer chains bigger promotions to keep Coke at eye level.",["distribution","price"],0,[A("distribution",800),A("priceCents",-8)],"Holds the shelf. Lower prices for good."),
   O("s01-c-sweeter-test",C,"Quietly test a sweeter recipe","Ask the lab to experiment with a sweeter formula, in secret.",["innovation"],800000,[A("innovation",900),F("formula-research")],"Prepares an answer to the taste problem. Nothing changes in stores yet.",tti="two_rounds"),
   hold("s01-c-hold-r3",C)]}]
s01_rival=[
 R("coke-heritage","Runs heritage ads","Coca-Cola launches a warm new brand campaign",["marketing"],1000000,[A("awareness",900),A("loyalty",400)],3000,C,[{"whenPlayerTag":"marketing","addWeight":1500}]),
 R("coke-mock","Mocks the taste test","Coca-Cola runs ads questioning the Challenge",["marketing"],700000,[A("trust",-400,"rival")],2000,C,[{"whenPlayerTag":"innovation","addWeight":2000}],req=[ra(2)]),
 R("coke-price","Cuts price where Pepsi attacks","Coca-Cola matches prices in contested cities",["price"],0,[A("priceCents",-8)],800,C,[{"whenPlayerTag":"price","addWeight":4000}]),
 R("coke-bottlers","Leans on its bottlers","Coca-Cola bottlers grab extra shelf space",["distribution"],600000,[A("distribution",700),A("distribution",-300,"rival")],2000,C,[{"whenPlayerTag":"distribution","addWeight":1500}]),
 R("pepsi-test","Launches blind taste tests","Pepsi films Coke drinkers choosing Pepsi",["marketing","innovation"],600000,[A("awareness",800),A("innovation",700),F("challenge-live")],4000,P,[],req=[fl("challenge-live",False),rm(1)]),
 R("pepsi-expand","Takes the Challenge to new cities","Pepsi rolls the Challenge into new regions",["marketing"],1100000,[A("awareness",1200),A("innovation",400),F("challenge-national")],4000,P,[],req=[fl("challenge-live"),ra(2)]),
 R("pepsi-price","Undercuts on price","Pepsi cuts grocery prices",["price"],0,[A("priceCents",-10)],800,P,[{"whenPlayerTag":"price","addWeight":4000}]),
 R("pepsi-grocery","Floods grocery aisles","Pepsi buys end-of-aisle displays everywhere",["distribution"],1000000,[A("distribution",900)],2500,P,[{"whenPlayerTag":"distribution","addWeight":1500}],req=[ra(3)])]
s01_hist=H("1975","1979","Pepsi turned a regional taste test into a national story, and by the late 1970s it was outselling Coca-Cola in grocery stores.",
 {"s01-dallas":{"date":"1975","actual":"Pepsi launched the Pepsi Challenge in Dallas, where it reportedly held about 4% of soft-drink sales, filming Coke drinkers picking Pepsi in blind tests. Coca-Cola's own research ran blind tests too and confirmed Pepsi's claim.","sourceIds":["drum-1975","global-brands-dallas","proquest-reformulate","history-flop"]},
  "s01-ads-war":{"date":"1976-1977","actual":"Coca-Cola moved to the softer \"Coke Adds Life\" theme in 1976 while Pepsi answered with \"Have a Pepsi Day.\" Coke also mocked the test, labeling both glasses with Coke as M and Q. The Challenge began regionally and spread market by market.","sourceIds":["global-brands-dallas","mentalfloss-mq","warc-challenge-campaign"]},
  "s01-supermarket":{"date":"1977-1979","actual":"By 1977 Pepsi had pulled ahead of Coca-Cola in grocery store sales. Coke's soft-drink growth fell from about 13% a year to about 2% between 1976 and 1978. By 1980 the Challenge ran in about 35% of the country. Coke still led overall, 23.9% to 17.9% of the U.S. market in 1979.","sourceIds":["proquest-reformulate","hartley-ch3","warc-challenge-campaign"]}},
 [{"date":"1975","event":"Pepsi Challenge launches in Dallas.","sourceIds":["drum-1975","global-brands-dallas"]},
  {"date":"1976","event":"Coca-Cola adopts \"Coke Adds Life\"; Pepsi answers with \"Have a Pepsi Day.\"","sourceIds":["global-brands-dallas"]},
  {"date":"1977","event":"Pepsi passes Coca-Cola in grocery store share.","sourceIds":["proquest-reformulate"]},
  {"date":"1979","event":"U.S. share: Coca-Cola 23.9%, Pepsi 17.9%.","sourceIds":["hartley-ch3"]},
  {"date":"1980","event":"The Challenge runs in about 35% of the U.S.","sourceIds":["warc-challenge-campaign"]}],
 {"text":"Pepsi did not overtake Coca-Cola overall, but it narrowed the gap, owned the taste argument and forced Coke to question its own formula.","sourceIds":["hartley-ch3","proquest-reformulate"]},
 ["Some critics argue sip tests favor sweeter drinks and that the M/Q labels biased results."],
 ["Why did a test Coca-Cola could replicate do so much damage?","Should a market leader answer a challenger's claim, or ignore it?"])

# ====================== S02 The Diet Cola Battle ======================
s02_rounds=[
 {"id":"s02-sweetener","title":"The Sweetener Switch","date":"1980","brief":"1980. A cheaper sweetener made from corn has become available, and it can cut the cost of every can. Health-minded shoppers are also asking for lighter drinks.",
  "sideBriefs":{C:"1980. Your bottlers can save money by replacing part of the sugar with corn syrup. Your diet drink, Tab, sells to a loyal niche but does not carry the Coca-Cola name.",P:"1980. Corn syrup could cut your costs. Diet Pepsi, on the market since 1964, carries your name and is growing."},
  "quietWeight":2500,"events":[E("sugar-spike","Sugar prices jump","Simulated: sweetener costs rise for every cola maker.",5000,[A("unitCostCents",6,"all_brands")])],
  "options":[
   O("s02-c-corn",C,"Switch partly to corn syrup","Let bottlers replace part of the sugar to cut costs.",["efficiency"],0,[A("unitCostCents",-8),A("trust",-200),F("hfcs")],"Lower cost per case right away. Some loyal drinkers may notice."),
   O("s02-c-tab",C,"Push Tab harder","Spend behind your existing diet drink.",["innovation","marketing"],700000,[A("innovation",500),A("awareness",300)],"Uses what you already have. Tab never had Coke's name or pull."),
   O("s02-c-research",C,"Fund a diet cola under the Coke name","Start developing a diet drink that carries the Coca-Cola name, breaking a long-standing rule.",["innovation"],1100000,[A("innovation",800),F("diet-research")],"Sets up a launch next round. Risks diluting the most famous name in the world.",tti="next_round"),
   hold("s02-c-hold-r1",C),
   O("s02-p-corn",P,"Switch partly to corn syrup","Follow the industry to the cheaper sweetener.",["efficiency"],0,[A("unitCostCents",-8),A("trust",-200),F("hfcs")],"Lower costs now. A small trust cost."),
   O("s02-p-diet-pepsi",P,"Grow Diet Pepsi","Put real money behind the diet drink that already carries your name.",["innovation","marketing"],900000,[A("innovation",700),A("awareness",500)],"Builds a lead in a growing segment before Coke answers."),
   O("s02-p-challenge",P,"Keep the Challenge rolling","Expand the taste tests to new regions.",["marketing"],1000000,[A("awareness",1000),A("innovation",300)],"Keeps pressure on Coke's flagship."),
   hold("s02-p-hold-r1",P)]},
 {"id":"s02-diet-launch","title":"Breaking the Rule","date":"1982","brief":"1982. Diet colas are the fastest-growing part of the market. Caffeine-free colas are the new craze. Whoever owns both could own the next decade.",
  "sideBriefs":{C:"1982. You can put the Coca-Cola name on a new diet drink. It would be the first new brand to use it. Pepsi is about to test a caffeine-free cola.",P:"1982. You are about to test a caffeine-free cola in eight cities. Coca-Cola is rumored to be preparing a diet drink with its own name on it."},
  "quietWeight":3000,"events":[E("diet-boom","Diet drinks boom","Simulated: diet drinks grow faster than any other category.",3500,[A("demandModifierBp",700,"market")])],
  "options":[
   O("s02-c-diet-coke",C,"Launch a diet cola with the Coca-Cola name","Unveil a diet drink carrying the Coca-Cola name with a huge launch.",["innovation","marketing","brand"],1800000,[A("innovation",1300),A("awareness",600),F("diet-coke"),S(1,"The new diet cola becomes a hit",[A("loyalty",600),A("awareness",400)])],"Huge upside. If it disappoints, the most valuable name in business takes the hit.",risk={"chanceBp":1500,"label":"Early reviews call the new diet drink a pale copy","effects":[A("trust",-600)]},tti="next_round",rev=False),
   O("s02-c-fountain",C,"Lock up restaurant fountain contracts","Sign long deals with big restaurant chains.",["distribution","loyalty"],900000,[A("distribution",1000),A("loyalty",300)],"Protects your strongest channel."),
   O("s02-c-tab-only",C,"Keep the name sacred; stay with Tab","Refuse to put the Coke name on anything else.",["trust"],300000,[A("trust",500),A("innovation",200)],"Protects the brand's purity. Leaves the diet market to Pepsi."),
   hold("s02-c-hold-r2",C),
   O("s02-p-pepsi-free",P,"Launch a caffeine-free cola","Test a caffeine-free Pepsi in eight cities, then go national.",["innovation","marketing"],1300000,[A("innovation",1100),A("awareness",500),F("pepsi-free")],"First to a hot trend. Coke can copy fast."),
   O("s02-p-diet-war",P,"Defend Diet Pepsi","Outspend on diet advertising before Coke can launch.",["marketing","innovation"],1100000,[A("awareness",800),A("innovation",500),A("loyalty",300)],"Protects your diet lead. Expensive if Coke launches anyway."),
   O("s02-p-price",P,"Undercut on price","Cut grocery prices to grab volume.",["price"],0,[A("priceCents",-12),A("awareness",200)],"Moves cases now. Thinner margins for good."),
   hold("s02-p-hold-r2",P)]},
 {"id":"s02-caffeine-race","title":"The Caffeine-Free Race","date":"1983","brief":"1983. Caffeine-free colas are everywhere, and the diet market is still growing. The race now is speed: who gets new drinks into the most stores first.",
  "sideBriefs":{C:"1983. Pepsi beat you to caffeine-free. You can rush caffeine-free versions of your drinks into most of the country within months, or focus on what you already lead.",P:"1983. Coca-Cola is preparing to copy your caffeine-free cola. You can defend the lead, push diet, or switch the fight to price."},
  "quietWeight":3500,"events":[E("label-readers","Shoppers start reading labels","Simulated: health claims move sales.",3000,[A("loyalty",-200,"all_brands")])],
  "options":[
   O("s02-c-caffeine-free",C,"Rush out caffeine-free versions","Roll caffeine-free Coke, Diet Coke and Tab into 80% of the country by year-end.",["innovation","distribution"],1500000,[A("innovation",900),A("distribution",600),F("caffeine-free")],"The fastest launch you have ever tried. Strains bottlers."),
   O("s02-c-diet-push",C,"Pour fuel on the diet brand","Make the diet drink the center of your advertising.",["marketing","innovation"],1200000,[A("awareness",900),A("innovation",500),A("loyalty",400)],"Builds on a winner.",req=[fl("diet-coke")]),
   O("s02-c-late-diet",C,"Launch the diet cola now","Put the Coca-Cola name on a diet drink after all.",["innovation","brand"],1800000,[A("innovation",1200),A("awareness",500),F("diet-coke")],"Late, but the name still carries weight.",req=[fl("diet-coke",False)]),
   O("s02-c-margin",C,"Protect margins","Raise prices slightly on the flagship.",["price","margin"],0,[A("priceCents",8),A("trust",-150)],"More profit per case. Pepsi gets a price story."),
   hold("s02-c-hold-r3",C),
   O("s02-p-defend-free",P,"Defend the caffeine-free lead","Spend to keep your caffeine-free cola in front.",["marketing","loyalty"],1000000,[A("awareness",700),A("loyalty",600)],"Protects a lead that Coke is about to attack.",req=[fl("pepsi-free")]),
   O("s02-p-late-free",P,"Launch caffeine-free now","Get a caffeine-free Pepsi on shelves before Coke's arrives.",["innovation"],1200000,[A("innovation",1000),A("awareness",400),F("pepsi-free")],"A race you can still win.",req=[fl("pepsi-free",False)]),
   O("s02-p-diet-attack",P,"Attack the new diet cola head on","Taste tests: Diet Pepsi against the new rival.",["marketing","innovation"],1000000,[A("awareness",800),A("innovation",400),IF([rfl("diet-coke")],[A("loyalty",-300,"rival")],[])],"Works only if Coke actually launched one."),
   O("s02-p-price",P,"Discount the whole line","Price promotions on every Pepsi drink.",["price"],0,[A("priceCents",-10),A("awareness",300)],"Volume now, thinner margins.")]}]
s02_rival=[
 R("coke-diet","Launches a diet cola with its own name","Coca-Cola unveils a diet drink with the Coca-Cola name",["innovation"],1600000,[A("innovation",1200),A("awareness",500),F("diet-coke")],5000,C,[],req=[ra(2),fl("diet-coke",False)]),
 R("coke-caffeine-free","Rushes out caffeine-free drinks","Coca-Cola rolls out caffeine-free versions nationwide",["innovation"],1300000,[A("innovation",800),A("distribution",500),F("caffeine-free")],4000,C,[],req=[ra(3)]),
 R("coke-outspend","Outspends you on ads","Coca-Cola floods TV with new ads",["marketing"],1200000,[A("awareness",1100)],2500,C,[{"whenPlayerTag":"marketing","addWeight":1500}]),
 R("coke-fountain","Locks up restaurants","Coca-Cola signs long fountain deals",["distribution"],900000,[A("distribution",900),A("distribution",-300,"rival")],2000,C,[{"whenPlayerTag":"distribution","addWeight":1500}]),
 R("pepsi-free","Launches a caffeine-free cola","Pepsi takes its caffeine-free cola national",["innovation"],1200000,[A("innovation",1000),A("awareness",400),F("pepsi-free")],5000,P,[],req=[ra(2),fl("pepsi-free",False)]),
 R("pepsi-diet","Pushes Diet Pepsi","Pepsi spends big on diet advertising",["marketing"],1000000,[A("awareness",700),A("innovation",400)],3000,P,[{"whenPlayerTag":"innovation","addWeight":1500}]),
 R("pepsi-price","Undercuts on price","Pepsi cuts grocery prices",["price"],0,[A("priceCents",-10)],800,P,[{"whenPlayerTag":"price","addWeight":4000}]),
 R("pepsi-challenge","Keeps the Challenge rolling","Pepsi takes taste tests to more cities",["marketing"],1000000,[A("awareness",900),A("innovation",300)],2500,P,[])]
s02_hist=H("1980","1983","Coca-Cola broke its own rule and put its name on a diet drink; Pepsi beat it to caffeine-free; both raced to fill shelves.",
 {"s02-sweetener":{"date":"1980","actual":"Coca-Cola switched to high fructose corn syrup in 1980, and Pepsi followed shortly after. Diet Pepsi had been on the market since 1964.","sourceIds":["ebsco-hfcs","wiki-diet-coke"]},
  "s02-diet-launch":{"date":"1982","actual":"Coca-Cola unveiled Diet Coke on July 8, 1982, the first new brand to use the Coca-Cola trademark, and put an estimated $95 million behind the launch. Pepsi began test-marketing Pepsi Free, a caffeine-free cola, in eight cities from August 2, 1982.","sourceIds":["coke-diet-1982","wiki-diet-coke","warc-diet","csm-1982-pepsifree"]},
  "s02-caffeine-race":{"date":"1983","actual":"In April 1983 Coca-Cola introduced caffeine-free Coca-Cola, Diet Coke and Tab and aimed to reach 80% of U.S. markets by year-end. By the end of 1983 Diet Coke was the No. 1 diet soft drink in the U.S.","sourceIds":["csm-1983-caffeinefree","coke-diet-1982"]}},
 [{"date":"1980","event":"Coca-Cola switches to high fructose corn syrup.","sourceIds":["ebsco-hfcs"]},
  {"date":"1982-07-08","event":"Diet Coke unveiled.","sourceIds":["coke-diet-1982","wiki-diet-coke"]},
  {"date":"1982-08-02","event":"Pepsi Free test marketing begins in eight cities.","sourceIds":["csm-1982-pepsifree"]},
  {"date":"1983-04","event":"Coca-Cola launches caffeine-free Coke, Diet Coke and Tab.","sourceIds":["csm-1983-caffeinefree"]},
  {"date":"1983","event":"Diet Coke becomes the No. 1 diet soft drink.","sourceIds":["coke-diet-1982"]}],
 {"text":"Coca-Cola's decision to lend its name to a diet drink paid off quickly, while Pepsi showed it could still move first on new trends.","sourceIds":["coke-diet-1982","csm-1983-caffeinefree"]},
 ["Wikipedia gives Diet Coke's U.S. introduction as August 1982, a month after the July 8 unveiling; both dates appear in sources."],
 ["When should a company stretch its most valuable brand name to a new product?","Is being first to a trend worth more than being biggest?"])

# ====================== S03 The Celebrity Advantage ======================
s03_rounds=[
 {"id":"s03-new-generation","title":"A New Generation","date":"1983","brief":"1983. Pepsi has retired the Challenge for a bigger idea: Pepsi as the choice of a new generation. The biggest pop star in the world is available for the right price.",
  "sideBriefs":{P:"1983. You are replacing the taste test with a campaign about youth and music. The biggest pop star in the world and his brothers are open to an endorsement deal that would be the largest ever.",C:"1983. Pepsi is courting the world's biggest pop star for a record endorsement. You can bid, find your own stars, or stay with the brand's classic image."},
  "quietWeight":10000,"events":[],
  "options":[
   O("s03-p-superstar",P,"Sign the superstar to a record deal","Pay a record sum for the biggest music star alive to front your new campaign.",["marketing","brand","loyalty"],1800000,[A("awareness",2200),A("loyalty",1000),A("innovation",300),F("superstar"),S(1,"The superstar's ads become cultural events",[A("awareness",900),A("loyalty",400)])],"The biggest bet in advertising. If it lands, nobody forgets it.",risk={"chanceBp":1500,"label":"An accident on the commercial shoot makes headlines","effects":[A("trust",-300)]}),
   O("s03-p-many-stars",P,"Sign several rising stars","Spread the budget across younger, cheaper names.",["marketing"],1200000,[A("awareness",1300),A("loyalty",300)],"Less risk, less impact."),
   O("s03-p-challenge-on",P,"Keep the taste test going","Stick with the campaign that got you here.",["marketing","innovation"],900000,[A("awareness",800),A("innovation",300)],"Proven, but its news value is fading."),
   hold("s03-p-hold-r1",P),
   O("s03-c-star-bid",C,"Outbid Pepsi for the superstar","Make a bigger offer than Pepsi.",["marketing","brand"],2700000,[A("awareness",1800),A("loyalty",300),F("superstar")],"Very expensive, and an awkward fit for a brand built on tradition."),
   O("s03-c-classic-icons",C,"Lean on classic Coke imagery","Wholesome, timeless ads that never go out of date.",["marketing","loyalty","trust"],1000000,[A("awareness",700),A("loyalty",600),A("trust",300)],"Plays to your heritage. Cedes youth culture to Pepsi."),
   O("s03-c-diet-focus",C,"Put the budget behind the diet brand","Make your diet cola the star instead.",["innovation","marketing"],1200000,[A("innovation",800),A("awareness",500),A("loyalty",200)],"Builds the business that is actually growing.",req=[fl("diet-coke")]),
   O("s03-c-sports",C,"Sponsor big sporting events","Put Coke on the biggest games and the Olympics.",["marketing","trust"],1300000,[A("awareness",1000),A("trust",400)],"Broad reach and goodwill. Less buzz than a superstar."),
   hold("s03-c-hold-r1",C)]},
 {"id":"s03-fountain-war","title":"The Fountain War","date":"1983","brief":"1983. A major burger chain is reviewing which cola it pours. Restaurant deals are cheap advertising: every cup carries a logo.",
  "sideBriefs":{P:"1983. A big burger chain is open to switching from Coca-Cola. Winning it would put Pepsi in millions of hands every day.",C:"1983. One of your biggest restaurant customers, a burger chain, is talking to Pepsi. Losing it would hurt, and others might follow."},
  "quietWeight":3000,"events":[E("fast-food-boom","Fast-food chains expand fast","Simulated: restaurant drink sales grow.",3000,[A("demandModifierBp",600,"market")])],
  "options":[
   O("s03-p-burger-chain",P,"Win the burger chain","Offer better terms and marketing support to pour Pepsi.",["distribution"],1200000,[A("distribution",1400),A("distribution",-500,"rival"),F("burger-chain")],"A visible win in Coke's strongest channel.",risk={"chanceBp":2500,"label":"The chain uses your offer to squeeze Coke instead","effects":[A("distribution",-700)]}),
   O("s03-p-campus",P,"Sign colleges and stadiums","Exclusive pouring rights where young people gather.",["distribution","loyalty"],1000000,[A("distribution",800),A("loyalty",400)],"Reaches the next generation where they live."),
   O("s03-p-price",P,"Cut grocery prices","Use price to keep momentum in stores.",["price"],0,[A("priceCents",-12),A("awareness",200)],"Volume now, margin later."),
   hold("s03-p-hold-r2",P),
   O("s03-c-defend-chain",C,"Defend the burger chain account","Match any offer and add marketing money.",["distribution","loyalty"],800000,[A("distribution",800),A("loyalty",300)],"Keeps a key customer. Costs margin across the channel."),
   O("s03-c-lock-all",C,"Lock up every big chain for years","Long contracts with all major restaurant groups.",["distribution"],1500000,[A("distribution",1300),A("distribution",-400,"rival")],"Shuts Pepsi out for years. Very expensive."),
   O("s03-c-let-go",C,"Let the chain go; protect margins","Refuse to overpay for one customer.",["conserve","margin"],0,[A("priceCents",6),A("distribution",-500)],"Keeps profits healthy. Hands Pepsi a headline."),
   hold("s03-c-hold-r2",C)]},
 {"id":"s03-closing-gap","title":"The Closing Gap","date":"1984","brief":"1984. The superstar ads have aired, the share gap has narrowed to about three points, and both companies are planning their next move.",
  "sideBriefs":{P:"1984. Your new campaign is everywhere. Coke's lead is the smallest it has been in decades. Press now, or bank the gains?",C:"1984. Your lead over Pepsi has shrunk to about three points. Your researchers say a sweeter formula would win taste tests. The board wants a plan."},
  "quietWeight":3500,"events":[E("music-video-age","Music television changes advertising","Simulated: music-driven ads reach young viewers.",3000,[A("awareness",300,"all_brands")])],
  "options":[
   O("s03-p-sequel",P,"Make the sequel campaign","More stars, bigger productions, the same youth message.",["marketing","brand"],1500000,[A("awareness",1300),A("loyalty",400)],"Keeps the momentum. Expensive to top yourself."),
   O("s03-p-diet",P,"Push Diet Pepsi with the new campaign","Bring the new generation message to diet drinks.",["innovation","marketing"],1000000,[A("innovation",700),A("awareness",500)],"Fights Coke in the fastest-growing segment."),
   O("s03-p-bank",P,"Bank the gains","Trim spending and let the campaign carry you.",["conserve"],0,[M("fixedCostCents",9400),A("awareness",-300)],"Protects profit. Gives Coke room."),
   hold("s03-p-hold-r3",P),
   O("s03-c-test-formula",C,"Secretly test a sweeter formula","Run large blind tests on a new recipe, without announcing anything.",["innovation"],900000,[A("innovation",900),F("formula-research")],"Prepares a bold move. Nothing changes for customers yet.",tti="two_rounds"),
   O("s03-c-real-thing",C,"Recommit to the original","Celebrate the original formula in a new campaign.",["loyalty","trust"],700000,[A("loyalty",900),A("trust",400)],"Strengthens what loyal drinkers love."),
   O("s03-c-outspend",C,"Outspend Pepsi on TV","Use your budget advantage.",["marketing"],1500000,[A("awareness",1400)],"Volume of ads, not a new idea."),
   hold("s03-c-hold-r3",C)]}]
s03_rival=[
 R("pepsi-superstar","Signs the superstar","Pepsi signs the world's biggest pop star",["marketing"],1800000,[A("awareness",2000),A("loyalty",900),F("superstar")],6000,P,[],req=[rm(1),fl("superstar",False)]),
 R("pepsi-burger","Wins a burger chain","Pepsi takes a major burger chain from Coca-Cola",["distribution"],1200000,[A("distribution",1200),A("distribution",-500,"rival"),F("burger-chain")],5000,P,[],req=[ra(2),rm(2)]),
 R("pepsi-sequel","Makes the sequel campaign","Pepsi launches another star-studded campaign",["marketing"],1400000,[A("awareness",1200),A("loyalty",300)],3000,P,[],req=[ra(3)]),
 R("pepsi-price","Undercuts on price","Pepsi cuts grocery prices",["price"],0,[A("priceCents",-10)],800,P,[{"whenPlayerTag":"price","addWeight":4000}]),
 R("coke-classic","Runs classic Coke ads","Coca-Cola leans on its timeless image",["marketing"],1000000,[A("awareness",700),A("loyalty",500)],3000,C,[]),
 R("coke-defend","Defends its restaurant accounts","Coca-Cola matches offers to keep restaurant chains",["distribution"],1200000,[A("distribution",900)],3000,C,[{"whenPlayerTag":"distribution","addWeight":2000}]),
 R("coke-formula","Tests a new formula","Coca-Cola is said to be testing a sweeter recipe",["innovation"],900000,[A("innovation",900),F("formula-research")],3000,C,[],req=[ra(3)]),
 R("coke-price","Cuts price","Coca-Cola matches grocery prices",["price"],0,[A("priceCents",-8)],800,C,[{"whenPlayerTag":"price","addWeight":4000}])]
s03_hist=H("1983","1984","Pepsi traded the taste test for star power and restaurant wins, and the gap with Coca-Cola narrowed to about three points.",
 {"s03-new-generation":{"date":"1983","actual":"Pepsi replaced the Challenge with \"The Choice of a New Generation\" in 1983 and in November signed Michael Jackson and his brothers for a reported $5 million, then the largest celebrity endorsement deal.","sourceIds":["ebsco-newcoke","ibt-mj","adweek-mj"]},
  "s03-fountain-war":{"date":"1983","actual":"Pepsi took Burger King's fountain business from Coca-Cola in 1983; Burger King stayed with Pepsi until 1990. (Two secondary sources; no primary record yet.)","sourceIds":["aol-classic","tasting-bk"]},
  "s03-closing-gap":{"date":"1984","actual":"By 1984 Coca-Cola's U.S. share was 21.7% to Pepsi's 18.8%, a gap of 2.9 points. Inside Coca-Cola, researchers were testing a sweeter formula.","sourceIds":["hartley-ch3","time-1985","history-flop"]}},
 [{"date":"1983","event":"Pepsi launches \"The Choice of a New Generation.\"","sourceIds":["ebsco-newcoke"]},
  {"date":"1983-11","event":"Pepsi signs Michael Jackson and his brothers for a reported $5 million.","sourceIds":["ibt-mj"]},
  {"date":"1983","event":"Burger King switches to Pepsi.","sourceIds":["aol-classic","tasting-bk"]},
  {"date":"1984","event":"U.S. share: Coca-Cola 21.7%, Pepsi 18.8%.","sourceIds":["hartley-ch3","time-1985"]}],
 {"text":"Star power and restaurant wins narrowed the gap to under three points, the pressure that pushed Coca-Cola toward changing its formula.","sourceIds":["hartley-ch3","history-flop"]},
 ["The Burger King switch rests on secondary sources."],
 ["What does a celebrity endorsement buy that ordinary advertising cannot?","Why do restaurant contracts matter more than their profit suggests?"])

# ====================== S04 The New Coke Decision ======================
s04_rounds=[
 {"id":"s04-the-formula","title":"The Formula","date":"April 1985","brief":"April 1985. After years of losing taste tests, Coca-Cola has a new, sweeter formula that beat both the old Coke and Pepsi in about 190,000 blind tests. The question is whether to replace the 99-year-old original.",
  "sideBriefs":{C:"April 1985. Your researchers ran about 190,000 blind taste tests. The new, sweeter formula beat both the original and Pepsi. Do you replace a 99-year-old recipe?",P:"April 1985. Word is that Coca-Cola is about to change its formula. If it does, you will have a once-in-a-century opening."},
  "quietWeight":10000,"events":[],
  "options":[
   O("s04-c-replace",C,"Replace the original with the new formula","Announce the new formula and stop making the original.",["innovation","marketing"],1200000,[A("innovation",1500),A("awareness",1500),F("new-formula"),IF([{"kind":"metricAtLeast","field":"loyalty","value":6500}],[S(1,"Loyal drinkers revolt against the change",[A("loyalty",-2600),A("trust",-1600)])],[S(1,"Some drinkers complain about the change",[A("loyalty",-700),A("trust",-300)])])],"Wins taste tests. The more loyal your drinkers, the harder they may push back.",rev=False,tti="next_round"),
   O("s04-c-second-brand",C,"Launch the new taste as a second cola","Sell the sweeter formula alongside the original.",["innovation"],1500000,[A("innovation",1000),A("awareness",500),F("second-brand")],"Captures sweeter-taste drinkers without risking the original. Splits your marketing."),
   O("s04-c-keep",C,"Keep the original and say so","Celebrate the original formula as the real thing.",["loyalty","trust"],700000,[A("loyalty",1200),A("trust",600),A("awareness",400)],"Protects the base. Pepsi keeps winning taste tests."),
   hold("s04-c-hold-r1",C),
   O("s04-p-generation",P,"Press the new generation campaign","More stars and music, louder than ever.",["marketing","brand"],1200000,[A("awareness",1200),A("loyalty",300)],"Keeps your momentum whatever Coke does."),
   O("s04-p-ready-ads",P,"Prepare ads to exploit a Coke change","Draft ads ready to run the day Coca-Cola moves.",["marketing"],600000,[IF([rfl("new-formula")],[A("awareness",1500),A("loyalty",800)],[A("awareness",200)])],"Brilliant if Coke stumbles; wasted if it does not."),
   O("s04-p-diet",P,"Push diet drinks","Grow the diet business while Coke is distracted.",["innovation"],600000,[A("innovation",800),A("loyalty",300)],"Steady progress in a growing segment."),
   hold("s04-p-hold-r1",P)]},
 {"id":"s04-backlash","title":"The Backlash","date":"May-June 1985","brief":"May 1985. Whatever happened in April, the cola market is in uproar. Customer reaction is loud, and the press is watching every move.",
  "sideBriefs":{C:"May 1985. Your phone lines are busy and the press is everywhere. What you do next decides whether this is a stumble or a disaster.",P:"May 1985. Coca-Cola is in the headlines for all the wrong or right reasons. This is your moment to act."},
  "quietWeight":4000,"events":[E("summer-start","Summer selling season starts","Simulated: demand rises.",3000,[A("demandModifierBp",600,"market")])],
  "options":[
   O("s04-c-stay",C,"Stay the course","Defend the new formula and wait for the anger to fade.",["conserve"],0,[A("trust",-500)],"Shows conviction. If people do not come around, the damage grows.",req=[fl("new-formula")]),
   O("s04-c-restore",C,"Bring back the original","Announce the original formula is returning, under a new name.",["loyalty","trust"],1300000,[A("loyalty",1600),A("trust",800),A("awareness",800),F("formula-restored")],"Admits a mistake in public. May win back more love than you lost.",req=[fl("new-formula")],rev=False),
   O("s04-c-reassure",C,"Reassure bottlers and retailers","Support the network through the turmoil.",["distribution","trust"],500000,[A("distribution",700),A("trust",400)],"Keeps the system steady whatever happens with customers."),
   O("s04-c-press-real",C,"Press the 'real thing' message","If you kept the original, now is the time to say so loudly.",["marketing","loyalty"],1000000,[A("awareness",900),A("loyalty",600)],"Strong when the original is still on shelves.",req=[fl("new-formula",False)]),
   hold("s04-c-hold-r2",C),
   O("s04-p-victory",P,"Declare victory","Give staff a day off and run full-page ads claiming Coke blinked.",["marketing","brand"],800000,[IF([rfl("new-formula")],[A("awareness",1400),A("loyalty",700),A("trust",-200,"rival")],[A("trust",-300)])],"A legendary taunt if Coke changed its formula. Petty if it did not."),
   O("s04-p-recruit",P,"Recruit unhappy Coke drinkers","Coupons and sampling aimed at Coke loyalists.",["marketing","price"],900000,[A("awareness",600),IF([rfl("new-formula")],[A("loyalty",900)],[A("loyalty",200)])],"Turns anger into trial."),
   O("s04-p-steady",P,"Keep your own plan","Ignore Coke and keep building your brand.",["loyalty"],500000,[A("loyalty",600),A("trust",400)],"Steady and safe."),
   hold("s04-p-hold-r2",P)]},
 {"id":"s04-the-return","title":"The Return","date":"July 1985","brief":"July 1985. The summer will decide how this chapter ends. Retailers want clarity, and customers want to know what is in the can.",
  "sideBriefs":{C:"July 1985. You must settle your product line for the rest of the year.",P:"July 1985. Coca-Cola is settling its product line. You need a plan for the second half."},
  "quietWeight":4000,"events":[E("press-frenzy","Media frenzy over cola","Simulated: every move gets coverage.",3000,[A("awareness",300,"all_brands")])],
  "options":[
   O("s04-c-two-colas",C,"Sell both colas","Keep the new formula and the returned original side by side.",["innovation","distribution"],1000000,[A("innovation",400),A("distribution",400),A("loyalty",400)],"Lets drinkers choose. Two brands to support.",req=[fl("formula-restored")]),
   O("s04-c-late-restore",C,"Restore the original now","Bring back the original formula, late but before the year ends.",["loyalty","trust"],1300000,[A("loyalty",1300),A("trust",600),F("formula-restored")],"Better late than never.",req=[fl("new-formula"),fl("formula-restored",False)],rev=False),
   O("s04-c-heritage",C,"Celebrate the heritage","A big campaign about Coke's history and loyal drinkers.",["marketing","loyalty"],800000,[A("awareness",800),A("loyalty",700)],"Turns the drama into love for the brand."),
   O("s04-c-price",C,"Win back shoppers with price","Promotions everywhere.",["price"],0,[A("priceCents",-10),A("awareness",300)],"Moves cases now."),
   hold("s04-c-hold-r3",C),
   O("s04-p-press",P,"Keep the pressure on","More ads while Coke is distracted.",["marketing"],1200000,[A("awareness",1100),A("loyalty",300)],"Squeezes every point you can."),
   O("s04-p-new-flavor",P,"Launch a new flavor","Use the moment to launch something new.",["innovation"],1000000,[A("innovation",900),A("awareness",400)],"Fresh news. Coke may out-shout it."),
   O("s04-p-price",P,"Cut prices for summer","Promotions to take volume.",["price"],0,[A("priceCents",-10),A("awareness",300)],"Volume over margin."),
   hold("s04-p-hold-r3",P)]}]
s04_rival=[
 R("coke-replace","Replaces its formula","Coca-Cola replaces its 99-year-old formula",["innovation"],1200000,[A("innovation",1500),A("awareness",1400),F("new-formula"),S(1,"Coca-Cola's loyal drinkers revolt",[A("loyalty",-2200),A("trust",-1400)])],6000,C,[],req=[rm(1)]),
 R("coke-restore","Brings back the original","Coca-Cola announces the original formula is returning",["loyalty"],1300000,[A("loyalty",1500),A("trust",700),A("awareness",800),F("formula-restored")],7000,C,[],req=[ra(2),fl("new-formula"),fl("formula-restored",False)]),
 R("coke-heritage","Celebrates its heritage","Coca-Cola runs a heritage campaign",["marketing"],1000000,[A("awareness",700),A("loyalty",500)],2500,C,[]),
 R("coke-price","Cuts price","Coca-Cola runs summer promotions",["price"],0,[A("priceCents",-8)],800,C,[{"whenPlayerTag":"price","addWeight":4000}]),
 R("pepsi-victory","Declares victory","Pepsi gives staff a day off and runs victory ads",["marketing"],800000,[IF([rfl("new-formula")],[A("awareness",1300),A("loyalty",600)],[A("awareness",200)])],6000,P,[],req=[ra(2),rm(2),rfl("new-formula")]),
 R("pepsi-press","Keeps the pressure on","Pepsi launches another wave of ads",["marketing"],1100000,[A("awareness",1000),A("loyalty",300)],3000,P,[]),
 R("pepsi-price","Undercuts on price","Pepsi cuts prices for summer",["price"],0,[A("priceCents",-10)],800,P,[{"whenPlayerTag":"price","addWeight":4000}])]
s04_hist=H("April 1985","July 1985","Coca-Cola replaced its formula, faced a revolt and brought the original back in 79 days.",
 {"s04-the-formula":{"date":"April 1985","actual":"On April 23, 1985, Coca-Cola announced a new formula, later called New Coke, after about 190,000 blind taste tests on U.S. and Canadian consumers. It replaced the 99-year-old original.","sourceIds":["history-flop","history-newcoke","coke-newcoke"]},
  "s04-backlash":{"date":"May-June 1985","actual":"Within weeks Coca-Cola was getting about 5,000 angry calls a day, rising to 8,000 by June. Pepsi gave its employees a day off and ran full-page ads claiming victory.","sourceIds":["history-flop"]},
  "s04-the-return":{"date":"July 1985","actual":"On July 11, 1985, 79 days after the change, Coca-Cola announced the original would return as Coca-Cola Classic. Classic went on to outsell the new formula by better than two to one, and the company's 1985 sales rose about 10% and profits about 9%.","sourceIds":["history-flop","history-newcoke","hartley-ch3"]}},
 [{"date":"1985-04-23","event":"New Coke announced.","sourceIds":["history-flop"]},
  {"date":"1985-06","event":"Complaint calls reach about 8,000 a day.","sourceIds":["history-flop"]},
  {"date":"1985-07-11","event":"Coca-Cola Classic announced, 79 days later.","sourceIds":["history-flop","history-newcoke"]}],
 {"text":"The reversal became a famous marketing lesson. Coca-Cola Classic outsold the new formula by better than two to one, and 1985 sales and profits rose.","sourceIds":["hartley-ch3"]},
 ["Some accounts claim New Coke was a deliberate stunt; Coca-Cola has always denied it."],
 ["Why did winning taste tests not translate into winning customers?","Was bringing back the original a failure or a recovery?"])

# ====================== S05 Global Domination ======================
others5=[{"id":"local-colas","name":"Local colas and other brands","tagline":"National colas, local bottlers and every other drink.","playable":False,"color":"#9A95A8","initial":{"cashCents":100000000,"debtCents":0,"priceCents":160,"unitCostCents":70,"fixedCostCents":1200000,"capacity":110000,"awareness":7000,"loyalty":6000,"trust":7000,"innovation":4500,"distribution":8000,"risk":5000}}]
segs5=[{"id":"established","name":"Established markets","weightBp":4500,"referencePriceCents":200,"priceSensitivityBp":8000},{"id":"emerging","name":"Emerging markets","weightBp":3500,"referencePriceCents":170,"priceSensitivityBp":20000},{"id":"newly-open","name":"Newly opened markets","weightBp":2000,"referencePriceCents":180,"priceSensitivityBp":12000}]
s05_rounds=[
 {"id":"s05-wall-falls","title":"The Wall Comes Down","date":"1989-1990","brief":"November 1989. The Berlin Wall has fallen. Hundreds of millions of people in Eastern Europe are about to become customers. Pepsi has sold in the Soviet Union since the 1970s; Coca-Cola has a bottling system ready to move.",
  "sideBriefs":{C:"1989. The Berlin Wall just fell. Your German bottlers can be in East Germany within days. Pepsi has a head start in the Soviet Union but not everywhere else.",P:"1989. You have sold in the Soviet Union for years through a barter deal: syrup for vodka. The Soviets are offering a bigger deal, paid partly in ships. Eastern Europe is opening fast."},
  "quietWeight":0,"events":[E("berlin-wall","The Berlin Wall falls","Historical: Eastern Europe opens to Western brands.",10000,[A("demandModifierBp",800,"market")],hist=True)],
  "options":[
   O("s05-c-east-blitz",C,"Blitz East Germany and Eastern Europe","Move bottlers, trucks and coolers east within weeks.",["distribution","expansion","capacity"],2500000,[A("distribution",1500),A("capacity",15000),A("awareness",600),F("east-blitz")],"Takes ground before anyone else can. Big capital bet in uncertain countries.",kind='capex',rev=False),
   O("s05-c-soviet-bid",C,"Bid for the Soviet market","Negotiate to enter the Soviet Union directly.",["distribution"],1500000,[A("distribution",800),A("risk",800)],"Challenges Pepsi where it is strongest. Politics could stall it."),
   O("s05-c-home-first",C,"Protect the home market","Keep the money in established markets.",["loyalty","trust"],900000,[A("loyalty",600),A("trust",300)],"Safe. Leaves the new markets to Pepsi."),
   hold("s05-c-hold-r1",C),
   O("s05-p-soviet-deal",P,"Expand the Soviet barter deal","Take a bigger deal paid partly in decommissioned ships and tankers.",["distribution","expansion"],1200000,[A("distribution",1300),A("awareness",500),A("risk",1200),F("soviet-deal"),S(2,"Your Soviet partner breaks into pieces",[A("distribution",-1100)])],"Locks up the Soviet market. Ties you to a state that may not last.",rev=False,tti="two_rounds"),
   O("s05-p-east-europe",P,"Race into Eastern Europe","Build bottling in the newly open countries.",["distribution","capacity"],2200000,[A("distribution",1200),A("capacity",12000)],"Fights Coke for the new markets.",kind='capex',rev=False),
   O("s05-p-youth-global",P,"Take the youth campaign global","Run the new generation message worldwide.",["marketing","brand"],1300000,[A("awareness",1200),A("loyalty",300)],"Builds brand everywhere at once."),
   hold("s05-p-hold-r1",P)]},
 {"id":"s05-empire-breaks","title":"The Empire Breaks Up","date":"1991-1992","brief":"1991. The Soviet Union has dissolved into separate countries, each with its own rules and currency. Deals signed with Moscow now mean something different.",
  "sideBriefs":{C:"1991. The Soviet Union is gone. Fifteen new countries are open to anyone who can build fast.",P:"1991. The country you had an exclusive deal with no longer exists. Your partners are scattered across fifteen new states."},
  "quietWeight":0,"events":[E("soviet-dissolves","The Soviet Union dissolves","Historical: fifteen new countries replace one market.",10000,[A("demandModifierBp",400,"market")],hist=True)],
  "options":[
   O("s05-c-new-states",C,"Build in the new states","Open bottling partnerships country by country.",["distribution","expansion"],1800000,[A("distribution",1200),A("awareness",500)],"Wins ground while rivals regroup."),
   O("s05-c-marketing",C,"Make Coke the symbol of the new era","Advertising that ties Coke to freedom and opening.",["marketing","brand"],1300000,[A("awareness",1200),A("loyalty",400)],"Powerful imagery. Some will see it as cultural invasion.",risk={"chanceBp":1500,"label":"Critics call the campaign heavy-handed","effects":[A("trust",-500)]}),
   O("s05-c-efficiency",C,"Consolidate bottlers for efficiency","Merge small bottlers into big, efficient ones.",["efficiency"],1000000,[S(1,"Larger bottlers cut costs",[A("unitCostCents",-10)])],"Lower costs next round.",tti="next_round"),
   hold("s05-c-hold-r2",C),
   O("s05-p-rebuild",P,"Rebuild partnerships republic by republic","Sign new deals with each new country.",["distribution"],1600000,[A("distribution",1100),A("trust",300)],"Saves what you can of your head start."),
   O("s05-p-local",P,"Lean on local partners and brands","Partner with local bottlers and their brands.",["distribution","loyalty"],1200000,[A("distribution",800),A("loyalty",500)],"Cheaper and friendlier. Less control."),
   O("s05-p-price",P,"Win on price","Undercut in the new markets.",["price"],0,[A("priceCents",-12),A("awareness",300)],"Volume where money is tight."),
   hold("s05-p-hold-r2",P)]},
 {"id":"s05-india","title":"The Return to India","date":"1993","brief":"1993. India has opened its economy. Pepsi arrived first; local colas filled the gap when Coca-Cola left in 1977. The biggest local brand is for sale.",
  "sideBriefs":{C:"1993. You left India in 1977. A local cola has dominated since. Its owner is willing to sell all his brands and bottlers.",P:"1993. You have been selling in India for a few years and are fighting a popular local cola. Coca-Cola is coming back, and the local brand's owner is talking."},
  "quietWeight":0,"events":[E("india-opens","India opens its economy","Historical: a huge market welcomes foreign investment.",10000,[A("demandModifierBp",600,"market")],hist=True)],
  "options":[
   O("s05-c-buy-local",C,"Buy the local cola and its bottlers","Acquire the leading local brands and their bottling network.",["distribution","expansion","loyalty"],2800000,[A("distribution",1600),A("loyalty",700),A("capacity",15000),F("bought-local")],"Instant market leadership. You now own a rival to your own cola.",kind='capex',rev=False),
   O("s05-c-coke-only",C,"Launch Coca-Cola on its own","Return with the flagship brand only.",["marketing","brand"],1500000,[A("awareness",1100),A("distribution",500)],"Keeps the brand pure. Slow against an entrenched favorite."),
   O("s05-c-skip",C,"Wait and watch","Let others spend first.",["conserve"],0,[M("fixedCostCents",9700)],"Cheap. Pepsi and local brands get the market."),
   hold("s05-c-hold-r3",C),
   O("s05-p-buy-local",P,"Make an offer for the local brand","Try to buy the local favorite first.",["distribution","expansion"],2800000,[A("distribution",1500),A("loyalty",600),A("capacity",12000),F("bought-local")],"Blocks Coca-Cola's fastest route back. A huge price.",kind='capex',rev=False),
   O("s05-p-stars",P,"Sign film and cricket stars","Celebrity ads with India's biggest names.",["marketing","brand"],1300000,[A("awareness",1300),A("loyalty",400)],"Fast fame in a star-driven market."),
   O("s05-p-price",P,"Win on price","Undercut everyone.",["price"],0,[A("priceCents",-12),A("awareness",300)],"Volume in a price-sensitive market."),
   hold("s05-p-hold-r3",P)]}]
s05_rival=[
 R("coke-east","Blitzes Eastern Europe","Coca-Cola bottlers pour into East Germany",["distribution"],2200000,[A("distribution",1300),A("capacity",12000)],6000,C,[],req=[rm(1)]),
 R("coke-states","Builds in the new states","Coca-Cola opens bottling across the former Soviet Union",["distribution"],1600000,[A("distribution",1100)],5000,C,[],req=[ra(2),rm(2)]),
 R("coke-buy-local","Buys the local cola","Coca-Cola buys India's leading local cola and its bottlers",["distribution"],2600000,[A("distribution",1500),A("loyalty",600),F("bought-local")],6000,C,[],req=[ra(3),rfl("bought-local",False)]),
 R("coke-ads","Runs global ads","Coca-Cola launches a worldwide campaign",["marketing"],1200000,[A("awareness",1000)],2500,C,[]),
 R("pepsi-soviet","Expands its Soviet deal","Pepsi signs a bigger barter deal with the Soviet Union",["distribution"],1200000,[A("distribution",1200),F("soviet-deal"),S(2,"Pepsi's Soviet partner breaks into pieces",[A("distribution",-1000)])],6000,P,[],req=[rm(1)]),
 R("pepsi-rebuild","Rebuilds partnerships","Pepsi signs new deals in the former Soviet states",["distribution"],1400000,[A("distribution",900)],4000,P,[],req=[ra(2),rm(2)]),
 R("pepsi-stars","Signs local stars","Pepsi signs film and cricket stars",["marketing"],1200000,[A("awareness",1200),A("loyalty",300)],4000,P,[],req=[ra(3)]),
 R("pepsi-price","Undercuts on price","Pepsi cuts prices in new markets",["price"],0,[A("priceCents",-10)],800,P,[{"whenPlayerTag":"price","addWeight":4000}])]
s05_hist=H("1989","1993","As the Cold War ended, Pepsi's early Soviet head start met Coca-Cola's speed, and Coca-Cola bought its way back into India.",
 {"s05-wall-falls":{"date":"1989-1990","actual":"In 1989 PepsiCo traded cola syrup for vodka and a fleet of decommissioned Soviet warships, and in April 1990 a deal reported at $3 billion was announced. After the Berlin Wall fell, Coca-Cola raced its bottling system into East Germany and left competitors behind there.","sourceIds":["history-pepsi-navy","atlas-pepsi-1990","fortune-berlin"]},
  "s05-empire-breaks":{"date":"1991-1992","actual":"The Soviet Union dissolved at the end of 1991, breaking Pepsi's single partner into many, and Coca-Cola moved into the former Soviet market.","sourceIds":["history-pepsi-navy"]},
  "s05-india":{"date":"1993","actual":"Coca-Cola, which left India in 1977, returned in 1993 and bought Parle's leading brands, including Thums Up, Limca and Gold Spot, reported at $60 million, giving it about 60% of the market against Pepsi's under 30%.","sourceIds":["theprint-thums","wiki-thums-up","bangkokpost-india"]}},
 [{"date":"1989","event":"PepsiCo's barter deal with the Soviet Union includes decommissioned warships.","sourceIds":["history-pepsi-navy"]},
  {"date":"1989-11","event":"The Berlin Wall falls; Coca-Cola moves into East Germany.","sourceIds":["fortune-berlin"]},
  {"date":"1990-04-09","event":"A Pepsi-Soviet agreement reported at $3 billion is announced.","sourceIds":["atlas-pepsi-1990"]},
  {"date":"1991-12","event":"The Soviet Union dissolves.","sourceIds":["history-pepsi-navy"]},
  {"date":"1993","event":"Coca-Cola returns to India and buys Parle's leading brands.","sourceIds":["theprint-thums","bangkokpost-india"]}],
 {"text":"Pepsi won the Soviet Union first but lost its partner when the country broke apart; Coca-Cola used speed in Eastern Europe and an acquisition in India to lead the new markets.","sourceIds":["history-pepsi-navy","fortune-berlin","bangkokpost-india"]},
 ["Sources date Pepsi's India entry as 1986 (a joint venture), 1989 (first cola sales) or 1991.","Reported prices for Coca-Cola's purchase of the Parle brands vary."],
 ["Is it better to arrive first in a new market or to arrive biggest?","What did Coca-Cola gain, and risk, by buying a local rival instead of competing with it?"])

def cos_for(year):
    if year==1975: return companies({},{})
    if year==1980: return companies({"awareness":9000,"loyalty":6800,"innovation":4800},{"awareness":7600,"loyalty":5600,"innovation":5800,"distribution":7000,"cashCents":24000000})
    if year==1983: return companies({"awareness":9000,"loyalty":6800,"innovation":5800,"distribution":8500},{"awareness":8000,"loyalty":5800,"innovation":6000,"distribution":7200,"cashCents":25000000})
    if year==1985: return companies({"awareness":8800,"loyalty":7000,"innovation":5800,"distribution":8300},{"awareness":8600,"loyalty":6200,"innovation":6200,"distribution":7600,"cashCents":26000000})
    return companies({"awareness":8800,"loyalty":6800,"innovation":6000,"distribution":7200},{"awareness":8400,"loyalty":6000,"innovation":6200,"distribution":6800,"cashCents":26000000},copy.deepcopy(others5))
def brief(sit):
    return BR(sit,["Coca-Cola has more money and the strongest bottler network","Pepsi is faster to try new ideas","Every big move gets an answer"],["Youth culture and new products","Restaurant and vending contracts","Markets the rival has not reached"],{C:["The market leader","Strongest distribution","Must defend a legendary brand"],P:["The challenger","Younger image","Leaner and quicker"]})
ENTRY_S02={"notes":"Continuing from the Pepsi Challenge years: your business carries forward. Earlier research gives Coca-Cola a head start on new recipes.","adjust":[{"note":"Your own taste research pays off in product work","target":"both","companyId":C,"when":[fl("coke-tested")],"effects":[A("innovation",300)]},{"note":"A national Challenge built lasting awareness","target":"both","when":[fl("challenge-national")],"effects":[A("awareness",300)]}]}
ENTRY_S03={"notes":"Continuing from the diet and caffeine-free fight.","adjust":[{"note":"No diet drink carries the Coca-Cola name","target":"both","companyId":C,"when":[{"kind":"flag","flag":"diet-coke","present":False}],"effects":[A("innovation",-300)]},{"note":"Your caffeine-free cola keeps paying off","target":"both","when":[fl("pepsi-free")],"effects":[A("loyalty",300)]}]}
ENTRY_S04={"notes":"Continuing from the celebrity years. Formula research done earlier makes a new recipe more convincing.","adjust":[{"note":"Earlier formula research","target":"both","when":[fl("formula-research")],"effects":[A("innovation",400)]},{"note":"A superstar campaign still resonates","target":"both","when":[fl("superstar")],"effects":[A("awareness",300)]}]}
ENTRY_S05={"notes":"Continuing into international markets. Reach built at home only partly travels abroad; how you handled your formula follows you.","adjust":[{"note":"Home distribution only partly travels abroad","target":"both","effects":[M("distribution",8500)]},{"note":"You kept a formula your most loyal drinkers rejected","target":"both","when":[fl("new-formula"),fl("formula-restored",False)],"effects":[A("trust",-1200),A("loyalty",-800)]},{"note":"Restoring the original earned lasting loyalty","target":"both","when":[fl("formula-restored")],"effects":[A("loyalty",400)]}]}
specs=[
 ("BB001-S01","bb001-s01-pepsi-challenge","The Pepsi Challenge","1975 to 1979: a blind taste test in Dallas becomes a national fight.","1975-1979",s01_rounds,s01_rival,cos_for(1975),None,s01_hist,brief("In 1975 Coca-Cola leads American soft drinks by a wide margin, built on heritage and the strongest bottler network in the world. Pepsi is the younger, scrappier challenger, and it has found something Coke cannot easily deny: in blind tests, more people pick Pepsi."),pick("drum-1975","global-brands-dallas","proquest-reformulate","history-flop","mentalfloss-mq","warc-challenge-campaign","hartley-ch3","business-wars"),[{"text":"Pepsi launched the Pepsi Challenge in Dallas in 1975.","sourceIds":["drum-1975"],"asOf":"1975"},{"text":"Pepsi passed Coca-Cola in grocery store share by 1977.","sourceIds":["proquest-reformulate"],"asOf":"1977"}],None,["Comparative advertising","Defending a market lead"],4000000,14000000,["Starting shares are calibrated to Coca-Cola about 24% and Pepsi about 17% of the U.S. market in 1975."]),
 ("BB001-S02","bb001-s02-diet-cola-battle","The Diet Cola Battle","1980 to 1983: a cheaper sweetener, a famous name on a diet drink and a race to caffeine-free.","1980-1983",s02_rounds,s02_rival,cos_for(1980),None,s02_hist,brief("By 1980 the taste test has made Pepsi a real threat, especially in grocery stores. Health-conscious shoppers want lighter drinks. Pepsi already has a diet cola with its own name. Coca-Cola has never put its name on anything but Coca-Cola."),pick("ebsco-hfcs","wiki-diet-coke","coke-diet-1982","warc-diet","csm-1982-pepsifree","csm-1983-caffeinefree","business-wars"),[{"text":"Diet Coke was unveiled on July 8, 1982.","sourceIds":["coke-diet-1982"],"asOf":"1982"},{"text":"Pepsi began test-marketing Pepsi Free on August 2, 1982.","sourceIds":["csm-1982-pepsifree"],"asOf":"1982"}],ENTRY_S02,["Brand extension","Speed to market"],4000000,14000000,["Starting shares are calibrated to Coca-Cola 23.9% and Pepsi 17.9% in 1979."]),
 ("BB001-S03","bb001-s03-celebrity-advantage","The Celebrity Advantage","1983 to 1984: a record-breaking endorsement and a fight for every restaurant fountain.","1983-1984",s03_rounds,s03_rival,cos_for(1983),None,s03_hist,brief("By 1983 the Pepsi Challenge has run its course. Pepsi is looking for something bigger, and pop music is the biggest thing in youth culture. Coca-Cola still leads, but the gap is shrinking."),pick("ebsco-newcoke","ibt-mj","adweek-mj","aol-classic","tasting-bk","hartley-ch3","time-1985","history-flop","business-wars"),[{"text":"Pepsi signed Michael Jackson and his brothers in November 1983 for a reported $5 million.","sourceIds":["ibt-mj"],"asOf":"1983"}],ENTRY_S03,["Endorsements","Channel strategy"],4000000,14000000,["Starting shares are calibration between the documented 1979 and 1984 figures."]),
 ("BB001-S04","bb001-s04-new-coke-decision","The New Coke Decision","1985: a new formula wins 190,000 taste tests. Do you replace a 99-year-old original?","1985",s04_rounds,s04_rival,cos_for(1985),None,s04_hist,brief("In 1985 Coca-Cola's lead is down to about three points. Its own research says a sweeter formula would beat Pepsi in taste tests. Changing the most famous recipe in the world is either the boldest move in business or the biggest mistake."),pick("history-flop","history-newcoke","coke-newcoke","hartley-ch3","time-1985","business-wars"),[{"text":"Coca-Cola announced its new formula on April 23, 1985, and the return of the original on July 11, 1985.","sourceIds":["history-flop"],"asOf":"1985"}],ENTRY_S04,["Product strategy","Crisis management"],4000000,14000000,["Starting shares are calibrated to Coca-Cola 21.7% and Pepsi 18.8% in 1984."]),
 ("BB001-S05","bb001-s05-global-domination","Global Domination","1989 to 1993: the Wall falls, the Soviet Union breaks apart and India reopens.","1989-1993",s05_rounds,s05_rival,cos_for(1989),segs5,s05_hist,brief("By 1989 the American cola war has settled into a long stalemate. The real growth is abroad, and the end of the Cold War is about to open markets that have been closed for decades."),pick("history-pepsi-navy","atlas-pepsi-1990","fortune-berlin","bangkokpost-india","wiki-thums-up","theprint-thums","slideshare-india","business-wars"),[{"text":"Coca-Cola returned to India in 1993 and bought Parle's leading soft drink brands.","sourceIds":["theprint-thums","bangkokpost-india"],"asOf":"1993"}],ENTRY_S05,["International expansion","Acquisitions"],4000000,14000000,["The market here is a blend of international markets. Starting shares are game calibration; no comparable global share figures are used."])]
for (sid,slug,title,sub,era,rounds,rival,cos,segs,hist,br,srcs,claims,entry,skills,pt,loan,notes) in specs:
    d=scen(sid,slug,title,sub,era,rounds,rival,cos,segs,hist,br,srcs,claims,entry,skills,pt,loan,notes)
    if entry is None: d.pop("campaignEntry")
    json.dump(d,open(ROOT+f'scenarios/{slug}.json','w'),indent=2,ensure_ascii=False)
detail={"id":"BB001","version":1,
 "overview":"For a decade, the world's two biggest soft drink companies fought over taste, names, stars, formulas and finally the world itself. Play each moment on its own, or play the whole decade as one company and live with every decision you make.",
 "companies":[{"id":C,"name":"Coca-Cola","color":"#E4002B","logo":"coca-cola"},{"id":P,"name":"Pepsi","color":"#2D6BEA","logo":"pepsi"}],
 "scenarios":[{"scenarioId":s[0],"slug":s[1],"order":i+1,"title":s[2],"prerequisites":[specs[i-1][0]] if i else []} for i,s in enumerate(specs)],
 "timeline":[{"date":"1975","event":"The Pepsi Challenge begins in Dallas.","sourceIds":["drum-1975"]},{"date":"1977","event":"Pepsi passes Coke in grocery stores.","sourceIds":["proquest-reformulate"]},{"date":"1982","event":"Diet Coke launches.","sourceIds":["coke-diet-1982"]},{"date":"1983","event":"Pepsi signs Michael Jackson.","sourceIds":["ibt-mj"]},{"date":"1985","event":"New Coke, then Coca-Cola Classic, 79 days later.","sourceIds":["history-flop"]},{"date":"1989","event":"The Berlin Wall falls; both companies race east.","sourceIds":["fortune-berlin","history-pepsi-navy"]},{"date":"1993","event":"Coca-Cola returns to India.","sourceIds":["theprint-thums"]}],
 "objectives":["Finish the decade with more market share than you started with","Earn more operating profit across all five scenarios than your rival would have","Stay solvent through every scenario","Keep consumer trust high through every crisis"],
 "outcome":"Coca-Cola kept its overall lead through the decade, but Pepsi forced it to change how it competed: new products, new names, a new formula and back again. Abroad, Coca-Cola's speed and an acquisition in India made it the leader in the newly opened markets.",
 "sources":pick("drum-1975","proquest-reformulate","coke-diet-1982","ibt-mj","history-flop","fortune-berlin","history-pepsi-navy","theprint-thums"),
 "quickBattleSlug":"coca-cola-vs-pepsi"}
import os; os.makedirs(ROOT+'campaigns',exist_ok=True)
json.dump(detail,open(ROOT+'campaigns/BB001.json','w'),indent=2,ensure_ascii=False)
print('ok')
EXEC_FB={"bb001-s01-pepsi-challenge":15000,"bb001-s02-diet-cola-battle":16500,"bb001-s03-celebrity-advantage":19000,"bb001-s04-new-coke-decision":20000,"bb001-s05-global-domination":20000}
for slug,fb in EXEC_FB.items():
    p=ROOT+f'scenarios/{slug}.json'; d=json.load(open(p)); e=d['difficultyProfiles']['executive']; e['fixedCostBp']=fb
    e['description']=f"Lean and leveraged: 10% of normal cash plus a ${e['loan']['principalCents']//100:,} loan due at the end of round 3, overhead x{fb/10000:.1f}, a sharper rival, harsher shocks and no estimates."
    d['assumptionNotes']=[n for n in d['assumptionNotes'] if not n.startswith('Executive difficulty only')]+[f"Executive difficulty only: the player starts with 10% of normal cash plus a ${e['loan']['principalCents']//100:,} loan repaid at the end of round 3, and overhead is multiplied by {fb/10000:.1f}."]
    json.dump(d,open(p,'w'),indent=2,ensure_ascii=False)
