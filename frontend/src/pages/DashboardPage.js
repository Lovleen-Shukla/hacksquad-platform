// src/pages/DashboardPage.js
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { teamsAPI, notificationsAPI } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';
// Used all imported icons now to remove the warning
import { Users, PlusCircle, Search, Bell, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [myTeams, setMyTeams] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      if (authLoading || !user) {
        setDataLoading(false);
        return;
      }

      try {
        const [teamsRes, notificationsRes] = await Promise.all([
          teamsAPI.getMyTeams(),
          // Ensure your notificationsAPI returns { notifications: [], pagination: {} }
          // If it returns just an array, change to notificationsRes.data
          notificationsAPI.getNotifications({ limit: 5 })
        ]);
        setMyTeams(teamsRes.data);
        // Corrected based on the notifications API returning an object with a 'notifications' key
        setNotifications(notificationsRes.data.notifications);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data. Please try again.');
        toast.error('Failed to load dashboard data.');
      } finally {
        setDataLoading(false);
      }
    };

    if (!authLoading && user) {
      fetchData();
    }
  }, [user, authLoading]);

  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darkbg">
        <Loader size={64} color="text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center bg-darkbg text-red-400">
        <h2 className="text-3xl font-bold mb-4">Error Loading Dashboard</h2>
        <p>{error}</p>
        <Button onClick={() => window.location.reload()} className="mt-6">Retry</Button>
      </div>
    );
  }

  if (!user) {
    return <div className="min-h-screen pt-20 flex items-center justify-center text-lighttext">Please log in to view your dashboard.</div>;
  }

  return (
    <div className="min-h-screen bg-[#080b11] pt-28 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-10 font-heading text-center md:text-left flex items-center gap-3 justify-center md:justify-start tracking-tight"
        >
          <LayoutDashboard className="h-9 w-9 text-primary filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
          Welcome, {user.profile?.firstName || user.username}!
        </motion.h1>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <Link to="/teams/create" className="block group">
            <div className="h-28 flex flex-col justify-center items-center rounded-2xl bg-gradient-to-br from-primary/10 to-indigo-950/20 border border-primary/20 hover:border-primary/60 hover:shadow-glow-primary/10 transition-all duration-300 transform group-hover:-translate-y-1">
              <PlusCircle className="h-7 w-7 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold text-lg font-heading">Create New Team</span>
            </div>
          </Link>
          
          <Link to="/teams" className="block group">
            <div className="h-28 flex flex-col justify-center items-center rounded-2xl bg-gradient-to-br from-secondary/10 to-cyan-950/20 border border-secondary/20 hover:border-secondary/60 hover:shadow-glow-secondary/10 transition-all duration-300 transform group-hover:-translate-y-1">
              <Search className="h-7 w-7 text-secondary mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold text-lg font-heading">Find a Team</span>
            </div>
          </Link>

          <Link to="/profile" className="block group">
            <div className="h-28 flex flex-col justify-center items-center rounded-2xl bg-gradient-to-br from-accent/10 to-rose-950/20 border border-accent/20 hover:border-accent/60 hover:shadow-[0_0_20px_rgba(244,63,94,0.1)] transition-all duration-300 transform group-hover:-translate-y-1">
              <UserIcon className="h-7 w-7 text-accent mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold text-lg font-heading">My Profile</span>
            </div>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Teams Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/5"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
              <Users className="h-6 w-6 text-primary" /> My Teams
            </h2>
            {myTeams.length === 0 ? (
              <div className="bg-slate-950/20 rounded-xl p-8 border border-dashed border-white/10 text-center">
                <p className="text-mutedtext text-base mb-4">You are not part of any teams yet.</p>
                <div className="flex justify-center gap-3">
                  <Link to="/teams/create">
                    <Button variant="outline" className="px-4 py-2 text-sm">Create Team</Button>
                  </Link>
                  <Link to="/teams">
                    <Button className="px-4 py-2 text-sm">Find Team</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {myTeams.map(team => (
                  <Link to={`/teams/${team._id}`} key={team._id} className="block group">
                    <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4 flex items-center justify-between hover:border-primary/40 hover:bg-slate-950/70 transition-all duration-300">
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{team.name}</h3>
                        <p className="text-mutedtext text-xs mt-1">
                          Leader: <span className="text-slate-350 font-medium">{team.leader?.profile?.firstName || team.leader?.username || 'N/A'}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 ${
                          team.status === 'recruiting' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          team.status === 'full' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                          'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                        }`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${
                            team.status === 'recruiting' ? 'bg-emerald-400 animate-pulse' :
                            team.status === 'full' ? 'bg-sky-400' :
                            'bg-slate-400'
                          }`}></span>
                          {team.status.charAt(0).toUpperCase() + team.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* Notifications Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/5 flex flex-col"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
              <Bell className="h-6 w-6 text-accent" /> Notifications
            </h2>
            {notifications.length === 0 ? (
              <div className="bg-slate-950/20 rounded-xl p-8 border border-dashed border-white/10 text-center flex-grow flex items-center justify-center">
                <p className="text-mutedtext text-sm">No new notifications.</p>
              </div>
            ) : (
              <div className="space-y-4 flex-grow">
                {notifications.map(notif => (
                  <Link to={notif.actionUrl || '#'} key={notif._id} className="block group">
                    <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4 hover:border-accent/40 hover:bg-slate-950/70 transition-all duration-300">
                      <h3 className="text-sm font-bold text-white flex justify-between items-center group-hover:text-accent transition-colors">
                        {notif.title}
                        {!notif.isRead && (
                          <span className="text-[10px] bg-accent/20 border border-accent/30 text-accent px-2 py-0.5 rounded-full font-bold">New</span>
                        )}
                      </h3>
                      <p className="text-mutedtext text-xs mt-1.5 leading-relaxed">{notif.message}</p>
                      <p className="text-slate-500 text-[10px] mt-2.5">
                        {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
            <div className="mt-6 pt-4 border-t border-white/5">
              <Button variant="outline" className="w-full text-sm border-white/10 hover:bg-white/5" onClick={() => navigate('/notifications')}>
                View All Notifications
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;