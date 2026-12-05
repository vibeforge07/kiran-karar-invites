import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { PinnedScene, useSceneProgress, useWindow, InkTitle, Flourish } from '../components/Scene';
import { toBnDigits } from '../lib/bn';
import { useDeck, useSectionActive } from '../lib/deck';
import { shower } from '../components/Petals';
import { useLang } from '../lib/lang';
import './Events.css';

const ROLL: [number, number] = [0.08, 0.2];
const SLIDE: [number, number] = [0.22, 0.91];

/**
 * Scroll position (0..1) to a panel position (0..n-1) that rests on each
 * ceremony for a while and eases between them, like turning a scroll by hand.
 */
function rest(s: number, n: number): number {
  if (n < 2) return 0;
  const v = Math.min(1, Math.max(0, s)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(v));
  const f = Math.min(1, Math.max(0, (v - i - 0.28) / 0.44));
  return i + f * f * (3 - 2 * f);
}

/** ‹ and ›: small round arrows either side of the count. */
function Arrow({ dir, label, disabled, onGo }: { dir: -1 | 1; label: string; disabled: boolean; onGo: (el: HTMLElement) => void }) {
  return (
    <button
      type="button"
      className={`ev-arrow ev-arrow-${dir < 0 ? 'prev' : 'next'}`}
      aria-label={label}
      disabled={disabled}
      data-stay=""
      onClick={(e) => onGo(e.currentTarget)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={dir < 0 ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5'} />
      </svg>
    </button>
  );
}

/**
 * অনুষ্ঠান as a painted pata scroll: a tap rolls the two rollers apart, and
 * each tap after that brings the next ceremony. The arrows go back and forth.
 */
export function Events() {
  const { lang } = useLang();
  const t = invite[lang].events;
  const taps = invite[lang].taps;
  const n = t.items.length;
  const ref = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const p = useSceneProgress();
  const deck = useDeck();
  const onScreen = useSectionActive();
  const dist = useMotionValue(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => {
      const tr = trackRef.current;
      const first = tr?.firstElementChild as HTMLElement | null;
      if (!tr || !first) return;
      dist.set(first.offsetWidth * Math.max(0, n - 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (windowRef.current) ro.observe(windowRef.current);
    return () => ro.disconnect();
  }, [dist, n]);

  const title = useWindow(p, 0, 0.08);
  const flourish = useWindow(p, 0.03, 0.1);
  const roll = useWindow(p, ROLL[0], ROLL[1]);
  const slide = useWindow(p, SLIDE[0], SLIDE[1]);
  // rollers meet in the middle, then roll out to the edges (pure CSS lengths, no measuring)
  const rodInset = useTransform(roll, (r) => `calc((50cqw - var(--rod)) * ${(1 - r).toFixed(4)})`);
  const rodInsetR = useTransform(roll, (r) => `calc((50cqw - var(--rod)) * ${(r - 1).toFixed(4)})`);
  const clip = useTransform(roll, (r) => `inset(0 ${50 * (1 - r)}% 0 ${50 * (1 - r)}%)`);
  const trackX = useTransform([slide, dist], ([s, d]: number[]) => (n < 2 ? 0 : (-rest(s, n) / (n - 1)) * d));
  const countIn = useTransform(p, [0.18, 0.24], [0, 1]);
  const navEvents = useTransform(countIn, (v) => (v > 0.5 ? 'auto' : 'none'));

  useMotionValueEvent(slide, 'change', (v) => {
    if (n < 2) return;
    const i = Math.round(rest(v, n));
    setActive((a) => (a === i ? a : i));
  });

  const fmtCount = (num: number) => (lang === 'bn' ? toBnDigits(num) : String(num));

  // deck step 1 is the first ceremony, step n the last (lib/deck.tsx)
  const here = onScreen ? deck.step : 0;
  const go = (dir: -1 | 1) => (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    shower(r.left + r.width / 2, r.top + r.height / 2, 16, 0.8);
    deck.goStep(here + dir);
  };

  return (
    <PinnedScene id="events" className="ev" sceneRef={ref}>
      <div className="alpona-mark ev-mark ev-mark-a" />
      <div className="alpona-mark ev-mark ev-mark-b" />

      <div className="ev-head">
        <InkTitle progress={title}>{t.title}</InkTitle>
        <Flourish progress={flourish} className="ev-flourish" />
      </div>

      <div className="ev-scroll">
        <motion.div className="ev-cloth" style={{ clipPath: clip, WebkitClipPath: clip }}>
          <span className="ev-band ev-band-top" aria-hidden="true" />
          <div className="ev-window" ref={windowRef}>
            <motion.ol className="ev-track" ref={trackRef} style={{ x: trackX }}>
              {t.items.map((e, i) => (
                <li key={e.id} className={`ev-panel ev-${e.id} ${i === active ? 'is-on' : ''}`}>
                  <figure className="ev-pic">
                    <Img srcs={[`${e.image}-soft`, e.image]} alt={e.name} className="ev-img" />
                  </figure>
                  <div className="ev-meta">
                    <h3 className={`ev-name ${e.name.length > 9 ? 'is-long' : ''}`}>{e.name}</h3>
                    <p className="ev-day">{e.day}</p>
                    <p className="ev-time">{e.time}</p>
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>
          <span className="ev-band ev-band-bottom" aria-hidden="true" />
        </motion.div>
        <motion.span className="ev-rod ev-rod-l" style={{ x: rodInset }} aria-hidden="true" />
        <motion.span className="ev-rod ev-rod-r" style={{ x: rodInsetR }} aria-hidden="true" />
      </div>

      {n > 1 && (
        <motion.div className="ev-nav" style={{ opacity: countIn, pointerEvents: navEvents }}>
          <Arrow dir={-1} label={taps.prevEvent} disabled={here <= 1} onGo={go(-1)} />
          <p className="ev-count" aria-live="polite">
            <span>{fmtCount(active + 1)}</span> / {fmtCount(n)}
          </p>
          <Arrow dir={1} label={taps.nextEvent} disabled={here < 1 || here >= n} onGo={go(1)} />
        </motion.div>
      )}
    </PinnedScene>
  );
}

export default Events;
