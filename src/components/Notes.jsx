import { TOPICS } from '../data/topics.js';
import content from '../data/content.json';
import { DIAGRAMS, CAPTIONS } from './Diagrams.jsx';

// content.notes[topic] is a list of segments: { h: "<html>" } for note text, { d: "<diagram key>" } for a diagram.
// The HTML is the app's own bundled study content (converted from the notes document), not user input.
export default function Notes({ topic }) {
  const t = TOPICS[topic];
  const questions = content.qs.filter((q) => q.t === topic);
  return (
    <div>
      <div className="topichead" style={{ background: t.color }}>
        <div className="wrap">
          <span className="chip">{t.level} priority · {t.score}/10</span>
          <h1>{t.name}</h1>
          <p>{t.why}</p>
        </div>
      </div>
      <section className="wrap cols">
        <div className="prose">
          {content.notes[topic].map((seg, i) => {
            if (seg.d) {
              const Diagram = DIAGRAMS[seg.d];
              return (
                <figure className="dia" key={i}>
                  <Diagram />
                  <figcaption>{CAPTIONS[seg.d]}</figcaption>
                </figure>
              );
            }
            return <div key={i} className="tbl" dangerouslySetInnerHTML={{ __html: seg.h }} />;
          })}
        </div>
        <aside>
          <h3>Practise this topic</h3>
          <ol>
            {questions.map((q) => (
              <li key={q.n}>
                <a href={`#q-${q.n}`}>{q.q}</a>
              </li>
            ))}
          </ol>
          <div className="cta">
            <a className="btn solid" href={`#cards-${topic.toLowerCase()}`}>Flashcards for this topic</a>
          </div>
        </aside>
      </section>
    </div>
  );
}
