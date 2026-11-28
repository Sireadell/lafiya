import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { startApp, until } from './harness.js';

const app = await startApp();
after(() => app.done());

test('without live location in the kit the app starts and works as before', async () => {
  await until(() => /Next check-in/.test(app.all()), 4000, 'main screen');
  assert.equal(app.glasses.moveTo, undefined);
});
