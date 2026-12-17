// Run: node test.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src = /<script id="core">([\s\S]*?)<\/script>/.exec(readFileSync(new URL('index.html', import.meta.url), 'utf8'))[1];
const c = new Function(src + ';return {parseDistance,fmt,validDate,bests,sessions,toCSV,parseCSV}')();

assert.equal(c.parseDistance('15.42'), 1542);
assert.equal(c.parseDistance('15,4'), 1540);
assert.equal(c.parseDistance('15.429'), 1542);            // rounds down
for (const bad of ['', '0', '-3', 'abc', '1e3', '121', '1.2.3']) assert.equal(c.parseDistance(bad), null, bad);
assert.ok(c.validDate('2028-02-29'));
assert.ok(!c.validDate('2027-02-29'));

const list = [
  {id: 'a', date: '2026-05-02', athlete: 'O\'Neil, "Jo"', event: 'discus', kg: 1.75, cm: 4510},
  {id: 'b', date: '2026-05-01', athlete: '=SUM(A1)', event: 'javelin', kg: 0.8, cm: null},
  {id: 'c', date: '2026-05-01', athlete: 'Μαρία', event: 'shot', kg: 4, cm: 1203},
  {id: 'd', date: '2026-05-01', athlete: "'quoted", event: 'shot', kg: 4, cm: 1190},
];
assert.equal(c.bests(list), 4510);
assert.equal(c.bests([list[1]]), null);
assert.deepEqual(c.sessions(list).map(s => s.best), [1203, 4510]);
assert.ok(c.toCSV(list).includes("'=SUM(A1)"));            // not a live formula
assert.deepEqual(c.parseCSV(c.toCSV(list)), {good: list, skipped: 0});
const r = c.parseCSV('date,athlete,event,implement_kg,distance_m\n2026-05-01,Jo,shot,4,12.1\n2026-13-01,Jo,shot,4,12\n2026-05-01,Jo,toString,4,12\n', () => 'n');
assert.equal(r.good.length, 1); assert.equal(r.skipped, 2);
assert.ok(c.parseCSV('nope').error);
console.log('All checks passed');
