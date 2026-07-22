// src/components/Users/UserCard.js (UPDATED AND CORRECTED)
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
// Removed 'Code' as it was defined but never used in this component
import { User as UserIcon, MapPin, University, Linkedin, Github } from 'lucide-react';

const UserCard = ({ user }) => {
  const displayName = user.profile?.firstName || user.username;
  const displayLocation = user.profile?.location;
  const displayUniversity = user.profile?.university;
  const skillsCount = user.profile?.skills ? user.profile.skills.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5
                 hover:shadow-glow-secondary/5 hover:border-secondary/40 transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full group"
    >
      <Link to={`/profile/${user._id}`} className="block h-full flex flex-col">
        <div className="flex items-center gap-4 mb-4">
          {user.profile?.avatar ? (
            <img src={user.profile.avatar} alt="Avatar" className="w-14 h-14 rounded-full object-cover border-2 border-secondary/50 group-hover:border-secondary transition-colors duration-200" />
          ) : (
            <div className="w-14 h-14 bg-slate-950/40 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-secondary transition-colors duration-200">
              <UserIcon className="h-6 w-6 text-slate-500" />
            </div>
          )}
          <div>
            <h3 className="text-xl font-bold text-white font-heading leading-tight group-hover:text-secondary transition-colors duration-200">
              {displayName}
            </h3>
            {user.profile?.major && (
              <p className="text-mutedtext text-xs mt-0.5">Major: {user.profile.major}</p>
            )}
          </div>
        </div>

        {user.profile?.bio && (
          <p className="text-mutedtext text-sm mb-5 leading-relaxed line-clamp-3">
            {user.profile.bio}
          </p>
        )}

        <div className="space-y-2.5 text-xs text-slate-400 mb-6 border-t border-white/5 pt-4 flex-grow">
          {displayLocation && (
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" />
              Location: <span className="text-slate-200 font-medium">{displayLocation}</span>
            </p>
          )}
          {displayUniversity && (
            <p className="flex items-center gap-2">
              <University className="h-4 w-4 text-accent" />
              University: <span className="text-slate-200 font-medium">{displayUniversity}</span>
            </p>
          )}
          {user.profile?.linkedin && (
            <a href={user.profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Linkedin className="h-4 w-4 text-accent" />
              <span className="text-slate-200 font-medium hover:underline">LinkedIn Profile</span>
            </a>
          )}
          {user.profile?.github && (
            <a href={user.profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Github className="h-4 w-4 text-accent" />
              <span className="text-slate-200 font-medium hover:underline">GitHub Profile</span>
            </a>
          )}
        </div>

        {skillsCount > 0 && (
          <div className="mt-auto pt-4 border-t border-white/5">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2.5">Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {user.profile.skills.slice(0, 4).map((skill, index) => ( // Show first 4 skills
                <span key={index} className="bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                  {skill}
                </span>
              ))}
              {skillsCount > 4 && (
                <span className="bg-slate-800/40 border border-white/5 text-mutedtext text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider">
                  +{skillsCount - 4} more
                </span>
              )}
            </div>
          </div>
        )}
      </Link>
    </motion.div>
  );
};

export default UserCard;