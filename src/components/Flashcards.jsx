import { useEffect, useMemo, useState } from 'react';
import { TOPICS, PRIORITY_ORDER } from '../data/topics.js';
import CARDS from '../data/cards.js';
import { shuffle } from '../lib/shuffle.js';
import Progress from './Progress.jsx';

export default function Flashcards({ start, known, setKnown }) {
  const [topic, setTopic] = useState(start || 'all');
  const [crucialOnly, setCrucialOnly] = useState(false);
  const [learningOnly, setLearningOnly] = useState(false);
  const [seed, setSeed] = useState(0); // 0 = note order, anything else = shuffled
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => setTopic(start || 'all'), [start]);

  // The deck is fixed when filters change, so marking a card does not reshuffle the deck mid-session.
  const ids = useMemo(
    () =>
      CARDS.map((_, i) => i).filter(
        (i) =>
          (topic === 'all' || CARDS[i].topic === topic) &&
          (!crucialOnly || CARDS[i].priority === 3) &&
          (!learningOnly || known[i] !== 'k')
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [topic, crucialOnly, learningOnly]
  );
  const order = useMemo(() => (seed ? shuffle(ids, seed) : ids), [ids, seed]);

  useEffect(() => {
    setPos(0);
    setFlipped(false);
  }, [topic, crucialOnly, learningOnly, seed]);

  const count = order.length;
  const index = Math.min(pos, Math.max(count - 1, 0));
  const id = order[index];
  const card = id != null ? CARDS[id] : null;

  const go = (step) => {
    if (!count) return;
    setPos((index + step + count) % count);
    setFlipped(false);
  };

  const mark = (value) => {
    if (!card) return;
    setKnown({ ...known, [id]: value });
    go(1);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === ' ' && !e.target.closest('button')) {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const color = card ? TOPICS[card.topic].color : '#343a40';

  return (
    <section className="wrap">
      <h1>Flashcards</h1>
      <div className="filters">
        {['all', ...PRIORITY_ORDER, 'P'].map((k) => (
          <button key={k} className={`f${topic === k ? ' on' : ''}`} onClick={() => setTopic(k)}>
            {k === 'all' ? 'All topics' : TOPICS[k].short}
          </button>
        ))}
      </div>
      <div className="study">
        <div>
          {card ? (
            <button
              className={`flash${flipped ? ' back' : ''}`}
              style={{ background: color, '--c': color }}
              onClick={() => setFlipped(!flipped)}
              aria-label="Flip card"
            >
              <span className="side">
                {TOPICS[card.topic].short}
                {card.priority === 3 ? ' · crucial' : ''} · card {index + 1} of {count}
              </span>
              <span className="txt">{flipped ? card.a : card.q}</span>
              <span className="hint">
                {flipped ? 'Answer · tap to see the question' : 'Tap or press space to reveal the answer'}
              </span>
            </button>
          ) : (
            <div className="panel">
              <h3>No cards here</h3>
              <p>Every card in this selection is marked as mastered. Turn off “Still learning only” or pick another topic.</p>
            </div>
          )}
          <div className="ctrl">
            <button className="btn" onClick={() => go(-1)} aria-label="Previous card">← Previous</button>
            <button className="btn" onClick={() => go(1)} aria-label="Next card">Next →</button>
            <span className="grow" />
            <button className="btn" onClick={() => mark('l')}>Still learning</button>
            <button className="btn solid" onClick={() => mark('k')}>Got it</button>
          </div>
        </div>
        <div>
          <div className="panel">
            <h3>Deck</h3>
            <div className="ctrl" style={{ marginTop: 0 }}>
              <button className="btn solid" onClick={() => setSeed(Math.floor(Math.random() * 1e9) + 1)}>Shuffle</button>
              <button className="btn" onClick={() => setSeed(0)} disabled={!seed}>In order</button>
            </div>
            <p className="small" style={{ margin: '10px 0 0' }}>
              {seed ? 'Shuffled. Press Shuffle again for a new order.' : 'In note order.'}
            </p>
            <label className="check">
              <input id="crucial" type="checkbox" checked={crucialOnly} onChange={(e) => setCrucialOnly(e.target.checked)} />
              Crucial cards only
            </label>
            <label className="check">
              <input id="learning" type="checkbox" checked={learningOnly} onChange={(e) => setLearningOnly(e.target.checked)} />
              Still learning only
            </label>
          </div>
          <Progress known={known} onReset={() => setKnown({})} />
        </div>
      </div>
    </section>
  );
}
