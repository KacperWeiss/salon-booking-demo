import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.mjs';
import { servicesPage } from '../src/page.mjs';

const app = createApp();
let url;

before(async () => {
  await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${app.address().port}`;
});
after(() => app.close());

test('the page lists the services with time and price', async () => {
  const response = await fetch(url);
  const page = await response.text();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(page, /Highlights<\/span>\s*<span class="time">2 h 30 min<\/span>\s*<span class="price">€110/);
});

test('GET /api/services returns the services as JSON', async () => {
  const response = await fetch(`${url}/api/services`);
  const services = await response.json();
  assert.equal(response.status, 200);
  assert.deepEqual(services[0], { id: 'womens-cut', name: "Women's haircut", category: 'Cut', minutes: 60, price: 45 });
});

test('the style is served', async () => {
  const response = await fetch(`${url}/style.css`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/css/);
});

test('an unknown address is 404, another method is 405', async () => {
  assert.equal((await fetch(`${url}/nope`)).status, 404);
  assert.equal((await fetch(`${url}/api/services`, { method: 'POST' })).status, 405);
});

test('names are escaped in the page', () => {
  const page = servicesPage([{ id: 'x', name: '<b>Cut</b>', category: 'A & B', minutes: 30, price: 1 }]);
  assert.match(page, /&lt;b&gt;Cut&lt;\/b&gt;/);
  assert.match(page, /A &amp; B/);
});
