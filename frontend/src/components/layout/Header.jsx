import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FaBars, FaTimes, FaUser, FaPlusCircle, FaHome, FaEnvelope, FaInfoCircle } from 'react-icons/fa';
import { useState } from 'react';

const Header = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-2xl sticky top-0 z-50 border-b-2 border-indigo-500/20 backdrop-blur-sm">
      <nav className="container mx-auto px-4 py-5">
        <div className="flex justify-between items-center">
          {/* Logo with 3D Effect */}
          <Link to="/" className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform drop-shadow-sm">
            Clean Blog
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-indigo-600 hover:text-indigo-700 transition-colors p-2 rounded-lg hover:bg-indigo-50"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="flex items-center gap-2 px-4 py-2.5 text-gray-700 hover:text-indigo-600 transition-all font-semibold rounded-lg hover:bg-indigo-50 transform hover:scale-105">
              <FaHome className="text-lg" />
              <span>Home</span>
            </Link>
            <Link to="/about" className="flex items-center gap-2 px-4 py-2.5 text-gray-700 hover:text-indigo-600 transition-all font-semibold rounded-lg hover:bg-indigo-50 transform hover:scale-105">
              <FaInfoCircle className="text-lg" />
              <span>About</span>
            </Link>
            <Link to="/contact" className="flex items-center gap-2 px-4 py-2.5 text-gray-700 hover:text-indigo-600 transition-all font-semibold rounded-lg hover:bg-indigo-50 transform hover:scale-105">
              <FaEnvelope className="text-lg" />
              <span>Contact</span>
            </Link>
            
            {user ? (
              <>
                <Link to="/create-post" className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all shadow-lg shadow-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/50 transform hover:-translate-y-1">
                  <FaPlusCircle />
                  <span>New Post</span>
                </Link>
                <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 text-gray-700 hover:text-indigo-600 transition-all font-semibold rounded-lg hover:bg-indigo-50">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                    {user.profilePhoto ? (
                      <img src={user.profilePhoto} alt={user.username} className="w-full h-full object-cover" />
                    ) : (
                      <FaUser className="text-white text-xs" />
                    )}
                  </div>
                  <span>{user.username}</span>
                </Link>
                <button 
                  onClick={logout}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold rounded-xl hover:from-red-600 hover:to-rose-700 transition-all shadow-lg shadow-red-500/40 hover:shadow-xl hover:shadow-red-500/50 transform hover:-translate-y-1"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-5 py-2.5 text-gray-700 hover:text-indigo-600 transition-all font-semibold rounded-lg hover:bg-indigo-50">
                  Login
                </Link>
                <Link to="/register" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-1">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-6 pb-4 space-y-3 animate-fadeIn">
            <Link 
              to="/" 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all rounded-xl font-semibold"
            >
              <FaHome className="text-lg" />
              <span>Home</span>
            </Link>
            <Link 
              to="/about"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all rounded-xl font-semibold"
            >
              <FaInfoCircle className="text-lg" />
              <span>About</span>
            </Link>
            <Link 
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all rounded-xl font-semibold"
            >
              <FaEnvelope className="text-lg" />
              <span>Contact</span>
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/create-post"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:from-emerald-600 hover:to-green-700 transition-all rounded-xl shadow-lg font-bold"
                >
                  <FaPlusCircle />
                  <span>New Post</span>
                </Link>
                <Link 
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3.5 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all rounded-xl font-semibold"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                    {user.profilePhoto ? (
                      <img src={user.profilePhoto} alt={user.username} className="w-full h-full object-cover" />
                    ) : (
                      <FaUser className="text-white text-xs" />
                    )}
                  </div>
                  <span>Profile</span>
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="w-full px-4 py-3.5 bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 transition-all rounded-xl shadow-lg font-bold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3.5 text-center text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all rounded-xl font-semibold"
                >
                  Login
                </Link>
                <Link 
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3.5 text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transition-all rounded-xl shadow-lg font-bold"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;