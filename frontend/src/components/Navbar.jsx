import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Flame, Bookmark, GitCompare, Lock, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { useCompare } from '../context/CompareContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { favorites } = useFavorites();
  const { compareList, setCompareOpen } = useCompare();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Bikes', path: '/bikes' }
  ];

  return (
    <nav className="sticky top-0 z-40 bg-velocity-black/80 backdrop-blur-md border-b border-velocity-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img 
              src="/images/ssp_logo.png" 
              alt="SSP Super Bikes Logo" 
              className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
            <span className="font-heading font-black text-xl sm:text-2xl tracking-wider text-white">
              SSP <span className="text-velocity-red">SUPER BIKES</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-heading text-sm font-semibold uppercase tracking-wider transition-colors duration-300 hover:text-velocity-red ${
                    isActive ? 'text-velocity-red neon-text-red' : 'text-gray-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Icons / Admin buttons */}
          <div className="hidden md:flex items-center gap-5">
            {/* Compare Trigger Button */}
            <button
              onClick={() => setCompareOpen(true)}
              className="relative p-2 text-gray-300 hover:text-velocity-red transition-colors duration-300"
              title="Compare Bikes"
            >
              <GitCompare className="w-5 h-5" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-velocity-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Favorites Link */}
            <Link
              to="/bikes?view=favorites"
              className="relative p-2 text-gray-300 hover:text-velocity-red transition-colors duration-300"
              title="Saved Favorites"
            >
              <Bookmark className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-velocity-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Admin Dashboard */}
            {admin ? (
              <div className="flex items-center gap-4 border-l border-white/10 pl-5">
                <Link
                  to="/admin"
                  className="font-heading text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-velocity-red flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" /> Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-velocity-red transition-colors duration-300"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="font-heading text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-300"
              >
                Admin Access
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Compare Trigger */}
            <button
              onClick={() => setCompareOpen(true)}
              className="relative p-2 text-gray-300 hover:text-velocity-red"
            >
              <GitCompare className="w-5 h-5" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-velocity-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {compareList.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-velocity-dark/95 border-b border-velocity-border transition-all duration-300">
          <div className="px-4 pt-3 pb-6 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block font-heading text-base font-semibold uppercase tracking-wider py-2 ${
                    isActive ? 'text-velocity-red' : 'text-gray-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Favorites */}
            <Link
              to="/bikes?view=favorites"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 font-heading text-base font-semibold uppercase tracking-wider py-2 text-gray-300 hover:text-velocity-red"
            >
              <Bookmark className="w-5 h-5 text-velocity-red" />
              Favorites ({favorites.length})
            </Link>

            {/* Mobile Admin Section */}
            {admin ? (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 font-heading text-base font-semibold uppercase tracking-wider text-gray-300"
                >
                  <Lock className="w-4 h-4 text-velocity-red" /> Admin Panel
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 font-heading text-base font-semibold uppercase tracking-wider text-gray-400 hover:text-velocity-red"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block pt-2 font-heading text-sm uppercase tracking-wider text-gray-400"
              >
                Admin Access
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
