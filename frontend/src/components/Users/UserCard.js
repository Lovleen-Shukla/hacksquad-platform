// src/components/Users/UserCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User as UserIcon, MapPin, University, Linkedin, Github, Star, BadgeCheck } from 'lucide-react';
import { resolveAssetUrl } from '../../services/api';

const ensureExternalUrl = (url) => {
  if (!url) return '#';
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
};

const UserCard = ({ user }) => {
  const fullName = [user.profile?.firstName, user.profile?.lastName].filter(Boolean).join(' ');
  const displayName = fullName || user.username;
  const displayLocation = user.profile?.location;
  const displayUniversity = user.profile?.university;
  const skills = user.profile?.skills || [];
  const avatarSrc = resolveAssetUrl(user.profile?.avatar);
  const expLevel = user.preferences?.experienceLevel;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5
                 hover:shadow-glow-secondary/5 hover:border-secondary/40 transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full group"
    >
      <Link to={`/profile/${user._id}`} className="flex items-center gap-4 mb-4">
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={displayName}
            className="w-14 h-14 rounded-full object-cover border-2 border-secondary/50 group-hover:border-secondary transition-colors duration-200 flex-shrink-0 bg-slate-800"
          />
        ) : (
          <div className="w-14 h-14 bg-slate-950/40 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-secondary transition-colors duration-200">
            <UserIcon className="h-6 w-6 text-slate-500" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="text-xl font-bold text-white font-heading leading-tight truncate group-hover:text-secondary transition-colors duration-200">
              {displayName}
            </h3>
            {user.isVerified && (
              <BadgeCheck className="h-4 w-4 text-secondary flex-shrink-0" title="Verified Hacker" />
            )}
          </div>
          {user.profile?.major && (
            <p className="text-mutedtext text-xs mt-0.5 truncate">{user.profile.major}</p>
          )}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {user.rating?.count > 0 && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                <Star className="h-3 w-3 fill-current" /> {user.rating.average} ({user.rating.count})
              </span>
            )}
            {expLevel && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                {expLevel}
              </span>
            )}
          </div>
        </div>
      </Link>

      {user.profile?.bio && (
        <p className="text-mutedtext text-sm mb-5 leading-relaxed line-clamp-3">
          {user.profile.bio}
        </p>
      )}

      <div className="space-y-2 text-xs text-slate-400 mb-5 border-t border-white/5 pt-4 flex-grow">
        {displayLocation && (
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent flex-shrink-0" />
            <span className="text-slate-200 font-medium truncate">{displayLocation}</span>
          </p>
        )}
        {displayUniversity && (
          <p className="flex items-center gap-2">
            <University className="h-4 w-4 text-accent flex-shrink-0" />
            <span className="text-slate-200 font-medium truncate">{displayUniversity}</span>
          </p>
        )}
        {(user.profile?.github || user.profile?.linkedin) && (
          <div className="flex items-center gap-3 pt-1">
            {user.profile?.github && (
              <a
                href={ensureExternalUrl(user.profile.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-secondary transition-colors font-medium"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            )}
            {user.profile?.linkedin && (
              <a
                href={ensureExternalUrl(user.profile.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-secondary transition-colors font-medium"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            )}
          </div>
        )}
      </div>

      {skills.length > 0 && (
        <div className="mt-auto pt-4 border-t border-white/5">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2.5">Skills</p>
          <div className="flex flex-wrap gap-1.5">
            {skills.slice(0, 4).map((skill, index) => (
              <span
                key={index}
                className="bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider"
              >
                {skill}
              </span>
            ))}
            {skills.length > 4 && (
              <span className="bg-slate-800/40 border border-white/5 text-mutedtext text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider">
                +{skills.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      <Link
        to={`/profile/${user._id}`}
        className="mt-4 pt-3 border-t border-white/5 text-center text-xs font-semibold text-secondary hover:text-cyan-300 transition-colors"
      >
        View Full Profile →
      </Link>
    </motion.div>
  );
};

export default UserCard;
