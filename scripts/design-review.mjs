// D3-S1GN's lock. David, Dec 27, 2026: "D3-S1GN should be on everything that needs a design eye."
// Visual files cannot go live after a change until she signs off on that exact version. This runs in the deploy path.
//   check:   node scripts/design-review.mjs
//   sign:    node scripts/design-review.mjs --approve "her words"   (only after a D3-S1GN review returns APPROVED)
//   David:   node scripts/design-review.mjs --david "his words"     (only when David himself says yes in chat)
// What is watched: design-review.config.json. What is on file: design-review.json.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const FILE = 'design-review.json', CONFIG = 'design-review.config.json', BASE = 'Live before the lock existed. Not reviewed by D3-S1GN.';
const fail = (m) => { console.error(m); process.exit(1); };
const sha = (b) => createHash('sha256').update(b).digest('hex');
// Globs: ** any folders, * within one folder, {a,b} either.
const glob = (g) => new RegExp('^' + g.replace(/[.+^$()|[\]\\]/g, '\\$&').replace(/\*\*\/|\*\*|\*|\{|\}|,/g, (t) => ({ '**/': '(?:.*/)?', '**': '.*', '*': '[^/]*', '{': '(?:', '}': ')', ',': '|' })[t]) + '$');
// Line endings are evened out for text, so Windows, Mac and Linux agree.
const hashFile = (f) => { const b = readFileSync(join(ROOT, f)); return sha(b.subarray(0, 8000).includes(0) ? b : Buffer.from(b.toString('latin1').replace(/\r\n/g, '\n'), 'latin1')).slice(0, 16); };
function scan() {
  const { watch, ignore = [] } = JSON.parse(readFileSync(join(ROOT, CONFIG), 'utf8')), on = watch.map(glob), off = ignore.map(glob);
  // Files git tracks or would add. Build output that git ignores never counts.
  const all = execFileSync('git', ['-c', 'safe.directory=*', 'ls-files', '-z', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }).split('\0');
  const files = {};
  for (const f of [...new Set(all)].filter((f) => f && (f === CONFIG || (on.some((r) => r.test(f)) && !off.some((r) => r.test(f))))).sort()) if (existsSync(join(ROOT, f)) && lstatSync(join(ROOT, f)).isFile()) files[f] = hashFile(f);
  if (Object.keys(files).length < 2) fail(`DESIGN LOCK: ${CONFIG} matches no visual files. Fix the paths.`);
  return { files, fingerprint: sha(Object.entries(files).map(([f, h]) => `${f}\0${h}\n`).join('')) };
}
const diff = (a = {}, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].sort().filter((f) => a[f] !== b[f]).map((f) => `${!a[f] ? 'added' : !b[f] ? 'removed' : 'changed'}: ${f}`);
const [flag, ...rest] = process.argv.slice(2), words = rest.join(' ').trim();
if (flag && !['--approve', '--david', '--baseline'].includes(flag)) fail(`Unknown option ${flag}.`);
let now; try { now = scan(); } catch (e) { fail(`DESIGN LOCK: could not read the watched files, so nothing ships. ${e.message}`); }
let old = null; if (existsSync(join(ROOT, FILE))) try { old = JSON.parse(readFileSync(join(ROOT, FILE), 'utf8')); } catch { fail(`DESIGN LOCK: ${FILE} is unreadable. Restore it from git.`); }
if (flag) {
  if (flag === '--baseline' && old) fail('A record is already on file. The baseline is only for the first install.');
  if (flag === '--approve' && words.length < 30) fail('Say what D3-S1GN looked at and why it passes.');
  if (flag === '--david' && !words) fail("Quote David's own words.");
  const covers = diff(old?.files, now.files), at = new Date().toISOString();
  const head = flag === '--baseline' ? { verdict: 'BASELINE', at, notes: BASE } : { by: flag === '--david' ? 'David' : 'D3-S1GN', verdict: 'APPROVED', at, notes: words, covers: covers.length ? covers : ['the whole watched set'] };
  writeFileSync(join(ROOT, FILE), JSON.stringify({ ...head, ...now }, null, 2) + '\n'); old = { ...head, ...now };
}
const signed = old && ((old.verdict === 'BASELINE' && old.notes === BASE) || (old.verdict === 'APPROVED' && ['D3-S1GN', 'David'].includes(old.by) && old.notes));
if (signed && old.fingerprint === now.fingerprint) { console.log(`Design lock: OK. ${Object.keys(now.files).length} visual files match the ${old.verdict === 'BASELINE' ? 'baseline (live before the lock, not reviewed)' : `version ${old.by} approved`}.`); process.exit(0); }
const what = signed ? diff(old.files, now.files) : [];
console.error(`DESIGN LOCK: ${!old ? `no ${FILE} on file` : !signed ? `${FILE} holds no valid sign-off` : 'visual files changed and D3-S1GN has not signed off on this version'}. Nothing was deployed.
${what.slice(0, 40).map((w) => `  ${w}`).join('\n')}${what.length > 40 ? `\n  and ${what.length - 40} more` : ''}
To clear it: have D3-S1GN review the change using .claude/agents/d3-s1gn.md. After she returns APPROVED, run
  node scripts/design-review.mjs --approve "her words"
and commit ${FILE} with the change. If David himself said yes in chat, use --david "his words" instead.`);
// Local preview has to work, or nobody could look at the change to review it.
if (['dev', 'types'].includes(process.env.WRANGLER_COMMAND)) { console.error('(Local preview only, so it keeps running. The deploy will stop.)'); process.exit(0); }
process.exit(1);
