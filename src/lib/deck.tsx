import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { animate, motionValue, type AnimationPlaybackControls, type MotionValue } from 'motion/react';
import { rain, shower } from '../components/Petals';
import { invite } from '../content/invite';

/** অনুষ্ঠান: title on arrival, a tap unrolls the pata, then one tap per ceremony (Events.tsx SLIDE window). */
function eventsPlan(n: number): SectionPlan {
  // arrival stops before the rollers part (Events ROLL starts at 0.08), so the first tap opens the whole pata
  const stops = [0.08, 0.24];
  for (let k = 1; k < n; k++) stops.push(0.22 + (0.69 * k) / (n - 1));
  return { id: 'events', stops, durations: [1.5, ...Array(Math.max(0, n - 1)).fill(1.1)], intro: 1.1 };
}

/**
 * The card plays by taps, one screen at a time. Every section has a list of
 * stops on its own 0..1 timeline (the same timeline the scenes were drawn
 * on). A tap plays the section to its next stop; after the last stop the next
 * tap brings in the next section. Nothing can be skipped: a tap while a step
 * is still playing only hurries that step to its end.
 */

export interface SectionPlan {
  id: string;
  /** progress at each resting point; the last one is the finished section */
  stops: number[];
  /** seconds to play from stop k to stop k + 1 */
  durations: number[];
  /** played on arrival (by the tap that brought the section in): seconds to reach stops[0] */
  intro?: number;
  /** steps that only a control marked [data-go] plays (the bride's door knocker); other taps just throw flowers */
  gate?: number[];
}

export const PLAN: SectionPlan[] = [
  // the cover plays by itself after the language pick: drop-in, then the sindoor fills the screen
  { id: 'top', stops: [0.62], durations: [] },
  { id: 'bride', stops: [0, 0.86], durations: [3.3], gate: [0] },
  { id: 'groom', stops: [0, 0.84], durations: [3.1] },
  { id: 'story', stops: [0, 0.51, 0.67, 0.84], durations: [2.6, 1.3, 1.3] },
  { id: 'families', stops: [0.2, 0.5, 0.7, 1], durations: [2.6, 1.1, 1.4], intro: 1.7 },
  eventsPlan(invite.bn.events.items.length),
  { id: 'letter', stops: [0, 1], durations: [2.4] },
  { id: 'schedule', stops: [0], durations: [], intro: 1.2 },
  { id: 'footer', stops: [0], durations: [], intro: 1.4 },
];

const SLIDE = 0.85;

/** The step on screen waits for its own control, not for any tap. */
export function isGated(index: number, step: number): boolean {
  return !!PLAN[index]?.gate?.includes(step);
}
/** after the pick: the cover's own drop-in (Opening.tsx), then the sindoor fills the screen */
const COVER_DROP = 2.3;
const COVER_FILL = 2.2;

/** A tall screen (the letter, the dates) still to be read below: how many pixels. */
export function leftBelow(id: string): number {
  const page = document.querySelector<HTMLElement>(`.page-scroll[data-page="${id}"]`);
  return page ? Math.max(0, page.scrollHeight - page.clientHeight - page.scrollTop) : 0;
}
const EASE_STEP = [0.45, 0, 0.3, 1] as const;

/** Clicks on these never move the card on (language, music, links, the arrows). */
const STAY = 'a, input, textarea, select, [data-stay], .lg';

interface DeckState {
  index: number;
  step: number;
  /** a step or a page turn is playing */
  busy: boolean;
  /** which way the last page turn went */
  dir: 1 | -1;
  started: boolean;
}

interface Deck extends DeckState {
  progress: (id: string) => MotionValue<number>;
  next: (at?: { x: number; y: number }) => void;
  prev: () => void;
  /** play a section (the current one) to one of its stops */
  goStep: (step: number) => void;
  /** jump straight to a page (the menu): it plays from its start, as on arrival */
  goTo: (index: number) => void;
}

const DeckCtx = createContext<Deck | null>(null);
const SectionCtx = createContext<string>('');

export function useDeck(): Deck {
  const d = useContext(DeckCtx);
  if (!d) throw new Error('useDeck outside DeckProvider');
  return d;
}

/** The current section's own 0..1 timeline. */
export function useSceneProgress(): MotionValue<number> {
  const id = useContext(SectionCtx);
  return useDeck().progress(id);
}

