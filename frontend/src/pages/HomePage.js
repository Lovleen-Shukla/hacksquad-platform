// src/pages/HomePage.js
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Common/Button';
import TeamCard from '../components/Teams/TeamCard';
import { statsAPI, teamsAPI } from '../services/api';
import {
  Users, Code, Lightbulb, Zap, ArrowRight,
  Rocket, MessageSquare, Star, ShieldCheck
} from 'lucide-react';

const HomePage = () => {
  const [stats, setStats] = useState(null);
  const [featuredTeams, setFeaturedTeams] = useState([]);

  useEffect(() => {
    const loadHighlights = async () => {
      try {
        const [statsRes, teamsRes] = await Promise.all([
          statsAPI.getStats().catch(() => null),
          teamsAPI.getTeams({ limit: 3, status: 'recruiting' }).catch(() => null)
        ]);
        if (statsRes?.data) setStats(statsRes.data);
        if (teamsRes?.data?.teams) setFeaturedTeams(teamsRes.data.teams);
      } catch {
        // Non-blocking landing page enhancement
      }
    };
    loadHighlights();
  }, []);

  const statItems = [
    { label: 'Active Hackers', value: stats?.hackers ?? '—', icon: Users, color: 'text-primary' },
    { label: 'Open Squads', value: stats?.recruitingTeams ?? '—', icon: Rocket, color: 'text-secondary' },
    { label: 'Chat Messages', value: stats?.messages ?? '—', icon: MessageSquare, color: 'text-emerald-400' },
    { label: 'Peer Reviews', value: stats?.reviews ?? '—', icon: Star, color: 'text-accent-amber' }
  ];

  return (
    <div className="min-h-screen bg-darkbg text-lighttext">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-[92vh] pt-28 pb-16 px-4 overflow-hidden bg-[#04060a]">
        <div className="absolute -top-40 -left-40 w-[480px] h-[480px] bg-primary rounded-full filter blur-[130px] opacity-15 animate-blob"></div>
        <div className="absolute top-72 -right-40 w-[480px] h-[480px] bg-secondary rounded-full filter blur-[130px] opacity-15 animate-blob-2000"></div>
        <div className="absolute -bottom-20 left-1/4 w-[420px] h-[420px] bg-accent rounded-full filter blur-[130px] opacity-10 animate-blob-4000"></div>

        <div className="text-center relative z-10 max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 mb-6 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Real-time hackathon team matching & collaboration
          </motion.div>

          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="text-5xl md:text-7xl font-black mb-6 leading-[1.08] font-heading tracking-tight"
          >
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Find Your Dream
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-secondary bg-clip-text text-transparent filter drop-shadow-[0_0_20px_rgba(99,102,241,0.35)]">
              Hackathon Team.
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
            className="text-lg md:text-xl text-mutedtext mb-10 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Connect with skilled developers, UI/UX designers, and visionary problem-solvers to form balanced squads, chat live, and ship award-winning projects faster.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto"
          >
            <Link to="/teams" className="w-full sm:w-auto">
              <Button className="w-full px-8 py-3.5 text-base bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary">
                <Code className="h-5 w-5" /> Explore Teams
              </Button>
            </Link>
            <Link to="/users" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full px-8 py-3.5 text-base border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20">
                <Users className="h-5 w-5" /> Browse Hackers
              </Button>
            </Link>
          </motion.div>

          {/* Live Platform Stats */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {statItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col items-center hover:border-white/20 transition-colors"
                >
                  <Icon className={`h-5 w-5 mb-2 ${item.color}`} />
                  <p className="text-3xl font-black text-white font-heading">{item.value}</p>
                  <p className="text-xs text-mutedtext font-medium mt-1">{item.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Recruiting Teams */}
      {featuredTeams.length > 0 && (
        <section className="py-20 px-4 bg-[#080b11] border-t border-white/5">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Live Now</p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white font-heading">
                  Featured Recruiting Teams
                </h2>
              </div>
              <Link
                to="/teams"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-indigo-300 transition-colors"
              >
                View all teams <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {featuredTeams.map((team) => (
                <TeamCard key={team._id} team={team} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-24 px-4 bg-darkbg border-t border-white/5">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-heading">
              Why HackSquad?
            </h2>
            <p className="text-mutedtext text-lg max-w-xl mx-auto">
              Everything you need to discover teammates, organize your idea, and ship before the deadline.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center flex flex-col items-center hover:border-primary/40 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <Lightbulb className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-heading">Find Your Perfect Match</h3>
              <p className="text-mutedtext text-base leading-relaxed">
                Filter hackers and teams by tech stack, university, experience level, timezone, and hackathon track.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center flex flex-col items-center hover:border-secondary/40 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-heading">Real-Time Collaboration</h3>
              <p className="text-mutedtext text-base leading-relaxed">
                Stay aligned with live Socket.IO team chat rooms, instant application alerts, and smart squad dashboards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center flex flex-col items-center hover:border-accent/40 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-heading">Trusted Peer Ratings</h3>
              <p className="text-mutedtext text-base leading-relaxed">
                Showcase past hackathons, ship portfolios, and collect verified teammate reviews after every sprint.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-[#04060a] border-t border-white/5">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 font-heading">
              How It Works
            </h2>
            <p className="text-mutedtext">Go from solo builder to full-strength team in minutes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Build Your Profile', desc: 'Highlight your stack, past projects, GitHub/LinkedIn, and preferred hackathon roles.' },
              { step: '02', title: 'Join or Launch a Team', desc: 'Apply to open squads in one click or publish your project idea to recruit talent.' },
              { step: '03', title: 'Chat, Build & Win', desc: 'Coordinate in live team chat, ship your prototype, and leave teammate reviews.' }
            ].map((item) => (
              <div key={item.step} className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden">
                <span className="text-5xl font-black text-white/5 font-heading absolute top-3 right-5 select-none">
                  {item.step}
                </span>
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Step {item.step}</p>
                <h3 className="text-xl font-bold text-white mb-2 font-heading">{item.title}</h3>
                <p className="text-sm text-mutedtext leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-darkbg border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-indigo-950/60 via-slate-950/80 to-cyan-950/60 border border-white/10 p-12 rounded-3xl text-center overflow-hidden shadow-2xl"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-primary/15 rounded-full filter blur-[90px] pointer-events-none"></div>

            <div className="relative z-10">
              <Zap className="h-10 w-10 text-accent-amber mx-auto mb-4" />
              <h2 className="text-4xl md:text-5xl font-black mb-4 font-heading tracking-tight">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-mutedtext text-lg mb-9 max-w-xl mx-auto">
                Join HackSquad today or sign in with the demo account to explore live teams and chats right away.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/register" className="inline-block">
                  <Button className="px-10 py-4 text-base font-bold bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary w-full sm:w-auto">
                    Create Free Account
                  </Button>
                </Link>
                <Link to="/login" className="inline-block">
                  <Button variant="secondary" className="px-8 py-4 text-base font-bold w-full sm:w-auto">
                    Try Demo Login
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#04060a] border-t border-white/5">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white font-bold font-heading text-xl">
            <Users className="h-6 w-6 text-primary" />
            HackSquad
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-mutedtext">
            <Link to="/teams" className="hover:text-white transition-colors">Explore Teams</Link>
            <Link to="/users" className="hover:text-white transition-colors">Find Hackers</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
            <Link to="/register" className="hover:text-white transition-colors">Register</Link>
          </div>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} HackSquad. Built for hackers worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
