import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { startApp, until } from './harness.js';

const app = await startApp({ live: true });
after(() => app.done());

test('a paired lens asks the phone for live location and tells the server when the wearer moves', async () => {
  await until(() => app.glasses.moveTo, 4000, 'live location on');
  assert.equal(app.glasses.liveOpts.accuracy, 'high');
  app.glasses.moveTo(6.5, 3.3);
  await until(() => app.sent('/api/heartbeat').some((r) => r.body.pos?.lat === 6.5), 4000, 'first position');
  const n = app.sent('/api/heartbeat').length;
  app.glasses.moveTo(6.50001, 3.30001); // about 1.5 m: no push, only the 30 s heartbeat or the next move
  await new Promise((r) => setTimeout(r, 200));
  assert.equal(app.sent('/api/heartbeat').length, n);
});
