// src/components/Common/Navbar.js (COMPLETE AND CORRECTED)
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from './Button';
import { Users, LogOut, User as UserIcon, LayoutDashboard, PlusCircle, Search, Bell as BellIcon, UserSearch } from 'lucide-react'; // <--- ADDED UserSearch icon
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('userId'); // Ensure userId is also cleared
    navigate('/login');
    toast.success('Logged out successfully!');
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-darkbg/60 backdrop-blur-lg border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo and Site Title */}
        <Link to="/" className="flex items-center space-x-2 text-white text-2xl font-bold font-heading">
          <Users className="h-7 w-7 text-primary filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">HackSquad</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-1">
          {user ? ( // If user is logged in
            <>
              <Link to="/dashboard" className="text-mutedtext hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-white/5">
                <LayoutDashboard className="h-4.5 w-4.5" /> Dashboard
              </Link>
              <Link to="/teams" className="text-mutedtext hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-white/5">
                <Search className="h-4.5 w-4.5" /> Find Teams
              </Link>
              <Link to="/users" className="text-mutedtext hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-white/5"> {/* <--- NEW LINK FOR USERS */}
                <UserSearch className="h-4.5 w-4.5" /> Find Hackers
              </Link>
              <Link to="/teams/create" className="text-mutedtext hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-white/5">
                <PlusCircle className="h-4.5 w-4.5" /> Create Team
              </Link>
              <Link to="/notifications" className="text-mutedtext hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-white/5">
                <BellIcon className="h-4.5 w-4.5" /> Notifications
              </Link>
            </>
          ) : ( // If user is not logged in
            <>
              <Link to="/teams" className="text-mutedtext hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5">
                Find Teams
              </Link>
              <Link to="/about" className="text-mutedtext hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5">
                About
              </Link>
            </>
          )}
        </div>

        {/* Auth Buttons / User Actions */}
        <div className="flex items-center space-x-3">
          {user ? ( // If user is logged in
            <>
              {/* Profile Link with Avatar */}
              <Link to="/profile" className="flex items-center space-x-2 text-mutedtext hover:text-white transition-all duration-200 text-sm font-medium px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/20 hover:bg-white/5">
                {user.profile?.avatar ? (
                  <img src={user.profile.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border border-primary/50" />
                ) : (
                  <UserIcon className="h-4.5 w-4.5" /> // Default icon if no avatar
                )}
                <span className="hidden sm:inline">{user.profile?.firstName || user.username}</span>
              </Link>
              {/* Logout Button */}
              <Button onClick={handleLogout} variant="outline" className="px-3.5 py-1.5 text-sm flex items-center gap-1 border border-white/10 hover:border-white/20 bg-white/5">
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </>
          ) : ( // If user is not logged in
            <>
              <Button variant="secondary" className="px-4 py-1.5 text-sm border-none bg-white/5 hover:bg-white/10 text-lighttext" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button className="px-4 py-1.5 text-sm bg-gradient-to-r from-primary to-secondary text-white border-none hover:shadow-glow-primary" onClick={() => navigate('/register')}>
                Register
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;