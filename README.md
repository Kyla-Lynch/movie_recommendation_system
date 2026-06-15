# Reel Match — Movie Recommendation System

A small, content-based movie recommendation app. Pick a few films you've
enjoyed, and Reel Match builds a taste profile from their genres and tags,
then ranks the rest of the catalog by how closely each title matches.

## Live Demo

Open `index.html` in any browser — no build step, no dependencies, no API key.

## How it works

1. Browse or search the catalog and select two or three films you like.
2. Reel Match builds a "taste profile" from the genres and descriptive
   tags of your picks (e.g. `mind-bending`, `dark-comedy`, `heartfelt`).
3. Every other film is scored against that profile — genre overlap counts
   double, shared tags count triple — and the top matches are shown as
   percentage-based recommendations.

This is a classic content-based filtering approach: recommendations are
based on the attributes of the items themselves, not on other users'
behavior.

## Features

- Searchable, filterable movie catalog
- Multi-select "taste profile" builder
- Live-updating recommendations with match percentage
- Fully responsive, keyboard-accessible
- Zero external dependencies — vanilla HTML, CSS, and JavaScript

## Tech

- HTML5
- CSS3 (custom properties, no framework)
- Vanilla JavaScript (ES6+)

## Project Structure

```
movie-recommender/
├── index.html
├── style.css
├── script.js
├── movies.js
└── README.md
```

## Extending it

The dataset in `movies.js` is intentionally small and easy to extend —
add more entries with `title`, `year`, `genres`, `tags`, and `rating` to
grow the catalog. The same scoring logic in `script.js` would work with a
much larger dataset pulled from an API.

## License

MIT
