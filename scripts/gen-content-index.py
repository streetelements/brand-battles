"""Regenerates the generated import block in packages/content/src/index.ts from content/scenarios and content/campaigns."""
import os,re,glob
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=os.path.join(root,'packages/content/src/index.ts'); s=open(p).read()
core=['fizz-frontier','coca-cola-vs-pepsi','nike-vs-adidas','spin-cycle','heat-check']
camp=sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(root,'content/scenarios/bb0*-s0*.json')))
details=sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(root,'content/campaigns/BB*.json')))
var=lambda x:'s_'+re.sub(r'[^a-zA-Z0-9]','_',x)
imp="// <generated: scripts/gen-content-index.py>\n"
imp+="".join(f"import {var(x)} from '../../../content/scenarios/{x}.json';\n" for x in core+camp)
imp+="const SCENARIO_FILES: unknown[] = ["+", ".join(var(x) for x in core+camp)+"];\n// </generated>\n"
mp=os.path.join(root,'packages/content/src/meta.ts'); m=open(mp).read()
det="// <generated-details: scripts/gen-content-index.py>\n"+"".join(f"import d_{d} from '../../../content/campaigns/{d}.json';\n" for d in details)
det+="const DETAIL_FILES: unknown[] = ["+", ".join(f"d_{d}" for d in details)+"];\n// </generated-details>\n"
m=re.sub(r"// <generated-details.*?// </generated-details>\n",det,m,flags=re.S)
media=sorted(f[:-5] for f in os.listdir(os.path.join(root,'content','media')) if f.endswith('.json')) if os.path.isdir(os.path.join(root,'content','media')) else []
med="// <generated-media: scripts/gen-content-index.py>\n"+"".join(f"import m_{x} from '../../../content/media/{x}.json';\n" for x in media)
med+="const MEDIA_FILES: unknown[] = ["+", ".join(f"m_{x}" for x in media)+"];\n// </generated-media>\n"
m=re.sub(r"// <generated-media.*?// </generated-media>\n",med,m,flags=re.S); open(mp,'w').write(m)
if '// <generated' in s:
    s=re.sub(r"// <generated.*?// </generated>\n",imp,s,flags=re.S)
else:
    s=re.sub(r"import bb001Detail from[^\n]*\n","",s)
    s=re.sub(r"import (fizzFrontier|colaWars|spinCycle|heatCheck|sneakerWars|bb00\d\w+) from[^\n]*\n","",s)
    s=s.replace("import logoManifest from '../../../content/logos.json';\n","import logoManifest from '../../../content/logos.json';\n"+imp)
    s=re.sub(r"export const SCENARIOS: Scenario\[\] = \[.*?\];","export const SCENARIOS: Scenario[] = SCENARIO_FILES.map((x) => parseScenario(x));",s,flags=re.S)
    s=re.sub(r"export const CAMPAIGN_DETAILS: CampaignDetail\[\] = [^;]*;","export const CAMPAIGN_DETAILS: CampaignDetail[] = DETAIL_FILES.map((d) => CampaignDetail.parse(d));",s)
open(p,'w').write(s); print(len(core+camp),'scenarios',len(details),'details')
import subprocess
subprocess.run(['npx','tsx','scripts/gen-catalog.ts'],cwd=root,check=True)
