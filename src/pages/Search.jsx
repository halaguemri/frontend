import { useState } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';
import { FaSearch, FaHeart, FaClock, FaStar } from 'react-icons/fa';

const Search = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await api.get(`/movies/search?q=${query}`);
      const moviesWithDetails = await Promise.all(
        res.data.map(async (movie) => {
          try {
            const detailRes = await api.get(`/movies/details/${movie.imdbID}`);
            return { ...movie, rating: detailRes.data.imdbRating || 'N/A' };
          } catch {
            return { ...movie, rating: 'N/A' };
          }
        })
      );
      setMovies(moviesWithDetails);
    } catch (err) {
      toast.error('Failed to fetch movies');
    }
    setLoading(false);
  };

  const saveMovie = async (movie, listType) => {
    try {
      await api.post('/saved', {
        movieId: movie.imdbID,
        title: movie.Title,
        poster: movie.Poster,
        listType
      });
      toast.success(`Added to ${listType === 'liked' ? 'Liked ❤️' : 'Watch Later ⏰'}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save movie');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-5xl font-bold text-gray-800 mb-10 text-center">Find Your Next Movie</h1>

      <div className="flex gap-3 mb-12 max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search movies (e.g. Inception, Interstellar...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="flex-1 p-5 input-field text-lg text-gray-800"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-orange-500 hover:bg-orange-600 text-white px-10 rounded-2xl font-semibold disabled:opacity-50 transition-colors shadow-md flex items-center gap-2"
        >
          <FaSearch />
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="bg-white rounded-2xl overflow-hidden movie-card shadow-lg hover:shadow-xl border border-orange-100 fade-in">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
              alt={movie.Title}
              className="w-full h-96 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg line-clamp-2 text-gray-800 mb-2">{movie.Title}</h3>
              <div className="flex items-center gap-2 mb-3">
                <FaStar className="text-yellow-500" />
                <span className="text-sm text-gray-600">{movie.rating !== 'N/A' ? movie.rating : movie.Year}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => saveMovie(movie, 'liked')}
                  className="flex-1 btn-secondary py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1"
                >
                  <FaHeart />
                  Like
                </button>
                <button
                  onClick={() => saveMovie(movie, 'watchlater')}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-1"
                >
                  <FaClock />
                  Later
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && query && !loading && (
        <p className="text-center text-gray-500 mt-10">No movies found. Try another search.</p>
      )}
    </div>
  );
};

export default Search;