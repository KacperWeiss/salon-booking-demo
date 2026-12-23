// The salon's phone and opening hours, read from data/salon.json.
import { readFile } from 'node:fs/promises';

const FILE = new URL('../data/salon.json', import.meta.url);

/**
 * The salon: { phone, openingHours }. openingHours maps each lowercase English weekday
 * to { open, close }, or to null when closed. Times are "HH:MM", Europe/Warsaw local time.
 */
export async function readSalon() {
  return JSON.parse(await readFile(FILE, 'utf8'));
}
