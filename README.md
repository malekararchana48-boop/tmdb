# Netflix Clone - TMDB Integration

A Netflix-inspired streaming application built with React and Vite that fetches data from TMDB (The Movie Database) API.

## Features

- Netflix-like UI with responsive design
- Trending movies and TV shows
- Multiple content categories
- Interactive movie cards with hover effects
- Horizontal scrolling with arrow navigation
- Netflix-style header and banner

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

## Installation

1. Navigate to the project directory:
   ```bash
   cd netflix-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

To connect to the TMDB API, you need to get an API key:

1. Go to [TMDB API Page](https://www.themoviedb.org/settings/api)
2. Sign up for an account if you don't have one
3. Get your API key from the settings page
4. Open `src/services/api.js` and replace `YOUR_TMDB_API_KEY` with your actual API key:

```javascript
const API_KEY = 'your_actual_tmdb_api_key_here';
```

## Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and go to `http://localhost:5173`

## Building for Production

To create a production-ready build:

```bash
npm run build
```

Then serve the `dist` folder using a static server.

## How It Works

- The app uses the TMDB API to fetch movie and TV show data
- Data is organized into different rows (Trending, Netflix Originals, Top Rated, etc.)
- Each movie/TV show card displays title, rating, year, and genres
- Hover effects show additional details and action buttons
- Responsive design works on desktop, tablet, and mobile devices

## Components

- `Header` - Netflix-style navigation header
- `Banner` - Featured content display at the top
- `MovieRow` - Horizontal rows of content
- `MovieCard` - Individual movie/TV show cards with hover effects
- `api.js` - Service layer for TMDB API interactions

## API Endpoints Used

- `/trending/all/day` - Trending content
- `/movie/top_rated` - Top rated movies
- `/tv/popular` - Popular TV shows
- `/discover/movie` - Discover movies by genre
- `/discover/tv` - Discover TV shows by network

## Troubleshooting

If you encounter CORS issues when using the TMDB API directly in the browser, you may need to set up a proxy server or use a browser extension to disable CORS during development.

The app includes fallback mock data in case the API key is not configured or the API is unavailable.