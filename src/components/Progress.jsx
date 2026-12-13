import { Fragment } from 'react';
import { TOPICS, PRIORITY_ORDER } from '../data/topics.js';
import CARDS from '../data/cards.js';

export default function Progress({ known, onReset }) {
  const total = CARDS.length;
  const mastered = Object.values(known).filter((v) => v === 'k').length;
  return (
    <div className="panel">
      <h3>Progress</h3>
      <div className="stat">
        {mastered}
        <span className="small"> / {total} mastered</span>
      </div>
      <div className="prog">
        <div style={{ width: `${(mastered / total) * 100}%` }} />
      </div>
      <div className="mini">
        {[...PRIORITY_ORDER, 'P'].map((t) => {
          const ids = CARDS.map((c, i) => i).filter((i) => CARDS[i].topic === t);
          const done = ids.filter((i) => known[i] === 'k').length;
          return (
            <Fragment key={t}>
              <span className="dot" style={{ background: TOPICS[t].color, margin: 0 }} />
              <span>{TOPICS[t].short}</span>
              <span className="track">
                <span className="fill" style={{ width: `${(done / ids.length) * 100}%`, background: TOPICS[t].color }} />
              </span>
              <span>{done}/{ids.length}</span>
            </Fragment>
          );
        })}
      </div>
      <button className="btn" style={{ marginTop: 14, width: '100%' }} onClick={onReset}>
        Reset progress
      </button>
    </div>
  );
}
