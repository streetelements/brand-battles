"""Add a labeled overhead rebase for one company when it enters a later campaign stage.

Usage: python3 scripts/stage-relief.py <scenario-file-prefix e.g. bb066-s04> <companyId> <factorBp e.g. 8500>

Used when careful play fails late in a full campaign because overhead carried from earlier stages
outgrows the later stage. Standalone play is unaffected (entry rules only run in campaigns). The
rule never takes cash. Rerunning replaces an earlier relief rule for the same company.
"""
import json, glob, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
prefix, cid, bp = sys.argv[1], sys.argv[2], int(sys.argv[3])
f = glob.glob(os.path.join(ROOT, 'content', 'scenarios', f'{prefix}*.json'))[0]
raw = open(f).read(); d = json.loads(raw)
name = next(c['name'] for c in d['companies'] if c['id'] == cid)
adj = d['campaignEntry']['adjust']
adj[:] = [a for a in adj if not (a.get('companyId') == cid and a['note'].startswith('Era adjustment'))]
if len(adj) >= 10:
    def weight(a):
        e = a['effects']
        if len(e) == 1 and e[0]['op'] == 'add' and e[0]['field'] not in ('cashCents', 'fixedCostCents'): return abs(e[0]['value'])
        return 10**9
    adj.remove(min(adj, key=weight))
adj.append({"note": f"Era adjustment for {name}: overhead rebased for this period (gameplay normalization, not a historical claim).",
            "target": "both", "companyId": cid,
            "effects": [{"op": "multiply", "target": "self", "field": "fixedCostCents", "factorBp": bp}]})
second = raw.split('\n')[1]; ind = len(second) - len(second.lstrip(' ')) or None
open(f, 'w').write(json.dumps(d, indent=ind, ensure_ascii=False) + ('\n' if raw.endswith('\n') else ''))
print('relief', os.path.basename(f), cid, bp)
