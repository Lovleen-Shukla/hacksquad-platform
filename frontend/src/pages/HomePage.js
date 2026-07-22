// src/pages/HomePage.js
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
// Navbar is now handled in App.js, so it's removed from here
import Button from '../components/Common/Button';
import { Users, Code, Lightbulb, Zap } from 'lucide-react'; // Icons for features

const HomePage = () => {
  return (
    <div className="min-h-screen bg-darkbg text-lighttext">
      {/* Navbar is rendered globally in App.js */}

      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen pt-24 pb-12 px-4 overflow-hidden bg-[#04060a]">
        {/* Background Blobs for atmospheric space effect */}
        <div className="absolute -top-40 -left-40 w-[450px] h-[450px] bg-primary rounded-full filter blur-[120px] opacity-15 animate-blob"></div>
        <div className="absolute top-80 -right-40 w-[450px] h-[450px] bg-secondary rounded-full filter blur-[120px] opacity-15 animate-blob-2000"></div>
        <div className="absolute -bottom-20 left-1/4 w-[400px] h-[400px] bg-accent rounded-full filter blur-[120px] opacity-10 animate-blob-4000"></div>

        <div className="text-center relative z-10 max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] font-heading tracking-tight"
          >
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Find Your Dream</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">Hackathon Team.</span>
          </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="text-lg md:text-xl text-mutedtext mb-10 max-w-2xl mx-auto font-medium"
          >
            Connect with skilled developers, UI/UX designers, and visionary problem-solvers to build groundbreaking projects and ship faster.
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto"
          >
            <Link to="/teams" className="w-full sm:w-auto">
              <Button className="w-full px-8 py-3.5 text-base bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary">
                <Code className="h-5 w-5" /> Explore Teams
              </Button>
            </Link>
            <Link to="/register" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full px-8 py-3.5 text-base border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20">
                <Users className="h-5 w-5" /> Join HackSquad
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-darkbg border-t border-white/5">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-heading">
              Why HackSquad?
            </h2>
            <p className="text-mutedtext text-lg max-w-xl mx-auto">
              We provide the collaboration tools and match-making filters you need to build winning teams.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center flex flex-col items-center hover:border-primary/40 hover:shadow-glow-primary/5 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <Lightbulb className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-heading">Find Your Perfect Match</h3>
              <p className="text-mutedtext text-base leading-relaxed">
                Filter and discover hackers and teams by custom tech stack, experience levels, and project interests.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center flex flex-col items-center hover:border-secondary/40 hover:shadow-glow-secondary/5 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-heading">Collaborate Seamlessly</h3>
              <p className="text-mutedtext text-base leading-relaxed">
                Stay aligned with custom team dashboards, instant Socket.IO chat rooms, and easy notification updates.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center flex flex-col items-center hover:border-accent/40 hover:shadow-[0_0_20px_rgba(244,63,94,0.05)] transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-heading">Level Up Your Hacking</h3>
              <p className="text-mutedtext text-base leading-relaxed">
                Build high-caliber portfolios, coordinate reviews to establish credibility, and expand your network.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 px-4 bg-[#04060a] border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-indigo-950/50 via-slate-950/70 to-cyan-950/50 border border-white/10 p-12 rounded-3xl text-center overflow-hidden shadow-2xl"
          >
            {/* Inner background glow rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/10 rounded-full filter blur-[80px] pointer-events-none"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-4 font-heading tracking-tight">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-mutedtext text-lg mb-10 max-w-xl mx-auto">
                Join HackSquad today and discover the perfect collaborators for your next big hackathon project.
              </p>
              <div className="flex justify-center">
                <Link to="/register" className="inline-block">
                  <Button className="px-10 py-4 text-base font-bold bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary">
                    Create Your Account
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-slate-500 bg-[#04060a] border-t border-white/5">
        <p className="text-sm font-medium">&copy; {new Date().getFullYear()} HackSquad. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;