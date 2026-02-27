import axios from 'axios';

// TMDB API configuration
const API_KEY = 'YOUR_TMDB_API_KEY'; // You need to get this from https://www.themoviedb.org/settings/api
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

// Create axios instance for TMDB API
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY
  }
});

// Mock data to use when API key is not provided
const mockMovies = [
  {
    id: 1,
    title: "Stranger Things",
    name: "Stranger Things",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    backdrop_path: "/rqoshZU642XK7mXIicBEzfD4tdg.jpg",
    vote_average: 8.6,
    release_date: "2016-07-15",
    first_air_date: "2016-07-15",
    genre_ids: [18, 10765, 9648],
    media_type: "tv"
  },
  {
    id: 2,
    title: "The Crown",
    name: "The Crown",
    overview: "This drama follows the political rivalies and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
    poster_path: "/gX8SYlnL9ZznfZwEH4KJUePBFUM.jpg",
    backdrop_path: "/yVUAfbrP33cFQC3Nf4xRNrAX0Oo.jpg",
    vote_average: 8.2,
    release_date: "2016-11-04",
    first_air_date: "2016-11-04",
    genre_ids: [18],
    media_type: "tv"
  },
  {
    id: 3,
    title: "Money Heist",
    name: "Money Heist",
    overview: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
    poster_path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    backdrop_path: "/gavyCu1UaTaTNPsVaGXT6pe5u24.jpg",
    vote_average: 8.3,
    release_date: "2017-05-02",
    first_air_date: "2017-05-02",
    genre_ids: [80, 18],
    media_type: "tv"
  },
  {
    id: 4,
    title: "Dark",
    name: "Dark",
    overview: "A family saga with a supernatural twist, set in a German town, where the disappearance of two young children exposes the double lives and fractured relationships among four families.",
    poster_path: "/31Vp61WvfEK2icQn8x4F8bcNHQY.jpg",
    backdrop_path: "/d27buDvqVsLsJ7xn112kX0tK1bT.jpg",
    vote_average: 8.5,
    release_date: "2017-12-01",
    first_air_date: "2017-12-01",
    genre_ids: [18, 9648, 10765],
    media_type: "tv"
  },
  {
    id: 5,
    title: "Ozark",
    name: "Ozark",
    overview: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
    poster_path: "/dRL5uM387ccj9c6K8Nz452bMm8z.jpg",
    backdrop_path: "/tG9buLt0Zt2hzEVNbDJyq8sN6kh.jpg",
    vote_average: 8.4,
    release_date: "2017-07-21",
    first_air_date: "2017-07-21",
    genre_ids: [80, 18],
    media_type: "tv"
  }
];

const mockTrending = [
  {
    id: 6,
    title: "Wednesday",
    name: "Wednesday",
    overview: "While attending Nevermore Academy, Wednesday Addams attempts to master her emerging psychic ability, thwart a killing spree and solve the mystery that tormented her town.",
    poster_path: "/9PFyPZ64IydtyHK1EkMN3j2VhOb.jpg",
    backdrop_path: "/iqf5a9s43bGQdnzV5bQfYd20T0S.jpg",
    vote_average: 8.7,
    release_date: "2022-11-23",
    first_air_date: "2022-11-23",
    genre_ids: [10765, 9648, 18],
    media_type: "tv"
  },
  {
    id: 7,
    title: "The Witcher",
    name: "The Witcher",
    overview: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    poster_path: "/7vRBscVPGwVhHwAR1r2yWmYmtqN.jpg",
    backdrop_path: "/34OGjFEbHj0E3lE2w0iTUVq0CBz.jpg",
    vote_average: 8.0,
    release_date: "2019-12-20",
    first_air_date: "2019-12-20",
    genre_ids: [10765, 10759, 18],
    media_type: "tv"
  },
  {
    id: 8,
    title: "Squid Game",
    name: "Squid Game",
    overview: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    poster_path: "/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
    backdrop_path: "/eO0QV5qJaEngP1Ax9w3eV6bJG2f.jpg",
    vote_average: 7.8,
    release_date: "2021-09-17",
    first_air_date: "2021-09-17",
    genre_ids: [10759, 9648, 18],
    media_type: "tv"
  }
];

export const tmdbService = {
  // Fetch trending movies and TV shows
  getTrending: async () => {
    try {
      // Check if we have a valid API key
      if (API_KEY === 'YOUR_TMDB_API_KEY') {
        // Return mock data if no API key is provided
        return { results: [...mockMovies, ...mockTrending] };
      }
      
      // In production, you would use:
      const response = await tmdbApi.get('/trending/all/day');
      return response.data;
    } catch (error) {
      console.error('Error fetching trending:', error);
      // Fallback to mock data if API fails
      return { results: [...mockMovies, ...mockTrending] };
    }
  },

  // Fetch movies by category
  getMoviesByCategory: async (category) => {
    try {
      if (API_KEY === 'YOUR_TMDB_API_KEY') {
        // Return mock data if no API key is provided
        return { results: mockMovies };
      }
      
      // In production, you would use:
      const response = await tmdbApi.get(`/movie/${category}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${category} movies:`, error);
      // Fallback to mock data if API fails
      return { results: mockMovies };
    }
  },

  // Fetch TV shows by category
  getTVShowsByCategory: async (category) => {
    try {
      if (API_KEY === 'YOUR_TMDB_API_KEY') {
        // Return mock data if no API key is provided
        return { results: mockTrending };
      }
      
      // In production, you would use:
      const response = await tmdbApi.get(`/tv/${category}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${category} TV shows:`, error);
      // Fallback to mock data if API fails
      return { results: mockTrending };
    }
  },

  // Search for movies/TV shows
  search: async (query) => {
    try {
      if (API_KEY === 'YOUR_TMDB_API_KEY') {
        // Return mock data if no API key is provided
        return { results: [...mockMovies, ...mockTrending].filter(item => 
          item.title.toLowerCase().includes(query.toLowerCase())
        )};
      }
      
      // In production, you would use:
      const response = await tmdbApi.get('/search/multi', { 
        params: { 
          query,
          api_key: API_KEY
        } 
      });
      return response.data;
    } catch (error) {
      console.error('Error searching:', error);
      // Fallback to mock data if API fails
      return { results: [...mockMovies, ...mockTrending].filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase())
      )};
    }
  }
};

export default tmdbService;