import React, { useState } from 'react';
import '../App.css';

const MovieCard = ({ movie, isLarge = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const baseUrl = 'https://image.tmdb.org/t/p/';
  const posterSize = isLarge ? 'w500' : 'w300';
  const posterPath = movie.poster_path 
    ? `${baseUrl}${posterSize}${movie.poster_path}`
    : 'https://via.placeholder.com/300x450/333333/FFFFFF?text=No+Image';

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Determine the year based on whether it's a movie or TV show
  const getYear = () => {
    if (movie.release_date) {
      return movie.release_date.split('-')[0];
    } else if (movie.first_air_date) {
      return movie.first_air_date.split('-')[0];
    }
    return 'N/A';
  };

  return (
    <div 
      className={`movie-card ${isLarge ? 'large' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img 
        src={posterPath} 
        alt={movie.title || movie.name}
        className="movie-poster"
        loading="lazy"
      />
      
      {isHovered && (
        <div className="movie-info">
          <div className="movie-actions">
            <button className="action-button play">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5v14l11-7z" fill="currentColor"/>
              </svg>
            </button>
            <button className="action-button add-list">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
              </svg>
            </button>
            <button className="action-button like">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>
              </svg>
            </button>
            <button className="action-button expand">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" fill="currentColor"/>
              </svg>
            </button>
          </div>
          
          <div className="movie-details">
            <div className="movie-rating">
              <span className="rating-percent">
                {Math.round(movie.vote_average * 10)}% Match
              </span>
            </div>
            <div className="movie-meta">
              <span className="year">{getYear()}</span>
              <span className="age-rating">16+</span>
              <span className="duration">2h 15m</span>
              <span className="quality">HD</span>
            </div>
            <div className="movie-genres">
              {movie.genre_ids && movie.genre_ids.slice(0, 2).map((genreId, index) => (
                <span key={index} className="genre">
                  {getGenreName(genreId)}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper function to get genre names
const getGenreName = (genreId) => {
  const genres = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystery',
    10749: 'Romance',
    878: 'Sci-Fi',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western',
    10759: 'Action & Adventure',
    10762: 'Kids',
    10763: 'News',
    10764: 'Reality',
    10765: 'Sci-Fi & Fantasy',
    10766: 'Soap',
    10767: 'Talk',
    10768: 'War & Politics'
  };
  
  return genres[genreId] || 'Unknown';
};

export default MovieCard;