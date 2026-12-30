/** The glasses of water drunk today: a count tied to one local day. No I/O here. */
export interface Tally {
  /** The local day the count belongs to, YYYY-MM-DD. */
  day: string;
  count: number;
}

/** The visitor's local day, YYYY-MM-DD (not UTC: a glass drunk at 00:30 belongs to the new day). */
export function localDay(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Today's count from what was kept: zero when nothing was kept, it is broken, or from another day. */
export function todayCount(kept: string | null, today: string): number {
  if (!kept) return 0;
  try {
    const tally = JSON.parse(kept) as Partial<Tally>;
    if (tally.day !== today) return 0;
    const count = Number(tally.count);
    return Number.isInteger(count) && count > 0 ? count : 0;
  } catch {
    return 0;
  }
}

export const addGlass = (count: number) => count + 1;
/** Never below zero. */
export const undoGlass = (count: number) => Math.max(0, count - 1);

export const keep = (day: string, count: number): string => JSON.stringify({ day, count });

export const STORAGE_KEY = 'water-glasses';
