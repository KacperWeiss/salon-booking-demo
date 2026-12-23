// The web server: the services page, its style and a small JSON API.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { listServices } from './services.mjs';
import { servicesPage } from './page.mjs';

const STYLE = new URL('../public/style.css', import.meta.url);

const html = (body) => ({ status: 200, type: 'text/html; charset=utf-8', body });
const json = (value, status = 200) => ({ status, type: 'application/json; charset=utf-8', body: JSON.stringify(value) });

const routes = {
  '/': async () => html(servicesPage(await listServices())),
  '/style.css': async () => ({ status: 200, type: 'text/css; charset=utf-8', body: await readFile(STYLE, 'utf8') }),
  '/api/services': async () => json(await listServices()),
};

async function answer(request) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (!Object.hasOwn(routes, pathname)) return json({ error: 'Not found' }, 404);
  if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  return routes[pathname]();
}

/** The server, not listening yet. */
export function createApp() {
  return createServer(async (request, response) => {
    let result;
    try {
      result = await answer(request);
    } catch (error) {
      console.error(error);
      result = json({ error: 'Something went wrong' }, 500);
    }
    response.writeHead(result.status, { 'content-type': result.type }).end(result.body);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, '127.0.0.1', () => console.log(`The Corner Salon: http://localhost:${port}`));
}
