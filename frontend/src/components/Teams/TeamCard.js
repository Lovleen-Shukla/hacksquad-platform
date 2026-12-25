// src/components/Teams/TeamCard.js (UPDATED AND CORRECTED)
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
// Corrected imports: Added Lightbulb, removed Code (as it's not used here)
import { Users, Calendar, MapPin, Award, UserCheck, Lightbulb } from 'lucide-react';

const TeamCard = ({ team }) => {
  const leaderName = team.leader?.profile?.firstName || team.leader?.username || 'Unknown';
  const memberCount = team.members ? team.members.length : 0;
  const skillsNeededCount = team.skillsNeeded ? team.skillsNeeded.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5
                 hover:shadow-glow-primary/5 hover:border-primary/40 transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full group"
    >
      <Link to={`/teams/${team._id}`} className="block h-full flex flex-col">
        <div className="flex justify-between items-start mb-4 gap-2">
          <h3 className="text-2xl font-bold text-white font-heading leading-tight group-hover:text-primary transition-colors duration-200">
            {team.name}
          </h3>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5 flex-shrink-0
            ${team.status === 'recruiting' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
              team.status === 'full' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
              'bg-slate-500/10 text-slate-400 border border-slate-500/20'
            }`}
          >
            <span className={`h-1 w-1 rounded-full ${
              team.status === 'recruiting' ? 'bg-emerald-400 animate-pulse' :
              team.status === 'full' ? 'bg-sky-400' :
              'bg-slate-400'
            }`}></span>
            {team.status.charAt(0).toUpperCase() + team.status.slice(1)}
          </span>
        </div>

        <p className="text-mutedtext text-sm mb-5 leading-relaxed line-clamp-3 flex-grow">
          {team.description}
        </p>

        {team.projectIdea?.title && (
          <div className="mb-5 bg-slate-950/20 border border-white/5 rounded-xl p-3.5">
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 mb-1">
              <Lightbulb className="h-3.5 w-3.5 text-accent-amber" /> Project Idea
            </p>
            <p className="text-slate-200 text-sm font-semibold leading-snug">{team.projectIdea.title}</p>
          </div>
        )}

        <div className="space-y-2.5 text-xs text-slate-400 mb-6 border-t border-white/5 pt-4">
          {team.experienceLevel && (
            <p className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                {team.experienceLevel} level
              </span>
            </p>
          )}
          <p className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-secondary" />
            Leader: <span className="text-slate-200 font-medium">{leaderName}</span>
          </p>
          <p className="flex items-center gap-2">
            <Users className="h-4 w-4 text-secondary" />
            Members: <span className="text-slate-200 font-medium">{memberCount} / {team.maxMembers}</span>
          </p>
          {team.hackathon?.name && (
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-secondary" />
              Hackathon: <span className="text-slate-200 font-medium">{team.hackathon.name}</span>
            </p>
          )}
          {team.hackathon?.location && (
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-secondary" />
              Location: <span className="text-slate-200 font-medium">{team.hackathon.location}</span>
            </p>
          )}
          {team.hackathon?.prize && (
            <p className="flex items-center gap-2">
              <Award className="h-4 w-4 text-secondary" />
              Prize: <span className="text-slate-200 font-medium">{team.hackathon.prize}</span>
            </p>
          )}
        </div>

        {skillsNeededCount > 0 && (
          <div className="mt-auto pt-4 border-t border-white/5">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2.5">Skills Needed</p>
            <div className="flex flex-wrap gap-1.5">
              {team.skillsNeeded.slice(0, 4).map((skill, index) => ( // Show first 4 skills
                <span key={index} className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                  {skill}
                </span>
              ))}
              {skillsNeededCount > 4 && (
                <span className="bg-slate-800/40 border border-white/5 text-mutedtext text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider">
                  +{skillsNeededCount - 4} more
                </span>
              )}
            </div>
          </div>
        )}
      </Link>
    </motion.div>
  );
};

export default TeamCard;