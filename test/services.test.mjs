import { test } from 'node:test';
import assert from 'node:assert/strict';
import { byCategory, formatDuration, listServices } from '../src/services.mjs';

test('every service has a unique id, a name, a category, a time and a price', async () => {
  const services = await listServices();
  assert.ok(services.length > 0);
  assert.equal(new Set(services.map((s) => s.id)).size, services.length);
  for (const s of services) {
    assert.ok(s.name && s.category, s.id);
    assert.ok(Number.isInteger(s.minutes) && s.minutes > 0, s.id);
    assert.ok(s.price > 0, s.id);
  }
});

test('byCategory keeps the order of the services', () => {
  const groups = byCategory([{ id: 'a', category: 'Cut' }, { id: 'b', category: 'Color' }, { id: 'c', category: 'Cut' }]);
  assert.deepEqual(groups.map((g) => [g.category, g.services.map((s) => s.id)]), [['Cut', ['a', 'c']], ['Color', ['b']]]);
});

test('formatDuration shows hours and minutes', () => {
  assert.equal(formatDuration(30), '30 min');
  assert.equal(formatDuration(60), '1 h');
  assert.equal(formatDuration(150), '2 h 30 min');
});
