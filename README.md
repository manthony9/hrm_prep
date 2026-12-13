# HRM exam study kit

A self-study web app for a postgraduate Human Resource Management final exam, built with React and Vite.

- **Home**: the six topics, ranked by exam priority, with the reasoning for each.
- **Topic notes**: bulleted notes for each topic, with colour diagrams and links to that topic's practice questions.
- **Question bank**: all 27 exam questions, each with a model long answer in the five-part pattern (introduction, definition and key concepts, explanation, example, conclusion).
- **Flashcards**: 111 cards that cover all the notes. You can filter by topic, show only crucial cards or only cards you're still learning, shuffle, and flip with a tap or the space bar. "Got it" and "Still learning" progress is saved in the browser.

## Run it locally

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

## Build for production

```bash
npm run build     # outputs a static site to dist/
npm run preview   # serves dist/ locally to check the build
```

`dist/` is plain HTML, CSS and JavaScript. The app uses hash links (`#notes-a`, `#cards`), so it works on any static host with no server configuration.

## Deploy

**Netlify (drag and drop):** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.

**Netlify or Vercel (from a Git repo):** import the repository. Set the build command to `npm run build` and the output directory to `dist`. Both usually detect Vite and fill these in for you.

**GitHub Pages:** push this project to a GitHub repository with `main` as the default branch. In the repository, go to Settings > Pages and set Source to "GitHub Actions". The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push to `main`.

**Any other web server:** upload the contents of `dist/`.

## Project structure

```
src/
  App.jsx                 hash router and saved progress
  main.jsx                entry point
  styles.css              all styles (light and dark mode)
  components/
    Header.jsx            top navigation
    Home.jsx              priority ranking and topic tiles
    Notes.jsx             topic notes with diagrams
    Answers.jsx           question bank with model answers
    Flashcards.jsx        flashcard trainer (filter, flip, shuffle, mark)
    Progress.jsx          mastery progress panel
    Diagrams.jsx          the eight colour SVG diagrams
  data/
    topics.js             topic names, colours and priority scores
    content.json          notes (HTML), model answers (HTML) and the answer-pattern guide
    cards.js              the flashcards
  lib/
    shuffle.js            seeded shuffle
    storage.js            localStorage helpers
```

## Editing the content

- **Flashcards:** edit `src/data/cards.js`. Each card is `{ topic, priority, q, a }`. `topic` is `A` to `F`, or `P` for answer technique. `priority` is 3 for crucial, 2 for important and 1 for supporting. Add new cards at the end of the list, because saved progress is matched to each card's position.
- **Priority ranking:** change `score`, `level` and `why` in `src/data/topics.js`.
- **Notes and model answers:** edit the HTML strings in `src/data/content.json`. A notes segment `{ "d": "selection" }` places a diagram from `Diagrams.jsx`.
