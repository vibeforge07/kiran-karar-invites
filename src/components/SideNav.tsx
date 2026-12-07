import { invite } from '../content/invite';
import { PLAN, useDeck } from '../lib/deck';
import { useLang } from '../lib/lang';
import './SideNav.css';

/**
 * ‹ and › in the bottom corners: back and forward through the whole card.
 * Forward is an ordinary tap (it bubbles to the deck, so the bride's door
 * still asks for its knocker); back is the deck's own prev().
 */
export function SideNav() {
  const d = useDeck();
  const { lang } = useLang();
  const t = invite[lang].taps;
  const plan = PLAN[d.index];
  const first = d.index === 0 && d.step === 0;
  const last = d.index === PLAN.length - 1 && d.step >= plan.stops.length - 1;
  if (!d.started) return null;
  return (
    <nav className="side-nav" aria-label={t.navLabel}>
      <button
        type="button"
        className={`side-arrow side-arrow-prev ${first ? 'is-off' : ''}`}
        aria-label={t.back}
        data-stay=""
        disabled={first}
        onClick={() => d.prev()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.5 5.5 8 12l6.5 6.5" />
        </svg>
      </button>
      <button
        type="button"
        className={`side-arrow side-arrow-next ${last ? 'is-off' : ''}`}
        aria-label={t.forward}
        disabled={last}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.5 5.5 16 12l-6.5 6.5" />
        </svg>
      </button>
    </nav>
  );
}

export default SideNav;
