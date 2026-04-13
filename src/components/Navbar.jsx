import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSearch, FaHeart, FaClock, FaSignInAlt, FaUserPlus, FaSignOutAlt, FaFilm } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="relative bg-white/80 backdrop-blur-lg shadow-lg border-b border-pastel-peach/30">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-pastel-blush/20 via-transparent to-pastel-lavender/20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="group flex items-center gap-2 text-2xl font-bold transition-all duration-300"
          >
            <div className="relative">
              <FaFilm className="text-pastel-coral transition-all duration-300 group-hover:scale-110 group-hover:rotate-6" />
              <div className="absolute inset-0 bg-gradient-to-r from-pastel-coral to-pastel-pink blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10" />
            </div>
            <span className="bg-gradient-to-r from-pastel-coral to-pastel-pink bg-clip-text text-transparent">
              MovieMood
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex gap-4 md:gap-6 items-center">
            {isAuthenticated ? (
              <>
                {/* Search Link */}
                <Link 
                  to="/" 
                  className="group flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-pastel-coral transition-all duration-300 rounded-lg hover:bg-pastel-coral/10 relative overflow-hidden"
                >
                  <FaSearch className="transition-transform duration-300 group-hover:scale-110" />
                  <span className="hidden sm:inline font-medium">Search</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pastel-coral/0 via-pastel-coral/5 to-pastel-coral/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                </Link>

                {/* Liked Link */}
                <Link 
                  to="/liked" 
                  className="group flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-pastel-pink transition-all duration-300 rounded-lg hover:bg-pastel-pink/10 relative overflow-hidden"
                >
                  <FaHeart className="transition-all duration-300 group-hover:scale-110 group-hover:animate-pulse" />
                  <span className="hidden sm:inline font-medium">Liked</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pastel-pink/0 via-pastel-pink/5 to-pastel-pink/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                </Link>

                {/* Watch Later Link */}
                <Link 
                  to="/watchlater" 
                  className="group flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-pastel-lavender transition-all duration-300 rounded-lg hover:bg-pastel-lavender/10 relative overflow-hidden"
                >
                  <FaClock className="transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
                  <span className="hidden sm:inline font-medium">Watch Later</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pastel-lavender/0 via-pastel-lavender/5 to-pastel-lavender/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                </Link>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="group relative flex items-center gap-2 bg-gradient-to-r from-pastel-coral to-pastel-pink text-white px-5 py-2 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pastel-pink to-pastel-coral opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <FaSignOutAlt className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="relative z-10 hidden sm:inline">Logout</span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                  </div>
                </button>
              </>
            ) : (
              <>
                {/* Login Link */}
                <Link 
                  to="/login" 
                  className="group flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-pastel-coral transition-all duration-300 rounded-lg hover:bg-pastel-coral/10 relative overflow-hidden"
                >
                  <FaSignInAlt className="transition-transform duration-300 group-hover:translate-x-[-2px]" />
                  <span className="font-medium">Login</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pastel-coral/0 via-pastel-coral/5 to-pastel-coral/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                </Link>

                {/* Register Button */}
                <Link 
                  to="/register" 
                  className="group relative flex items-center gap-2 bg-gradient-to-r from-pastel-pink to-pastel-lavender text-white px-5 py-2 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pastel-lavender to-pastel-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <FaUserPlus className="relative z-10 transition-transform duration-300 group-hover:scale-110" />
                  <span className="relative z-10">Register</span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                  </div>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom decorative gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pastel-coral/50 to-transparent" />
    </nav>
  );
};

export default Navbar;