/** True while this section is the one on screen. */
export function useSectionActive(): boolean {
  const id = useContext(SectionCtx);
  const d = useDeck();
  return d.started && PLAN[d.index]?.id === id;
}

export function DeckProvider({ children }: { children: ReactNode }) {
  const values = useRef(new Map<string, MotionValue<number>>());
  const progress = useCallback((id: string) => {
    let v = values.current.get(id);
    if (!v) {
      v = motionValue(0);
      values.current.set(id, v);
    }
    return v;
  }, []);

  const [state, setState] = useState<DeckState>({ index: 0, step: 0, busy: false, dir: 1, started: false });
  const live = useRef(state);
  live.current = state;
  const running = useRef<AnimationPlaybackControls | null>(null);
  const timer = useRef(0);
  /** the cover's fill, waiting for its drop-in to finish */
  const coverFill = useRef<(() => void) | null>(null);
  const coverWait = useRef(0);

  const set = (s: Partial<DeckState>) => {
    live.current = { ...live.current, ...s };
    setState(live.current);
  };

  /** Play the current section's timeline to `to`, then rest. */
  const play = useCallback(
    (id: string, to: number, duration: number, delay = 0) => {
      running.current?.stop();
      const mv = progress(id);
      const c = animate(mv, to, { duration, delay, ease: EASE_STEP });
      running.current = c;
      c.then(() => {
        if (running.current === c) {
          running.current = null;
          set({ busy: false });
        }
      });
    },
    [progress],
  );

  const turnTo = useCallback(
    (index: number, dir: 1 | -1, fromStart = dir > 0) => {
      const plan = PLAN[index];
      if (!plan) return;
      running.current?.stop();
      running.current = null;
      window.clearTimeout(timer.current);
      const mv = progress(plan.id);
      if (fromStart) {
        mv.set(0);
        document.querySelector(`[data-page="${plan.id}"]`)?.scrollTo(0, 0);
        set({ index, step: 0, busy: true, dir });
        if (plan.intro && plan.stops[0] > 0) {
          play(plan.id, plan.stops[0], plan.intro, SLIDE * 0.55);
        } else if (plan.stops[0] > 0) {
          // a page whose first stop is not its start (the cover's red fill) plays to it
          play(plan.id, plan.stops[0], 1.4, SLIDE * 0.55);
        } else if (plan.intro) {
          // nothing on the timeline to play: the section animates itself on arrival
          timer.current = window.setTimeout(() => set({ busy: false }), (SLIDE * 0.55 + plan.intro) * 1000);
        } else {
          timer.current = window.setTimeout(() => set({ busy: false }), SLIDE * 1000);
        }
      } else {
        // going back shows the section as it was left: finished
        const last = plan.stops.length - 1;
        mv.set(plan.stops[last]);
        set({ index, step: last, busy: true, dir });
        timer.current = window.setTimeout(() => set({ busy: false }), SLIDE * 1000);
      }
    },
    [play, progress],
  );

  const next = useCallback(
    (at?: { x: number; y: number }) => {
      const s = live.current;
      if (!s.started) return;
      const plan = PLAN[s.index];
      if (s.busy && coverFill.current) {
        // a tap during the cover's drop-in starts the fill at once
        coverFill.current();
        if (at) shower(at.x, at.y, 12, 0.8);
        return;
      }
      if (s.busy) {
        // hurry the step that is playing; never skip it
        if (running.current) running.current.speed = 4;
        if (at) shower(at.x, at.y, 12, 0.8);
        return;
      }
      if (at) shower(at.x, at.y, 26, 1);
      if (s.step < plan.stops.length - 1) {
        const k = s.step;
        set({ step: k + 1, busy: true });
        play(plan.id, plan.stops[k + 1], plan.durations[k] ?? 1.2);
        return;
      }
      // a tall screen is read to its end, a tap at a time, before the card moves on
      const below = leftBelow(plan.id);
      if (below > 12) {
        const page = document.querySelector<HTMLElement>(`[data-page="${plan.id}"]`);
        page?.scrollBy({ top: Math.min(below, page.clientHeight * 0.72), behavior: 'smooth' });
        return;
      }
      if (s.index < PLAN.length - 1) turnTo(s.index + 1, 1);
    },
    [play, turnTo],
  );

  const prev = useCallback(() => {
    const s = live.current;
    if (!s.started || s.busy) return;
    const plan = PLAN[s.index];
    if (s.step > 0) {
      const k = s.step - 1;
      set({ step: k, busy: true });
      play(plan.id, plan.stops[k], Math.min(1, plan.durations[k] ?? 1));
      return;
    }
    if (s.index > 0) turnTo(s.index - 1, -1);
  }, [play, turnTo]);

  const goStep = useCallback(
    (step: number) => {
      const s = live.current;
      const plan = PLAN[s.index];
      // a page turn finishes first; a step that is playing can be turned around
      if (!s.started || (s.busy && !running.current) || step < 0 || step >= plan.stops.length || step === s.step) return;
      const from = Math.min(step, s.step);
      set({ step, busy: true });
      play(plan.id, plan.stops[step], plan.durations[from] ?? 1.1);
    },
    [play],
  );

  // the guest picked a language: the cover drops in, then the red fills the
  // screen by itself with a rain of flowers; the next tap turns the page
  useEffect(() => {
    const go = () => {
      set({ started: true, busy: true });
      const mv = progress('top');
      mv.set(0);
      let rained = false;
      const off = mv.on('change', (v) => {
        if (!rained && v > 0.4) {
          rained = true;
          rain(54);
          off();
        }
      });
      const fill = () => {
        window.clearTimeout(coverWait.current);
        coverFill.current = null;
        play('top', PLAN[0].stops[0], COVER_FILL);
      };
      coverFill.current = fill;
      coverWait.current = window.setTimeout(fill, COVER_DROP * 1000);
    };
    window.addEventListener('gaatchhora:start', go);
    return () => {
      window.removeEventListener('gaatchhora:start', go);
      window.clearTimeout(coverWait.current);
    };
  }, [play, progress]);

  const goTo = useCallback(
    (index: number) => {
      const s = live.current;
      if (!s.started || !PLAN[index] || index === s.index) return;
      // leaving the cover before its fill: the fill never comes back to play over another page
      window.clearTimeout(coverWait.current);
      coverFill.current = null;
      turnTo(index, index > s.index ? 1 : -1, true);
    },
    [turnTo],
  );

  // any tap on the card moves it on; arrows and keys on a computer too
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (el?.closest?.(STAY)) return;
      const keyboard = e.detail === 0 && e.clientX === 0 && e.clientY === 0;
      const s = live.current;
      if (s.started && !s.busy && isGated(s.index, s.step) && !el?.closest?.('[data-go]')) {
        // not the knocker: flowers, and the knocker asks to be used
        shower(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 14, 0.8);
        window.dispatchEvent(new CustomEvent('gaatchhora:nudge'));
        return;
      }
      next(keyboard ? { x: window.innerWidth / 2, y: window.innerHeight * 0.6 } : { x: e.clientX, y: e.clientY });
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element | null)?.closest?.('button, a, input, textarea, select')) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        next({ x: window.innerWidth / 2, y: window.innerHeight * 0.6 });
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener('click', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [next, prev]);

  const deck = useMemo<Deck>(
    () => ({ ...state, progress, next, prev, goStep, goTo }),
    [state, progress, next, prev, goStep, goTo],
  );
  return <DeckCtx.Provider value={deck}>{children}</DeckCtx.Provider>;
}

