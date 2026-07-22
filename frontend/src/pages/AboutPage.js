import React from 'react';
import { Target, Users, Zap, Rocket, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#080b11] text-white selection:bg-primary/30 relative overflow-hidden">
      {/* Ambient Atmospheric Glows */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Content Container - pt-32 ensures no overlap with Navbar */}
      <div className="relative z-10 max-w-6xl mx-auto pt-32 pb-20 px-6">
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent font-heading tracking-tight"
          >
            About HackSquad
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg text-slate-405 max-w-3xl mx-auto leading-relaxed"
          >
            HackSquad is a premier platform designed to bridge the gap between talented developers and successful 
            hackathon projects. We believe that the best innovation happens when the right people find each other.
          </motion.p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
              <Target size={24} />
            </div>
            <h2 className="text-2xl font-bold mb-4 font-heading text-white">Our Mission</h2>
            <p className="text-mutedtext leading-relaxed text-sm">
              To streamline the hackathon experience by providing tools for team formation, 
              real-time communication, and peer-to-peer accountability. We empower developers 
              to turn ideas into reality.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-secondary/40 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-secondary/10 border border-secondary/20 rounded-xl flex items-center justify-center mb-6 text-secondary">
              <Eye size={24} />
            </div>
            <h2 className="text-2xl font-bold mb-4 font-heading text-white">Our Vision</h2>
            <p className="text-mutedtext leading-relaxed text-sm">
              To become the global standard for collaborative innovation, making it effortless 
              for every creator to find their perfect team and build productive, diverse, 
              and meaningful projects.
            </p>
          </motion.div>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Users />, title: "Connect", desc: "Find teammates with specific skills like React or AI.", color: "text-primary" },
            { icon: <Zap />, title: "Collaborate", desc: "Real-time chat and streamlined project tools.", color: "text-accent-amber" },
            { icon: <Rocket />, title: "Innovate", desc: "Build amazing things together without barriers.", color: "text-accent-rose" },
            { icon: <Rocket />, title: "Launch", desc: "Go from idea to production with the right crew.", color: "text-secondary" }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
              className="bg-slate-950/40 p-6 rounded-xl border border-white/5 hover:bg-slate-950/70 hover:border-primary/20 transition-all duration-300 text-center group"
            >
              <div className={`${item.color} mb-4 flex justify-center group-hover:scale-110 transition-transform`}>
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <h3 className="text-base font-bold mb-2 text-white font-heading">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;