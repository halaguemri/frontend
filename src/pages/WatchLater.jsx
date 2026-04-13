import { useEffect, useState } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';
import { FaClock, FaTrash } from 'react-icons/fa';

const WatchLater = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWatchLater = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get('/saved?listType=watchlater');
        setMovies(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load Watch Later movies');
        toast.error('Failed to load Watch Later movies');
      } finally {
        setLoading(false);
      }
    };

    fetchWatchLater();
  }, []);

  const removeMovie = async (id) => {
    try {
      await api.delete(`/saved/${id}`);
      setMovies(movies.filter(movie => movie._id !== id));
      toast.success('Removed from Watch Later');
    } catch (err) {
      toast.error('Failed to remove movie');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-lg text-gray-600">Loading your Watch Later list...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <p className="text-red-500 text-xl">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-10">
        <FaClock className="text-4xl text-purple-500" />
        <h2 className="text-4xl font-bold text-gray-800">Watch Later</h2>
      </div>

      {movies.length === 0 ? (
        <div className="text-center py-20">
          <FaClock className="text-6xl text-purple-200 mx-auto mb-4" />
          <p className="text-2xl text-gray-500 mb-2">Your Watch Later list is empty</p>
          <p className="text-gray-400">Search and add movies to watch them later!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <div
              key={movie._id}
              className="bg-white rounded-2xl overflow-hidden movie-card shadow-lg hover:shadow-xl border border-purple-100 fade-in"
            >
              <img
                src={
                  movie.poster && movie.poster !== 'N/A'
                    ? movie.poster
                    : 'https://via.placeholder.com/300x450?text=No+Image'
                }
                alt={movie.title}
                className="w-full h-96 object-cover"
              />

              <div className="p-5">
                <h3 className="font-semibold text-lg line-clamp-2 mb-3 text-gray-800">
                  {movie.title}
                </h3>

                <button
                  onClick={() => removeMovie(movie._id)}
                  className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <FaTrash />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchLater;