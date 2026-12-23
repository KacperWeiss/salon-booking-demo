// The HTML of the public page.
import { byCategory, formatDuration } from './services.mjs';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => ENTITIES[c]);

const serviceRow = (service) => `
        <li>
          <span class="name">${escapeHtml(service.name)}</span>
          <span class="time">${formatDuration(service.minutes)}</span>
          <span class="price">€${service.price}</span>
        </li>`;

const categorySection = ({ category, services }) => `
      <section>
        <h2>${escapeHtml(category)}</h2>
        <ul class="services">${services.map(serviceRow).join('')}
        </ul>
      </section>`;

export function servicesPage(services) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Services - The Corner Salon</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <header>
      <h1>The Corner Salon</h1>
      <p>Cuts, color and styling. Open Tuesday to Saturday, 9:00 to 18:00.</p>
    </header>
    <main>${byCategory(services).map(categorySection).join('')}
    </main>
    <footer>To book a visit, call us or drop in.</footer>
  </body>
</html>
`;
}
