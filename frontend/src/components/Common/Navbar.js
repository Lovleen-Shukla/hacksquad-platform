// src/components/Common/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import {
  Users, LogOut, User as UserIcon, LayoutDashboard, PlusCircle,
  Search, Bell as BellIcon, UserSearch, Menu, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { resolveAssetUrl } from '../../services/api';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout, unreadCount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
    toast.success('Logged out successfully!');
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const navLinkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 relative ${
      isActive(path)
        ? 'text-white bg-white/10 border border-white/10'
        : 'text-mutedtext hover:text-white hover:bg-white/5 border border-transparent'
    }`;

  const avatarSrc = resolveAssetUrl(user?.profile?.avatar);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3.5 bg-darkbg/75 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.35)]"
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center space-x-2 text-white text-2xl font-bold font-heading flex-shrink-0"
        >
          <Users className="h-7 w-7 text-primary filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            HackSquad
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-1">
          {user ? (
            <>
              <Link to="/dashboard" className={navLinkClass('/dashboard')}>
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Link>
              <Link to="/teams" className={navLinkClass('/teams')}>
                <Search className="h-4 w-4" /> Find Teams
              </Link>
              <Link to="/users" className={navLinkClass('/users')}>
                <UserSearch className="h-4 w-4" /> Find Hackers
              </Link>
              <Link to="/teams/create" className={navLinkClass('/teams/create')}>
                <PlusCircle className="h-4 w-4" /> Create Team
              </Link>
              <Link to="/notifications" className={navLinkClass('/notifications')}>
                <BellIcon className="h-4 w-4" /> Notifications
                {unreadCount > 0 && (
                  <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center shadow-[0_0_10px_rgba(244,63,94,0.6)]">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>
            </>
          ) : (
            <>
              <Link to="/teams" className={navLinkClass('/teams')}>
                Find Teams
              </Link>
              <Link to="/users" className={navLinkClass('/users')}>
                Find Hackers
              </Link>
              <Link to="/about" className={navLinkClass('/about')}>
                About
              </Link>
            </>
          )}
        </div>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center space-x-3">
          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center space-x-2 text-mutedtext hover:text-white transition-all duration-200 text-sm font-medium px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/20 hover:bg-white/5"
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt="Avatar"
                    className="w-7 h-7 rounded-full object-cover border border-primary/50"
                  />
                ) : (
                  <UserIcon className="h-4 w-4" />
                )}
                <span>{user.profile?.firstName || user.username}</span>
              </Link>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="px-3.5 py-1.5 text-sm flex items-center gap-1 border border-white/10 hover:border-white/20 bg-white/5"
              >
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                className="px-4 py-1.5 text-sm border-none bg-white/5 hover:bg-white/10 text-lighttext"
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
              <Button
                className="px-4 py-1.5 text-sm bg-gradient-to-r from-primary to-secondary text-white border-none hover:shadow-glow-primary"
                onClick={() => navigate('/register')}
              >
                Register
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-lighttext hover:bg-white/10 transition-colors relative"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          {user && unreadCount > 0 && !mobileOpen && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-accent" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-white/5 mt-3 pt-3"
          >
            <div className="flex flex-col space-y-1.5 pb-2">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)} className={navLinkClass('/dashboard')}>
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  <Link to="/teams" onClick={() => setMobileOpen(false)} className={navLinkClass('/teams')}>
                    <Search className="h-4 w-4" /> Find Teams
                  </Link>
                  <Link to="/users" onClick={() => setMobileOpen(false)} className={navLinkClass('/users')}>
                    <UserSearch className="h-4 w-4" /> Find Hackers
                  </Link>
                  <Link to="/teams/create" onClick={() => setMobileOpen(false)} className={navLinkClass('/teams/create')}>
                    <PlusCircle className="h-4 w-4" /> Create Team
                  </Link>
                  <Link to="/notifications" onClick={() => setMobileOpen(false)} className={navLinkClass('/notifications')}>
                    <BellIcon className="h-4 w-4" /> Notifications
                    {unreadCount > 0 && (
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-accent text-white text-[10px] font-bold">
                        {unreadCount}
                      </span>
                    )}
                  </Link>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className={navLinkClass('/profile')}>
                    <UserIcon className="h-4 w-4" /> My Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 flex items-center gap-1.5"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/teams" onClick={() => setMobileOpen(false)} className={navLinkClass('/teams')}>
                    Find Teams
                  </Link>
                  <Link to="/users" onClick={() => setMobileOpen(false)} className={navLinkClass('/users')}>
                    Find Hackers
                  </Link>
                  <Link to="/about" onClick={() => setMobileOpen(false)} className={navLinkClass('/about')}>
                    About
                  </Link>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="secondary"
                      className="flex-1 py-2 text-sm"
                      onClick={() => { setMobileOpen(false); navigate('/login'); }}
                    >
                      Login
                    </Button>
                    <Button
                      className="flex-1 py-2 text-sm"
                      onClick={() => { setMobileOpen(false); navigate('/register'); }}
                    >
                      Register
                    </Button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
