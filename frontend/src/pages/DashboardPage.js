// src/pages/DashboardPage.js
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { teamsAPI, notificationsAPI } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';
import {
  Users, PlusCircle, Search, Bell, User as UserIcon,
  LayoutDashboard, Star, Code, ArrowRight, Sparkles
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user, loading: authLoading, unreadCount } = useAuth();
  const [myTeams, setMyTeams] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [recommendedTeams, setRecommendedTeams] = useState([]);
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
        const [teamsRes, notificationsRes, openTeamsRes] = await Promise.all([
          teamsAPI.getMyTeams(),
          notificationsAPI.getNotifications({ limit: 5 }),
          teamsAPI.getTeams({ status: 'recruiting', limit: 6 }).catch(() => ({ data: { teams: [] } }))
        ]);
        const mine = teamsRes.data || [];
        setMyTeams(mine);
        setNotifications(notificationsRes.data.notifications || []);

        const myTeamIds = new Set(mine.map((t) => t._id));
        const suggestions = (openTeamsRes.data.teams || []).filter((t) => !myTeamIds.has(t._id)).slice(0, 3);
        setRecommendedTeams(suggestions);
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

  const statCards = [
    { label: 'My Teams', value: myTeams.length, icon: Users, color: 'text-primary', bg: 'bg-primary/10 border-primary/20' },
    { label: 'Unread Alerts', value: unreadCount, icon: Bell, color: 'text-accent', bg: 'bg-accent/10 border-accent/20' },
    {
      label: 'Peer Rating',
      value: user.rating?.count > 0 ? `${user.rating.average} ★` : 'New',
      icon: Star,
      color: 'text-accent-amber',
      bg: 'bg-amber-500/10 border-amber-500/20'
    },
    { label: 'Skills Listed', value: user.profile?.skills?.length || 0, icon: Code, color: 'text-secondary', bg: 'bg-secondary/10 border-secondary/20' }
  ];

  return (
    <div className="min-h-screen bg-[#080b11] pt-28 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-8 font-heading text-center md:text-left flex items-center gap-3 justify-center md:justify-start tracking-tight"
        >
          <LayoutDashboard className="h-9 w-9 text-primary filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
          Welcome, {user.profile?.firstName || user.username}!
        </motion.h1>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-5 flex items-center gap-4"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${stat.bg}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-black text-white font-heading leading-none">{stat.value}</p>
                  <p className="text-xs text-mutedtext font-medium mt-1.5">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          <Link to="/teams/create" className="block group">
            <div className="h-24 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-primary/10 to-indigo-950/20 border border-primary/20 hover:border-primary/60 hover:shadow-glow-primary/10 transition-all duration-300 transform group-hover:-translate-y-1">
              <PlusCircle className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold text-lg font-heading">Create New Team</span>
            </div>
          </Link>

          <Link to="/teams" className="block group">
            <div className="h-24 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-secondary/10 to-cyan-950/20 border border-secondary/20 hover:border-secondary/60 hover:shadow-glow-secondary/10 transition-all duration-300 transform group-hover:-translate-y-1">
              <Search className="h-6 w-6 text-secondary group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold text-lg font-heading">Find a Team</span>
            </div>
          </Link>

          <Link to="/profile" className="block group">
            <div className="h-24 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-accent/10 to-rose-950/20 border border-accent/20 hover:border-accent/60 hover:shadow-[0_0_20px_rgba(244,63,94,0.1)] transition-all duration-300 transform group-hover:-translate-y-1">
              <UserIcon className="h-6 w-6 text-accent group-hover:scale-110 transition-transform" />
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
                {myTeams.map((team) => {
                  const isTeamLeader = team.leader?._id === user.id || team.leader === user.id;
                  return (
                    <Link to={`/teams/${team._id}`} key={team._id} className="block group">
                      <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-primary/40 hover:bg-slate-950/70 transition-all duration-300">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors truncate">
                              {team.name}
                            </h3>
                            {isTeamLeader && (
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-indigo-300 border border-primary/25">
                                Leader
                              </span>
                            )}
                          </div>
                          <p className="text-mutedtext text-xs mt-1">
                            {team.hackathon?.name ? `${team.hackathon.name} • ` : ''}
                            {team.members?.length || 0}/{team.maxMembers} members • Leader:{' '}
                            <span className="text-slate-300 font-medium">
                              {team.leader?.profile?.firstName || team.leader?.username || 'N/A'}
                            </span>
                          </p>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 flex-shrink-0 ${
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
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Recommended Open Squads */}
            {recommendedTeams.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 font-heading">
                    <Sparkles className="h-5 w-5 text-secondary" /> Open Squads to Explore
                  </h3>
                  <Link to="/teams" className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1">
                    See all <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {recommendedTeams.map((team) => (
                    <Link
                      key={team._id}
                      to={`/teams/${team._id}`}
                      className="bg-slate-950/40 border border-white/5 rounded-xl p-4 hover:border-secondary/40 transition-all group"
                    >
                      <h4 className="text-sm font-bold text-white group-hover:text-secondary transition-colors truncate">
                        {team.name}
                      </h4>
                      <p className="text-[11px] text-mutedtext mt-1 truncate">
                        {team.hackathon?.name || 'Open Hackathon'}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-2">
                        {team.members?.length || 0}/{team.maxMembers} members
                      </p>
                    </Link>
                  ))}
                </div>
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
                  <Link
                    to={notif.actionUrl || (notif.data?.teamId ? `/teams/${notif.data.teamId}` : '/notifications')}
                    key={notif._id}
                    className="block group"
                  >
                    <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4 hover:border-accent/40 hover:bg-slate-950/70 transition-all duration-300">
                      <h3 className="text-sm font-bold text-white flex justify-between items-center gap-2 group-hover:text-accent transition-colors">
                        <span className="truncate">{notif.title}</span>
                        {!notif.isRead && (
                          <span className="text-[10px] bg-accent/20 border border-accent/30 text-accent px-2 py-0.5 rounded-full font-bold flex-shrink-0">New</span>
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
