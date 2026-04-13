import { useEffect, useState } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';
import { FaHeart, FaTrash } from 'react-icons/fa';

const Liked = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/saved?listType=liked')
      .then(res => {
        setMovies(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load liked movies');
        setLoading(false);
      });
  }, []);

  const removeMovie = async (id) => {
    try {
      await api.delete(`/saved/${id}`);
      setMovies(movies.filter(m => m._id !== id));
      toast.success('Removed from Liked');
    } catch (err) {
      toast.error('Failed to remove movie');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-lg text-gray-600">Loading your liked movies...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-10">
        <FaHeart className="text-4xl text-pink-500" />
        <h2 className="text-4xl font-bold text-gray-800">My Liked Movies</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map(movie => (
          <div key={movie._id} className="bg-white rounded-2xl overflow-hidden movie-card shadow-lg hover:shadow-xl border border-pink-100 fade-in">
            <img src={movie.poster} alt={movie.title} className="w-full h-96 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg line-clamp-2 text-gray-800 mb-3">{movie.title}</h3>
              <button
                onClick={() => removeMovie(movie._id)}
                className="w-full btn-secondary py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2"
              >
                <FaTrash />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && (
        <div className="text-center py-20">
          <FaHeart className="text-6xl text-pink-200 mx-auto mb-4" />
          <p className="text-2xl text-gray-500 mb-2">No liked movies yet</p>
          <p className="text-gray-400">Search and add movies to your liked list!</p>
        </div>
      )}
    </div>
  );
};

export default Liked;