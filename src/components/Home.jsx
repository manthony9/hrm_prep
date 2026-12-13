import { TOPICS, PRIORITY_ORDER } from '../data/topics.js';
import content from '../data/content.json';
import CARDS from '../data/cards.js';

function PriorityBars() {
  return (
    <div className="rank">
      {PRIORITY_ORDER.map((k) => (
        <a key={k} href={`#notes-${k.toLowerCase()}`}>
          <span className="lbl">{TOPICS[k].short}</span>
          <span className="track">
            <span className="fill" style={{ width: `${TOPICS[k].score * 10}%`, background: TOPICS[k].color }} />
          </span>
          <span className="sc">{TOPICS[k].score}</span>
        </a>
      ))}
      <p className="small" style={{ margin: '4px 0 0' }}>
        Exam priority out of 10, judged from how often each topic appears in the question file and how much
        analysis a postgraduate final expects.
      </p>
    </div>
  );
}

export default function Home({ known }) {
  const mastered = Object.values(known).filter((v) => v === 'k').length;
  return (
    <div>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>HRM final exam study kit</h1>
            <p className="lead">
              Everything from your notes in one place: bulleted topic notes with diagrams, {content.qs.length} model
              long answers in the five-part pattern, and {CARDS.length} flashcards you can filter and shuffle.
            </p>
            <div className="cta">
              <a className="btn solid" href="#cards">Start flashcards</a>
              <a className="btn" href="#answers">Question bank</a>
            </div>
            <p className="small" style={{ marginTop: 18 }}>
              Flashcards mastered: <b>{mastered}</b> of {CARDS.length}
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: 22 }}>Where to spend your revision time</h2>
            <PriorityBars />
          </div>
        </div>
      </div>
      <section className="wrap">
        <h2>Topics, ranked by exam priority</h2>
        <div className="grid">
          {PRIORITY_ORDER.map((t) => (
            <a className="tile" key={t} href={`#notes-${t.toLowerCase()}`}>
              <span className="chip" style={{ background: TOPICS[t].color, color: '#fff' }}>
                {TOPICS[t].level} · {TOPICS[t].score}/10
              </span>
              <h3>{TOPICS[t].name}</h3>
              <p>{TOPICS[t].why}</p>
              <p className="small" style={{ marginTop: 10 }}>
                {content.qs.filter((q) => q.t === t).length} questions · {CARDS.filter((c) => c.topic === t).length} flashcards
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
