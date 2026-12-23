import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listHairdressers } from '../src/hairdressers.mjs';
import { listServices } from '../src/services.mjs';

test("the hairdressers are in the order of the salon's list", async () => {
  assert.deepEqual(await listHairdressers(), [
    { id: 'anna', name: 'Anna', bestAt: 'wedding hairstyles', services: ['womens-cut', 'blow-dry', 'wedding'] },
    { id: 'marta', name: 'Marta', bestAt: 'color', services: ['womens-cut', 'full-color', 'highlights'] },
    { id: 'tom', name: 'Tom', bestAt: "men's haircuts", services: ['mens-cut', 'kids-cut'] },
  ]);
});

test('every hairdresser has a unique id and does only services that exist', async () => {
  const hairdressers = await listHairdressers();
  const serviceIds = new Set((await listServices()).map((s) => s.id));
  assert.equal(new Set(hairdressers.map((h) => h.id)).size, hairdressers.length);
  for (const h of hairdressers) {
    assert.ok(h.name && h.bestAt, h.id);
    assert.ok(h.services.length > 0, h.id);
    assert.equal(new Set(h.services).size, h.services.length, h.id);
    for (const id of h.services) assert.ok(serviceIds.has(id), `${h.id}: ${id}`);
  }
});

test('every service has at least one hairdresser', async () => {
  const done = new Set((await listHairdressers()).flatMap((h) => h.services));
  for (const s of await listServices()) assert.ok(done.has(s.id), s.id);
});
