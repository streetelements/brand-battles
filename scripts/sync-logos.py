"""Point every real company at its supplied logo file (content/logos.json) and drop references to files that do not exist."""
import json, glob, os, sys
sys.path.insert(0, 'content/generators')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(os.path.join(ROOT, 'content/logos.json')))
BY_ID = {'monster': 'monster-energy', 'wingstop': 'wingstop', 'buffalo-wild-wings': 'buffalo-wild-wings', 'death-row': 'death-row-records', 'bad-boy': 'bad-boy-records', 'usfl': 'united-states-football-league', 'gimbels': 'gimbels', 'hearst-journal': 'hearst-communications'}
def save(f, d):
    raw = open(f).read(); second = raw.split('\n')[1] if '\n' in raw else ''
    ind = len(second) - len(second.lstrip(' ')) or None
    out = json.dumps(d, indent=ind, ensure_ascii=False) + ('\n' if raw.endswith('\n') else '')
    open(f, 'w').write(out)
def orig(key): return (man.get(key) or {}).get('files', {}).get('original')
changed = 0
for f in sorted(glob.glob(os.path.join(ROOT, 'content/scenarios/*.json'))):
    d = json.load(open(f)); before = json.dumps(d)
    if not d.get('fictional'):
        for c in d['companies']:
            key = (c.get('logo') or {}).get('file', '').split('/')[0] or BY_ID.get(c['id'])
            o = orig(key)
            if o: c['logo'] = {'file': o, 'rights': (c.get('logo') or {}).get('rights', 'pending')}
            elif 'logo' in c: del c['logo']
    if json.dumps(d) != before:
        save(f, d); changed += 1
for f in sorted(glob.glob(os.path.join(ROOT, 'content/campaigns/BB*.json'))):
    d = json.load(open(f)); before = json.dumps(d)
    for c in d.get('companies', []):
        key = c.get('logo') or BY_ID.get(c['id'])
        if orig(key): c['logo'] = key
        elif 'logo' in c: del c['logo']
    if json.dumps(d) != before:
        save(f, d); changed += 1
reg = json.load(open(os.path.join(ROOT, 'content/registry/campaigns.json')))
for r in reg:
    det = os.path.join(ROOT, f"content/campaigns/{r['id']}.json")
    if os.path.exists(det):
        keys = [c['logo'] for c in json.load(open(det)).get('companies', []) if c.get('logo')]
        if keys != r.get('logos'): r['logos'] = keys; changed += 1
save(os.path.join(ROOT, 'content/registry/campaigns.json'), reg)
print('files changed', changed)
