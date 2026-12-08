import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { invite } from '../content/invite';
import { PLAN, useDeck } from '../lib/deck';
import { toBnDigits } from '../lib/bn';
import { useLang } from '../lib/lang';
import './PageMenu.css';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * ☰ in the top-left corner: a paper list of every page of the card, so a
 * guest can go straight to the ceremonies or the venue without tapping
 * through the rest. A page picked here plays from its start.
 */
export function PageMenu() {
  const d = useDeck();
  const { lang } = useLang();
  const t = invite[lang].menu;
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);

  // Escape closes; focus moves into the list and back to the button
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    const f = window.setTimeout(() => list.current?.querySelector<HTMLButtonElement>('.pm-on, button')?.focus(), 80);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.clearTimeout(f);
    };
  }, [open]);

  if (!d.started) return null;

  const close = () => {
    setOpen(false);
    btn.current?.focus({ preventScroll: true });
  };
  const pick = (i: number) => {
    setOpen(false);
    d.goTo(i);
  };
  const num = (n: number) => (lang === 'bn' ? toBnDigits(n) : String(n));

  return (
    <div className="pm" data-stay="">
      <button
        ref={btn}
        type="button"
        className={`pm-btn ${open ? 'is-open' : ''}`}
        aria-label={open ? t.close : t.open}
        aria-expanded={open}
        aria-controls="pm-panel"
        onClick={() => (open ? close() : setOpen(true))}
      >
        <span className="pm-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="shade"
              className="pm-shade"
              aria-hidden="true"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.nav
              key="panel"
              id="pm-panel"
              className="pm-panel"
              aria-label={t.title}
              initial={{ x: '-104%' }}
              animate={{ x: '0%' }}
              exit={{ x: '-104%' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div className="pm-head">
                <p className="pm-title">{t.title}</p>
                <span className="pm-rule" aria-hidden="true" />
              </div>
              <ol className="pm-list" ref={list}>
                {PLAN.map((p, i) => {
                  const here = i === d.index;
                  return (
                    <motion.li
                      key={p.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: EASE, delay: 0.12 + i * 0.035 }}
                    >
                      <button
                        type="button"
                        className={`pm-item ${here ? 'pm-on' : ''}`}
                        aria-current={here ? 'page' : undefined}
                        onClick={() => pick(i)}
                      >
                        <span className="pm-num">{num(i + 1)}</span>
                        <span className="pm-name">{t.pages[p.id as keyof typeof t.pages] ?? p.id}</span>
                      </button>
                    </motion.li>
                  );
                })}
              </ol>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PageMenu;
