import React, { useState, useEffect } from 'react';
import { tmdbService } from '../services/api';
import '../App.css';

const Banner = () => {
  const [featuredContent, setFeaturedContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedContent = async () => {
      try {
        const response = await tmdbService.getTrending();
        // Get a random item to feature
        const randomIndex = Math.floor(Math.random() * response.results.length);
        setFeaturedContent(response.results[randomIndex]);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching featured content:', error);
        setLoading(false);
      }
    };

    fetchFeaturedContent();
  }, []);

  if (loading) {
    return (
      <div className="banner-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!featuredContent) {
    return <div className="banner">No featured content available</div>;
  }

  const truncate = (string, n) => {
    return string?.length > n ? string.substr(0, n - 1) + '...' : string;
  };

  return (
    <div 
      className="banner"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.8) 100%), url(https://image.tmdb.org/t/p/original${featuredContent.backdrop_path})`
      }}
    >
      <div className="banner-content">
        <h1 className="banner-title">
          {featuredContent.title || featuredContent.name}
        </h1>
        <div className="banner-buttons">
          <button className="banner-button play">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z" fill="currentColor"/>
            </svg>
            Play
          </button>
          <button className="banner-button more-info">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
            </svg>
            More Info
          </button>
        </div>
        <h2 className="banner-description">
          {truncate(featuredContent.overview, 150)}
        </h2>
      </div>
      <div className="banner-fade-bottom"></div>
    </div>
  );
};

export default Banner;