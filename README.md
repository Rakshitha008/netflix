# Netflix-style Movie App

A frontend application that displays movies in a Netflix landing page style, powered by [The Movie Database (TMDB) API](https://developer.themoviedb.org/docs/getting-started).

## Features

- **Hero Section**: Featured trending movie with backdrop, title, description, and action buttons
- **Horizontal Scrolling Rows**: Multiple categories including:
  - Trending Now
  - Now in Theaters
  - Top Rated
  - Popular on Netflix
  - Action, Comedies, Horror, Sci-Fi
- **Netflix-style UI**: Dark theme, card hover effects, smooth scrolling
- **Responsive Design**: Works on desktop and mobile

## Setup

1. Open `index.html` in a modern browser.
2. The app uses the provided TMDB API key to fetch movie data.
3. For production, consider moving the API key to environment variables.

## TMDB API

Uses the following endpoints:
- `/configuration` - Image base URLs
- `/trending/movie/day` - Hero featured movie
- `/movie/now_playing` - Films in theaters
- `/movie/top_rated` - Highest rated
- `/movie/popular` - Popular titles
- `/discover/movie` - Genre-filtered lists

## Files

- `index.html` - Structure
- `styles.css` - Netflix-inspired styling
- `app.js` - TMDB API integration and UI logic
