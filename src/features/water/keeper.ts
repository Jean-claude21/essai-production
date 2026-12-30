import { keep, todayCount } from './domain.ts';

/** The part of `localStorage` the counter uses. */
export interface Shelf {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * Keeps today's count in the browser's storage when it works, and always in memory: when the
 * browser refuses to keep data (private mode, storage full or blocked), the count still goes up
 * and down until the page is closed. `shelf` returns the storage, or throws when it is refused.
 */
export function createKeeper(shelf: () => Shelf, key: string) {
  let memory: string | null = null;
  // Once the storage has failed, what it holds may be stale: memory is the truth until the page closes.
  let storageWorks = true;

  return {
    read(today: string): number {
      if (storageWorks) {
        try {
          memory = shelf().getItem(key);
        } catch {
          storageWorks = false;
        }
      }
      return todayCount(memory, today);
    },
    write(today: string, count: number) {
      memory = keep(today, count);
      if (!storageWorks) return;
      try {
        shelf().setItem(key, memory);
      } catch {
        storageWorks = false;
      }
    },
  };
}
