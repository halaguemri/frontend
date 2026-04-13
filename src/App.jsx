import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import Liked from './pages/Liked';
import WatchLater from './pages/WatchLater';
import './index.css';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function AppContent() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<PrivateRoute><Search /></PrivateRoute>} />
        <Route path="/liked" element={<PrivateRoute><Liked /></PrivateRoute>} />
        <Route path="/watchlater" element={<PrivateRoute><WatchLater /></PrivateRoute>} />
      </Routes>
      <Toaster position="top-right" />
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 text-gray-800">
          <AppContent />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;