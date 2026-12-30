import { useEffect, useState } from 'react';
import { useT } from '@/platform/i18n.ts';
import { addGlass, keep, localDay, STORAGE_KEY, todayCount, undoGlass } from './domain.ts';
import { waterTexts } from './texts.ts';

/** How many glasses are drawn; beyond, the number alone says it. */
const DRAWN = 24;

function read(): number {
  try {
    return todayCount(window.localStorage.getItem(STORAGE_KEY), localDay(new Date()));
  } catch {
    return 0;
  }
}

function write(count: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, keep(localDay(new Date()), count));
  } catch {
    // Storage refused (private mode, full): the count still works until the page is closed.
  }
}

export function WaterCount() {
  const t = useT(waterTexts);
  // Unknown until the browser has read what it kept: the server cannot know it.
  const [count, setCount] = useState<number | null>(null);
  // Only a glass just added fills before the eyes; a reload shows them full.
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setCount(read());
    // Coming back to the page the next morning: today's count, not yesterday's.
    const refresh = () => {
      if (document.visibilityState === 'visible') {
        setCount(read());
        setAdded(false);
      }
    };
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  const change = (next: (n: number) => number) => {
    const value = next(read());
    write(value);
    setCount(value);
    setAdded(next === addGlass);
  };

  const ready = count !== null;
  const n = count ?? 0;
  const said = n === 0 ? t('zero') : n === 1 ? t('one') : t('many', { n });

  return (
    <section className="water" aria-labelledby="water-title">
      <h1 id="water-title">{t('title')}</h1>
      <p className="water-count" aria-live="polite" aria-atomic="true">
        <span className="water-number">{ready ? n : '–'}</span>
        <span className="water-said">{ready ? said : ' '}</span>
      </p>
      <ul className="water-glasses" aria-label={t('glasses')} hidden={n === 0}>
        {Array.from({ length: Math.min(n, DRAWN) }, (_, i) => (
          <li key={i} className={added && i === n - 1 ? 'new' : undefined}>
            <Glass />
          </li>
        ))}
      </ul>
      <div className="water-actions">
        <button type="button" className="add" disabled={!ready} onClick={() => change(addGlass)}>
          {t('add')}
        </button>
        <button
          type="button"
          className="undo"
          disabled={!ready}
          // At zero it stays focusable (a disabled button would drop the keyboard focus) but does nothing.
          aria-disabled={n === 0}
          onClick={() => n > 0 && change(undoGlass)}
        >
          {t('undo')}
        </button>
      </div>
      <p className="water-note">{t('note')}</p>
    </section>
  );
}

function Glass() {
  return (
    <svg viewBox="0 0 24 32" width="24" height="32" aria-hidden="true" focusable="false">
      <path className="water-fill" d="M5.6 12 H18.4 L17 28.5 H7 Z" />
      <path className="water-rim" d="M3 3 H21 L18.5 29.5 H5.5 Z" />
    </svg>
  );
}
