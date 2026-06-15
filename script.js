/* ============================================
   Reel Match — Movie Recommendation System
   Content-based filtering using genre + tag
   overlap between selected movies and the rest
   of the catalog.
   ============================================ */

(function () {
  const movieGrid = document.getElementById('movieGrid');
  const resultsGrid = document.getElementById('resultsGrid');
  const picksCount = document.getElementById('picksCount');
  const searchInput = document.getElementById('searchInput');
  const genreFilter = document.getElementById('genreFilter');
  const emptyState = document.getElementById('emptyState');
  const tasteProfile = document.getElementById('tasteProfile');
  const tasteTags = document.getElementById('tasteTags');

  const cardTemplate = document.getElementById('movieCardTemplate');
  const resultTemplate = document.getElementById('resultCardTemplate');

  const selectedIds = new Set();

  function populateGenreFilter() {
    ALL_GENRES.forEach((genre) => {
      const option = document.createElement('option');
      option.value = genre;
      option.textContent = genre;
      genreFilter.appendChild(option);
    });
  }

  function renderGenreTags(container, genres) {
    container.innerHTML = '';
    genres.forEach((genre) => {
      const span = document.createElement('span');
      span.className = 'genre-tag';
      span.textContent = genre;
      container.appendChild(span);
    });
  }

  function renderMovieGrid() {
    const query = searchInput.value.trim().toLowerCase();
    const genre = genreFilter.value;

    movieGrid.innerHTML = '';

    const filtered = MOVIES.filter((movie) => {
      const matchesQuery = movie.title.toLowerCase().includes(query);
      const matchesGenre = !genre || movie.genres.includes(genre);
      return matchesQuery && matchesGenre;
    });

    filtered.forEach((movie) => {
      const fragment = cardTemplate.content.cloneNode(true);
      const card = fragment.querySelector('[data-card]');

      card.querySelector('[data-title]').textContent = movie.title;
      card.querySelector('[data-year]').textContent = movie.year;
      card.querySelector('[data-rating]').textContent = movie.rating.toFixed(1);
      renderGenreTags(card.querySelector('[data-genres]'), movie.genres);

      const btn = card.querySelector('[data-toggle]');
      const isSelected = selectedIds.has(movie.id);

      updateCardState(card, btn, isSelected);

      btn.addEventListener('click', () => {
        if (selectedIds.has(movie.id)) {
          selectedIds.delete(movie.id);
        } else {
          selectedIds.add(movie.id);
        }
        renderMovieGrid();
        renderRecommendations();
      });

      movieGrid.appendChild(fragment);
    });
  }

  function updateCardState(card, btn, isSelected) {
    if (isSelected) {
      card.classList.add('movie-card--selected');
      btn.textContent = 'Selected';
    } else {
      card.classList.remove('movie-card--selected');
      btn.textContent = 'Add to picks';
    }
  }

  function buildTasteProfile() {
    const genreCounts = {};
    const tagCounts = {};

    selectedIds.forEach((id) => {
      const movie = MOVIES.find((m) => m.id === id);
      if (!movie) return;

      movie.genres.forEach((g) => {
        genreCounts[g] = (genreCounts[g] || 0) + 1;
      });
      movie.tags.forEach((t) => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });

    return { genreCounts, tagCounts };
  }

  function scoreMovie(movie, profile) {
    let score = 0;

    movie.genres.forEach((g) => {
      if (profile.genreCounts[g]) {
        score += profile.genreCounts[g] * 2;
      }
    });

    movie.tags.forEach((t) => {
      if (profile.tagCounts[t]) {
        score += profile.tagCounts[t] * 3;
      }
    });

    return score;
  }

  function renderTasteProfile(profile) {
    tasteTags.innerHTML = '';

    const sortedTags = Object.entries(profile.tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);

    const sortedGenres = Object.entries(profile.genreCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([genre]) => genre);

    [...sortedGenres, ...sortedTags].forEach((label) => {
      const span = document.createElement('span');
      span.className = 'taste-tag';
      span.textContent = label;
      tasteTags.appendChild(span);
    });
  }

  function renderRecommendations() {
    resultsGrid.innerHTML = '';
    picksCount.textContent = `${selectedIds.size} selected`;

    if (selectedIds.size === 0) {
      emptyState.hidden = false;
      tasteProfile.hidden = true;
      return;
    }

    emptyState.hidden = true;
    tasteProfile.hidden = false;

    const profile = buildTasteProfile();
    renderTasteProfile(profile);

    const maxPossibleScore = Math.max(
      ...MOVIES.map((m) => scoreMovie(m, profile))
    );

    const recommendations = MOVIES
      .filter((m) => !selectedIds.has(m.id))
      .map((m) => ({ movie: m, score: scoreMovie(m, profile) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    if (recommendations.length === 0) {
      const message = document.createElement('p');
      message.style.color = 'var(--cream-dim)';
      message.style.fontSize = '14px';
      message.textContent = 'No close matches yet. Try selecting a film with more common genres.';
      resultsGrid.appendChild(message);
      return;
    }

    recommendations.forEach(({ movie, score }) => {
      const fragment = resultTemplate.content.cloneNode(true);
      const card = fragment.querySelector('[data-card]');

      card.querySelector('[data-title]').textContent = movie.title;
      card.querySelector('[data-year]').textContent = movie.year;
      card.querySelector('[data-rating]').textContent = movie.rating.toFixed(1);
      renderGenreTags(card.querySelector('[data-genres]'), movie.genres);

      const matchPct = Math.round((score / maxPossibleScore) * 100);
      card.querySelector('[data-match]').textContent = `${matchPct}% match`;

      resultsGrid.appendChild(fragment);
    });
  }

  // ---- Events ----
  searchInput.addEventListener('input', renderMovieGrid);
  genreFilter.addEventListener('change', renderMovieGrid);

  // ---- Init ----
  populateGenreFilter();
  renderMovieGrid();
  renderRecommendations();
})();
