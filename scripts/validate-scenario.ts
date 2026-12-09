import { safeParseScenario } from '@bb/schema';
import { readFileSync } from 'node:fs';
const r = safeParseScenario(JSON.parse(readFileSync(process.argv[2]!, 'utf8')));
console.log(r.success ? 'VALID' : JSON.stringify(r.error.issues.slice(0, 8), null, 1));
