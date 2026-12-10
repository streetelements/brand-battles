"""Applies Executive campaign bridge loans (sideCampaignLoanCents) to campaign stages after the first.

Usage:
  python3 scripts/apply-campaign-loans.py /tmp/cp_a.log /tmp/cp_b.log   # merge tuner output, then apply
  python3 scripts/apply-campaign-loans.py                                # re-apply the record (after regenerating a campaign)

The record lives in content/generators/balance/campaign-loans.json ({"BB001": {"coca-cola": 3500000}}).
A scenario file whose loans change gets its version bumped, because Executive and Legend campaign saves
replay differently. Run scripts/gen-content-index.py afterwards to refresh the catalog."""
import glob, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REC = os.path.join(ROOT, 'content', 'generators', 'balance', 'campaign-loans.json')
rec = json.load(open(REC)) if os.path.exists(REC) else {}
for log in sys.argv[1:]:
    for line in open(log):
        line = line.strip()
        if not line.startswith('{'): continue
        r = json.loads(line)
        if r.get('principalCents'): rec.setdefault(r['cid'], {})[r['side']] = r['principalCents']
        elif r['cid'] in rec: rec[r['cid']].pop(r['side'], None)
rec = {k: dict(sorted(v.items())) for k, v in sorted(rec.items()) if v}
json.dump(rec, open(REC, 'w'), indent=1); open(REC, 'a').write('\n')

changed = 0
for cid, sides in rec.items():
    d = json.load(open(os.path.join(ROOT, 'content', 'campaigns', f'{cid}.json')))
    for entry in d['scenarios']:
        if entry['order'] == 1: continue  # the first stage is never carried, and has its own leveraged start
        p = os.path.join(ROOT, 'content', 'scenarios', entry['slug'] + '.json')
        raw = open(p).read(); sc = json.loads(raw)
        touched = False
        for diff in ('executive', 'legend'):
            prof = sc['difficultyProfiles'].get(diff)
            if not prof: continue
            want = dict(sorted({**prof.get('sideCampaignLoanCents', {}), **sides}.items()))
            if prof.get('sideCampaignLoanCents') != want:
                prof['sideCampaignLoanCents'] = want; touched = True
        if touched:
            sc['version'] += 1; changed += 1
            indent = 2 if '\n  "' in raw else None
            open(p, 'w').write(json.dumps(sc, indent=indent, ensure_ascii=False) + '\n')
print(f'{sum(len(v) for v in rec.values())} side loans recorded, {changed} scenario files updated')
