import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

// Exercise the exact model shipped in the standalone page, without the DOM.
const html = readFileSync(new URL('./index.html',import.meta.url),'utf8');
const model = html.split('<script id="model">')[1].split('</script>')[0];
const {schedule, presets, policies} = runInNewContext(model+';({schedule, presets, policies})');
const order = run => run.map(t => 'ABCDEF'[t.id]).join('');
const waits = (preset, id) => Array.from(policies, p =>
  schedule(presets[preset],p).find(t => t.id===id).wait);

test('the urgent task advances, at a cost to the export', () => {
  assert.deepEqual(waits('urgent',3),[8,1,1]);
  assert.deepEqual(waits('urgent',1),[3,11,11]);
});
test('aging advances a long-waiting export', () => {
  assert.deepEqual(waits('aging',1),[3,13,6]);
});
test('equal priority falls back to arrival, then input order', () => {
  for (const p of policies) assert.equal(order(schedule(presets.tie,p)), 'ACDBEF');
});
test('the permit stays idle until work arrives and never preempts a holder', () => {
  for (const p of policies) {
    const run = schedule([[3,4,8],[4,1,1],[11,1,1]],p);
    assert.deepEqual(Array.from(run,t=>t.start),[3,7,11]);
  }
});
test('one permit, exactly one turn per task, no lost work or avoidable idle gaps', () => {
  let seed=17;
  const random = n => ((seed = seed*16807 % 2147483647) % n);
  for (let i=0;i<500;i++) {
    const rows = Array.from({length:6},()=>[random(13),1+random(6),1+random(9)]);
    for (const p of policies) {
      const run=schedule(rows,p);
      assert.equal(run.length,rows.length);
      const remaining = new Set(rows.keys());
      let time=0;
      for (const t of run) {
        assert.equal(t.start, Math.max(time,Math.min(...Array.from(remaining,k=>rows[k][0]))));
        assert.ok(remaining.delete(t.id));
        assert.ok(t.start>=rows[t.id][0]);
        assert.equal(t.end-t.start,rows[t.id][1]);
        assert.equal(t.wait,t.start-rows[t.id][0]);
        time=t.end;
      }
    }
  }
});
