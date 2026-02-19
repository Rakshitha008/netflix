/**
 * Netflix-style Movie App using TMDB API
 * @see https://developer.themoviedb.org/docs/getting-started
 */

const API_KEY = '29cfefdb975d0bff71ec62e5b13cee0f';
const API_BASE = 'https://api.themoviedb.org/3';
let IMAGE_BASE = 'https://image.tmdb.org/t/p';
let BACKDROP_SIZE = 'w1280';
let POSTER_SIZE = 'w500';

// API endpoints
const endpoints = {
  config: `${API_BASE}/configuration`,
  trending: `${API_BASE}/trending/movie/day`,
  nowPlaying: `${API_BASE}/movie/now_playing`,
  topRated: `${API_BASE}/movie/top_rated`,
  popular: `${API_BASE}/movie/popular`,
  discover: `${API_BASE}/discover/movie`,
  genres: `${API_BASE}/genre/movie/list`,
};

// Movie row categories
const categories = [
  { id: 'trending', title: 'Trending Now', url: `${endpoints.trending}?api_key=${API_KEY}&language=en-US` },
  { id: 'nowPlaying', title: 'Now in Theaters', url: `${endpoints.nowPlaying}?api_key=${API_KEY}&language=en-US` },
  { id: 'topRated', title: 'Top Rated', url: `${endpoints.topRated}?api_key=${API_KEY}&language=en-US` },
  { id: 'popular', title: 'Popular on Netflix', url: `${endpoints.popular}?api_key=${API_KEY}&language=en-US` },
  { id: 'action', title: 'Action', url: `${endpoints.discover}?api_key=${API_KEY}&language=en-US&with_genres=28&sort_by=popularity.desc` },
  { id: 'comedy', title: 'Comedies', url: `${endpoints.discover}?api_key=${API_KEY}&language=en-US&with_genres=35&sort_by=popularity.desc` },
  { id: 'horror', title: 'Horror', url: `${endpoints.discover}?api_key=${API_KEY}&language=en-US&with_genres=27&sort_by=popularity.desc` },
  { id: 'scifi', title: 'Sci-Fi', url: `${endpoints.discover}?api_key=${API_KEY}&language=en-US&with_genres=878&sort_by=popularity.desc` },
];

async function fetchConfig() {
  try {
    const res = await fetch(`${endpoints.config}?api_key=${API_KEY}`);
    const data = await res.json();
    if (data.images) {
      IMAGE_BASE = data.images.secure_base_url;
      const sizes = data.images.backdrop_sizes;
      BACKDROP_SIZE = sizes.includes('w1280') ? 'w1280' : sizes[sizes.length - 1];
      const posterSizes = data.images.poster_sizes;
      POSTER_SIZE = posterSizes.includes('w500') ? 'w500' : posterSizes[posterSizes.length - 1];
    }
  } catch (err) {
    console.warn('Config fetch failed, using defaults:', err);
  }
}

async function fetchMovies(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.results || [];
}

function getImageUrl(path, size = POSTER_SIZE) {
  if (!path) return 'https://via.placeholder.com/500x281?text=No+Image';
  return `${IMAGE_BASE}/${size}${path}`;
}

function getBackdropUrl(path) {
  if (!path) return 'https://via.placeholder.com/1920x1080?text=No+Image';
  return `${IMAGE_BASE}/${BACKDROP_SIZE}${path}`;
}

function formatRating(vote) {
  if (!vote) return 'N/A';
  return `${Math.round(vote * 10) / 10}`;
}

function formatYear(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).getFullYear();
}

// Hero section - Featured movie from trending
async function loadHero() {
  const hero = document.getElementById('hero');
  const heroBackdrop = document.getElementById('heroBackdrop');
  const heroTitle = document.getElementById('heroTitle');
  const heroRating = document.getElementById('heroRating');
  const heroYear = document.getElementById('heroYear');
  const heroDescription = document.getElementById('heroDescription');

  try {
    const movies = await fetchMovies(`${endpoints.trending}?api_key=${API_KEY}&language=en-US`);
    const featured = movies.find(m => m.backdrop_path && m.overview) || movies[0];
    if (!featured) {
      heroTitle.textContent = 'Welcome to Netflix';
      return;
    }

    heroBackdrop.src = getBackdropUrl(featured.backdrop_path);
    heroBackdrop.alt = featured.title;
    heroTitle.textContent = featured.title;
    heroRating.textContent = `${formatRating(featured.vote_average)} • Match`;
    heroYear.textContent = formatYear(featured.release_date);
    heroDescription.textContent = featured.overview;
  } catch (err) {
    console.error('Hero load error:', err);
    heroTitle.textContent = 'Welcome to Netflix';
  }
}

// Create a single movie row
async function createMovieRow(category) {
  const row = document.createElement('div');
  row.className = 'movie-row';
  row.innerHTML = `
    <h3 class="movie-row-title">${category.title}</h3>
    <div class="movie-row-slider" data-category="${category.id}">
      <div class="loading"></div>
    </div>
  `;

  const slider = row.querySelector('.movie-row-slider');
  try {
    const movies = await fetchMovies(category.url);
    slider.innerHTML = '';
    movies.forEach(movie => {
      const card = createMovieCard(movie);
      slider.appendChild(card);
    });
  } catch (err) {
    console.error(`Row "${category.title}" load error:`, err);
    slider.innerHTML = '<p class="loading">Failed to load</p>';
  }
  return row;
}

// Create movie card element
function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  const posterUrl = getImageUrl(movie.poster_path);
  const year = formatYear(movie.release_date);
  const rating = formatRating(movie.vote_average);
  card.innerHTML = `
    <img src="${posterUrl}" alt="${movie.title}" loading="lazy">
    <div class="movie-card-info">
      <div class="movie-card-info-title">${movie.title}</div>
      <div class="movie-card-info-meta">${rating} • ${year}</div>
    </div>
  `;

  card.addEventListener('click', () => {
    // Could open modal or navigate to details
    console.log('Selected:', movie.title);
  });

  return card;
}

// Add horizontal scroll for rows (Netflix-style)
function setupRowScroll() {
  document.querySelectorAll('.movie-row-slider').forEach(slider => {
    slider.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        slider.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  });
}

// Header scroll effect
function setupHeaderScroll() {
  const header = document.querySelector('.header');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    if (scroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scroll;
  });
}

// Main init
async function init() {
  await fetchConfig();
  setupHeaderScroll();

  // Load hero
  loadHero();

  // Load movie rows
  const container = document.getElementById('movieRows');
  for (const category of categories) {
    const row = await createMovieRow(category);
    container.appendChild(row);
  }

  setupRowScroll();
}

init();
