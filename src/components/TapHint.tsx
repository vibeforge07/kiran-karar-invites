import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { invite } from '../content/invite';
import { PLAN, isGated, leftBelow, useDeck } from '../lib/deck';
import { useLang } from '../lib/lang';
import './TapHint.css';

/** The line for the step the guest is on: what the next tap will do. */
function lineFor(lang: 'bn' | 'en', id: string, step: number, last: boolean): string | null {
  const t = invite[lang].taps;
  if (id === 'footer') return null; // the last screen: taps only throw flowers
  if (last) return t.next;
  if (id === 'events') return step === 0 ? t.eventsOpen : t.eventsNext;
  const steps = (t as unknown as Record<string, readonly string[] | undefined>)[id];
  return steps?.[step] ?? t.next;
}

/** A finger that taps, and words for what the tap does. Shown only when the card is waiting. */
export function TapHint() {
  const d = useDeck();
  const { lang } = useLang();
  const plan = PLAN[d.index];
  const atEnd = d.step >= plan.stops.length - 1;
  // a tall screen with more to read below says so until its end is in view
  const [more, setMore] = useState(false);
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(`.page-scroll[data-page="${plan.id}"]`);
    if (!page) {
      setMore(false);
      return;
    }
    const check = () => setMore(leftBelow(plan.id) > 12);
    check();
    page.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      page.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [plan.id, d.step, d.busy]);
  const readOn = atEnd && more && plan.id !== 'footer';
  const text = !d.started ? null : readOn ? invite[lang].taps.readMore : lineFor(lang, plan.id, d.step, atEnd);
  // a gated step (the bride's door) shows its hint beside its own control
  const show = !!text && !d.busy && !isGated(d.index, d.step);
  const key = `${plan.id}-${d.step}-${readOn ? 'more' : 'go'}-${lang}`;

  return (
    <div className={`tap-hint-dock tap-hint-at-${plan.id}`} aria-live="polite">
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            key={key}
            className="tap-hint"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.18 } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <span className="tap-hint-finger" aria-hidden="true">
              <span className="tap-hint-ring" />
              <svg viewBox="0 0 24 24">
                <path
                  d="M9.2 11.4V5.6a1.6 1.6 0 0 1 3.2 0v5.1l.1-1.1a1.5 1.5 0 0 1 3 .2v1.2a1.5 1.5 0 0 1 3 .2v.8a1.4 1.4 0 0 1 2.8.2v3.8c0 3.4-2.4 6-5.8 6h-1.2c-1.9 0-3.4-.8-4.5-2.3l-3.3-4.6a1.5 1.5 0 0 1 2.3-1.9l.4.4Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="tap-hint-text">{text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default TapHint;
