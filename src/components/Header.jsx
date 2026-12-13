import { TOPICS, COURSE_ORDER } from '../data/topics.js';

const LINKS = [
  ['home', 'Home'],
  ...COURSE_ORDER.map((k) => [`notes-${k.toLowerCase()}`, TOPICS[k].short]),
  ['answers', 'Question bank'],
  ['cards', 'Flashcards'],
];

export default function Header({ active }) {
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#home">HRM study kit</a>
        <nav aria-label="Sections">
          {LINKS.map(([hash, label]) => (
            <a key={hash} href={`#${hash}`} className={active === hash ? 'on' : ''}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
