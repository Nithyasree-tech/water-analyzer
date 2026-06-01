import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white bg-opacity-10 backdrop-blur-md border-b border-cyan-500 border-opacity-30 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      
      {/* Logo */}
      <div 
        onClick={() => navigate('/')}
        className="flex items-center gap-3 cursor-pointer">
        <span className="text-3xl">💧</span>
        <div>
          <h1 className="text-white font-bold text-lg">CTO Analyzer</h1>
          <p className="text-cyan-300 text-xs">Water Reuse System</p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-3">

        {/* Home button - always visible */}
        <button
          onClick={() => navigate('/')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            location.pathname === '/'
              ? 'bg-cyan-500 text-white'
              : 'text-blue-300 hover:text-white hover:bg-white hover:bg-opacity-10'
          }`}>
          🏠 Home
        </button>

        {/* Show these only when logged in */}
        {user && (
          <>
            

            {/* Admin Panel - only for admin */}
            {user.role === 'admin' && (
              <button
                onClick={() => navigate('/admin')}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  location.pathname === '/admin'
                    ? 'bg-cyan-500 text-white'
                    : 'text-blue-300 hover:text-white hover:bg-white hover:bg-opacity-10'
                }`}>
                👨‍💼 Admin Panel
              </button>
            )}

            {/* User info */}
            <span className="text-blue-200 text-sm hidden md:block">
              🏭 {user.industryName}
            </span>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-opacity-40 transition-all">
              🚪 Logout
            </button>
          </>
        )}

        

      </div>
    </nav>
  );
};

export default Navbar;