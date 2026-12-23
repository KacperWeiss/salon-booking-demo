// The salon's hairdressers, read from data/hairdressers.json.
import { readFile } from 'node:fs/promises';

const FILE = new URL('../data/hairdressers.json', import.meta.url);

/**
 * All hairdressers: { id, name, bestAt, services }, where services holds service ids.
 * The order of the file is the salon's list order, which breaks ties for "Any hairdresser".
 */
export async function listHairdressers() {
  return JSON.parse(await readFile(FILE, 'utf8'));
}
