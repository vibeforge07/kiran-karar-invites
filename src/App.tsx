import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Opening } from './sections/Opening';
import { Groom } from './sections/Groom';
import { Bride } from './sections/Bride';
import { Story } from './sections/Story';
import { Families } from './sections/Families';
import { Events } from './sections/Events';
import { Letter } from './sections/Letter';
import { Schedule } from './sections/Schedule';
import { Footer } from './sections/Footer';
import { FootprintsProgress } from './components/FootprintsProgress';
import { Petals } from './components/Petals';
import { Prajapati } from './components/Prajapati';
import { PaintDefs } from './components/Scene';
import { MusicPlayer } from './components/MusicPlayer';
import { LangToggle } from './components/LangToggle';
import { PageMenu } from './components/PageMenu';
import { LangGate } from './components/LangGate';
import { TapHint } from './components/TapHint';
import { SideNav } from './components/SideNav';
import { useIsDesktop } from './components/Img';
import { LangProvider } from './lib/lang';
import { DeckProvider, Page } from './lib/deck';
import { warmUp } from './lib/phoneArt';

/**
 * The card is a stack of full screens played by taps (lib/deck.tsx): a tap
 * plays the next step of the screen in front, and only a finished screen
 * gives way to the next one.
 */
export function App() {
  const desktop = useIsDesktop();
  // the guest picks a language first; then the cover plays
  const [started, setStarted] = useState(false);
  const begin = () => {
    setStarted(true);
    window.dispatchEvent(new CustomEvent('gaatchhora:start'));
  };
  useEffect(warmUp, []);
  return (
    <LangProvider>
      <DeckProvider>
        <MotionConfig reducedMotion="user">
          <PaintDefs />
          <LangGate open={!started} onPick={begin} />
          <PageMenu />
          <LangToggle />
          <MusicPlayer />
          {desktop && <FootprintsProgress />}
          <Petals />
          <Prajapati />
          <TapHint />
          <SideNav />
          <div className="paper-grain" aria-hidden="true" />
          <main className="deck">
            {/* remounted on the pick so its drop-in animation plays in front of the guest */}
            <Page id="top">
              <Opening key={started ? 'go' : 'wait'} />
            </Page>
            <Page id="bride">
              <Bride />
            </Page>
            <Page id="groom">
              <Groom />
            </Page>
            <Page id="story">
              <Story />
            </Page>
            <Page id="families">
              <Families />
            </Page>
            <Page id="events">
              <Events />
            </Page>
            <Page id="letter" scroll>
              <Letter />
            </Page>
            <Page id="schedule" scroll>
              <Schedule />
            </Page>
            <Page id="footer">
              <Footer />
            </Page>
          </main>
        </MotionConfig>
      </DeckProvider>
    </LangProvider>
  );
}

export default App;
