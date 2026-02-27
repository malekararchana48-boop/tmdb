import React from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieRow from './components/MovieRow';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Banner />
      
      <div className="movie-rows">
        <MovieRow 
          title="Trending Now" 
          fetchUrl="/trending/all/day" 
          isLargeRow 
        />
        <MovieRow 
          title="Netflix Originals" 
          fetchUrl="/discover/tv?with_networks=213" 
        />
        <MovieRow 
          title="Top Rated" 
          fetchUrl="/movie/top_rated" 
        />
        <MovieRow 
          title="Action Movies" 
          fetchUrl="/discover/movie?with_genres=28" 
        />
        <MovieRow 
          title="Comedy Movies" 
          fetchUrl="/discover/movie?with_genres=35" 
        />
        <MovieRow 
          title="Horror Movies" 
          fetchUrl="/discover/movie?with_genres=27" 
        />
        <MovieRow 
          title="Romance Movies" 
          fetchUrl="/discover/movie?with_genres=10749" 
        />
        <MovieRow 
          title="Documentaries" 
          fetchUrl="/discover/movie?with_genres=99" 
        />
      </div>
    </div>
  );
}

export default App;
