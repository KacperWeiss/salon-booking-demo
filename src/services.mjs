// The salon's services, read from data/services.json.
import { readFile } from 'node:fs/promises';

const FILE = new URL('../data/services.json', import.meta.url);

/** All services: { id, name, category, minutes, price }, in the order of the file. */
export async function listServices() {
  return JSON.parse(await readFile(FILE, 'utf8'));
}

/** Services grouped by category, both in the order of the file: [{ category, services }]. */
export function byCategory(services) {
  const groups = new Map();
  for (const service of services) {
    if (!groups.has(service.category)) groups.set(service.category, []);
    groups.get(service.category).push(service);
  }
  return [...groups].map(([category, items]) => ({ category, services: items }));
}

/** 30 -> "30 min", 60 -> "1 h", 150 -> "2 h 30 min" */
export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} h`, rest && `${rest} min`].filter(Boolean).join(' ');
}
