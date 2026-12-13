import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Notes from './components/Notes.jsx';
import Answers from './components/Answers.jsx';
import Flashcards from './components/Flashcards.jsx';
import { TOPICS } from './data/topics.js';
import { loadProgress, saveProgress } from './lib/storage.js';

// Hash routes: #home, #notes-a … #notes-f, #answers, #q-<n>, #cards, #cards-a … #cards-f
// Hash routing means the app works on any static host with no server rewrites.
const currentRoute = () => window.location.hash.slice(1) || 'home';

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [known, setKnownState] = useState(loadProgress);

  const setKnown = (next) => {
    setKnownState(next);
    saveProgress(next);
  };

  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!route.startsWith('q-')) window.scrollTo(0, 0);
  }, [route]);

  let view;
  let active = route;
  const topicFromRoute = (prefix) => route.slice(prefix.length).toUpperCase();

  if (route.startsWith('notes-') && TOPICS[topicFromRoute('notes-')]) {
    view = <Notes topic={topicFromRoute('notes-')} />;
  } else if (route === 'answers' || route.startsWith('q-')) {
    view = <Answers open={route.startsWith('q-') ? Number(route.slice(2)) : null} />;
    active = 'answers';
  } else if (route === 'cards' || route.startsWith('cards-')) {
    const t = topicFromRoute('cards-');
    view = <Flashcards start={TOPICS[t] ? t : 'all'} known={known} setKnown={setKnown} />;
    active = 'cards';
  } else {
    view = <Home known={known} />;
    active = 'home';
  }

  return (
    <>
      <Header active={active} />
      <main>{view}</main>
      <footer>
        <div className="wrap">Built from your HRM exam notes. Flashcard progress is saved in this browser only.</div>
      </footer>
    </>
  );
}
