import React, { useState, useEffect } from 'react';
import { tmdbService } from '../services/api';
import MovieCard from './MovieCard';
import '../App.css';

const MovieRow = ({ title, fetchUrl, isLargeRow = false }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let response;
        if (fetchUrl.includes('trending') || fetchUrl.includes('/trending')) {
          response = await tmdbService.getTrending();
        } else if (fetchUrl.includes('movie') || fetchUrl.includes('/movie')) {
          // Extract category from URL like "/movie/top_rated" -> "top_rated"
          const parts = fetchUrl.split('/');
          const category = parts[parts.length - 1] || parts[parts.length - 2];
          response = await tmdbService.getMoviesByCategory(category);
        } else if (fetchUrl.includes('tv') || fetchUrl.includes('/tv')) {
          // Extract category from URL like "/tv/popular" -> "popular"
          const parts = fetchUrl.split('/');
          const category = parts[parts.length - 1] || parts[parts.length - 2];
          response = await tmdbService.getTVShowsByCategory(category);
        } else {
          // Default to trending if no specific category matched
          response = await tmdbService.getTrending();
        }
        
        setMovies(response.results);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching movies:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [fetchUrl]);

  const scrollLeft = (e) => {
    const row = e.target.parentElement;
    row.scrollBy({ left: -window.innerWidth * 0.8, behavior: 'smooth' });
  };

  const scrollRight = (e) => {
    const row = e.target.parentElement;
    row.scrollBy({ left: window.innerWidth * 0.8, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="movie-row">
        <h2>{title}</h2>
        <div className="movie-row-loading">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-row">
      <h2>{title}</h2>
      <div className="movie-row-container">
        <button className="arrow left-arrow" onClick={scrollLeft}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor"/>
          </svg>
        </button>
        <div className="movie-row-posters">
          {movies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              isLarge={isLargeRow}
            />
          ))}
        </div>
        <button className="arrow right-arrow" onClick={scrollRight}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;