import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSalon } from '../src/salon.mjs';

test('the salon is open Tuesday to Saturday, closed on Sunday and Monday', async () => {
  const { openingHours } = await readSalon();
  assert.deepEqual(openingHours, {
    monday: null,
    tuesday: { open: '09:00', close: '18:00' },
    wednesday: { open: '09:00', close: '18:00' },
    thursday: { open: '09:00', close: '18:00' },
    friday: { open: '09:00', close: '18:00' },
    saturday: { open: '09:00', close: '18:00' },
    sunday: null,
  });
});

test('every open day has valid times, opening before closing', async () => {
  const days = Object.entries((await readSalon()).openingHours);
  assert.equal(days.length, 7);
  for (const [day, hours] of days) {
    if (hours === null) continue;
    assert.match(hours.open, /^([01]\d|2[0-3]):[0-5]\d$/, day);
    assert.match(hours.close, /^([01]\d|2[0-3]):[0-5]\d$/, day);
    assert.ok(hours.open < hours.close, day);
  }
});

test('the salon has a phone number', async () => {
  const { phone } = await readSalon();
  assert.match(phone, /^\+48( \d{3}){3}$/);
});
