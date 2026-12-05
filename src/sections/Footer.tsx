import { useEffect, useState } from 'react';
import { animate, motion, useMotionValue } from 'motion/react';
import { invite } from '../content/invite';
import { Img } from '../components/Img';
import { EASE } from '../components/Reveal';
import { InkTitle, Flourish } from '../components/Scene';
import { rain } from '../components/Petals';
import { useSectionActive } from '../lib/deck';
import { useLang } from '../lib/lang';
import './Footer.css';

/** The last screen: the two of them, আসবেন কিন্তু, and flowers falling. Every tap here throws more. */
export function Footer() {
  const { lang } = useLang();
  const t = invite[lang].footer;
  const inView = useSectionActive();
  const ink = useMotionValue(0);
  const [art, setArt] = useState(false);

  useEffect(() => {
    if (!inView) return;
    rain(48);
    const a = animate(ink, 1, { duration: 1.2, ease: EASE, delay: 0.5 });
    return () => {
      a.stop();
      ink.set(0);
    };
  }, [inView, ink]);

  return (
    <footer id="footer" className={`ft ${art ? 'has-art' : ''}`}>
      <div className="ft-art">
        <Img srcs={['finale']} wide="finale-wide" className="ft-img" onPick={() => setArt(true)} />
      </div>
      {!art && <Img srcs={['alpona-ring']} className="ft-orn" />}
      <div className="ft-shade" aria-hidden="true" />

      <div className="ft-inner">
        <InkTitle progress={ink} className="ft-line">{t.line}</InkTitle>
        <Flourish progress={ink} className="ft-flourish" />
        <motion.p
          className="ft-names"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.9, ease: EASE, delay: inView ? 1 : 0 }}
        >
          {t.names}
        </motion.p>
      </div>
    </footer>
  );
}

export default Footer;