/**
 * One full screen of the card. Only the one on screen (and the one leaving)
 * is painted; the neighbours stay laid out and loaded so a turn is instant.
 */
export function Page({ id, scroll = false, children }: { id: string; scroll?: boolean; children: ReactNode }) {
  const d = useDeck();
  const i = PLAN.findIndex((p) => p.id === id);
  const at = d.index;
  const on = i === at;
  const near = Math.abs(i - at) <= 1;
  // where the page sits: on screen, above (already seen) or below (to come)
  const pos = on ? 0 : i < at ? -1 : 1;
  const [shown, setShown] = useState(on);
  useEffect(() => {
    if (on) {
      setShown(true);
      return;
    }
    // the page that just left stays painted while it slides away
    const t = window.setTimeout(() => setShown(false), SLIDE * 1000 + 60);
    return () => window.clearTimeout(t);
  }, [on]);

  return (
    <SectionCtx.Provider value={id}>
      <div
        className={`page ${scroll ? 'page-scroll' : ''} ${on ? 'is-on' : ''}`}
        data-page={id}
        data-near={near ? '' : undefined}
        data-pos={pos}
        aria-hidden={on ? undefined : true}
        style={{ visibility: on || shown ? 'visible' : 'hidden', zIndex: on ? 2 : 1 }}
      >
        {children}
      </div>
    </SectionCtx.Provider>
  );
}
