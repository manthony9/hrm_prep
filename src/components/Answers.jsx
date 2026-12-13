import { useEffect, useState } from 'react';
import { TOPICS, COURSE_ORDER } from '../data/topics.js';
import content from '../data/content.json';

export default function Answers({ open }) {
  const [filter, setFilter] = useState('all');
  const [showPattern, setShowPattern] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFilter('all');
    const timer = setTimeout(() => {
      document.getElementById(`q${open}`)?.scrollIntoView({ block: 'start' });
    }, 30);
    return () => clearTimeout(timer);
  }, [open]);

  const list = content.qs.filter((q) => filter === 'all' || q.t === filter);

  return (
    <section className="wrap">
      <h1>Question bank</h1>
      <p className="lead">
        All {content.qs.length} exam questions with model long answers. Try writing your own answer first, then open
        the model to compare.
      </p>
      <div className="pattern">
        <b>The five-part pattern every answer uses:</b> introduction, definition and key concepts, explanation,
        example, conclusion.{' '}
        <button className="btn" style={{ minHeight: 36, marginLeft: 8 }} onClick={() => setShowPattern(!showPattern)}>
          {showPattern ? 'Hide' : 'Show'} the full guide
        </button>
        {showPattern && <div className="prose" dangerouslySetInnerHTML={{ __html: content.pattern }} />}
      </div>
      <div className="filters">
        {['all', ...COURSE_ORDER].map((k) => (
          <button key={k} className={`f${filter === k ? ' on' : ''}`} onClick={() => setFilter(k)}>
            {k === 'all' ? 'All topics' : TOPICS[k].short}
          </button>
        ))}
      </div>
      {list.map((q) => (
        <details className="qa" key={q.n} id={`q${q.n}`} open={open === q.n}>
          <summary>
            <span className="num" style={{ background: TOPICS[q.t].color }}>{q.n}</span>
            <span>
              <span className="qt">{q.q}</span>
              <br />
              <span className="small">{TOPICS[q.t].name} · tap to open the model answer</span>
            </span>
          </summary>
          <div className="ans prose" dangerouslySetInnerHTML={{ __html: q.a }} />
        </details>
      ))}
    </section>
  );
}
