// src/pages/TeamDetailPage.js (UPDATED AND CORRECTED - FINAL FIX FOR SYNTAX)
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { teamsAPI, resolveAssetUrl } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Common/Loader';
import Button from '../components/Common/Button';
import {
  Users, Code, Lightbulb, Calendar, MapPin, Award,
  User, LogOut,
  MessageSquare, ClipboardCheck, Edit, Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

import ChatBox from '../components/Chat/ChatBox';

const TeamDetailPage = () => {
  const { id } = useParams();
  const { user: currentUser, loading: authLoading } = useAuth();
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [isMember, setIsMember] = useState(false);
  const [isLeader, setIsLeader] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const fetchTeamDetails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await teamsAPI.getTeam(id);
      const fetchedTeam = response.data;
      setTeam(fetchedTeam);

      if (currentUser) {
        const uid = currentUser.id || currentUser._id;
        setIsMember(fetchedTeam.members.some((m) => m.user._id === uid));
        setIsLeader(fetchedTeam.leader._id === uid);
        setHasApplied(fetchedTeam.applications.some((app) => app.user._id === uid && app.status === 'pending'));
      } else {
        setIsMember(false);
        setIsLeader(false);
        setHasApplied(false);
      }

    } catch (err) {
      console.error('Failed to fetch team details:', err);
      setError('Failed to load team details. Please try again.');
      toast.error('Failed to load team details.');
    } finally {
      setLoading(false);
    }
  }, [id, currentUser]); // Depend on id and currentUser

  useEffect(() => {
    if (!authLoading) {
      fetchTeamDetails();
    }
  }, [fetchTeamDetails, authLoading]);

  const handleApply = async () => {
    setIsApplying(true);
    try {
      await teamsAPI.applyToTeam(id, applicationMessage);
      toast.success('Application sent successfully! The team leader will review it.');
      setShowApplyModal(false);
      setHasApplied(true);
      fetchTeamDetails();
    } catch (err) {
      console.error('Failed to send application:', err);
      toast.error(err.response?.data?.error || 'Failed to send application.');
    } finally {
      setIsApplying(false);
    }
  };

  const handleApplicationResponse = async (appId, status) => {
    if (!window.confirm(`Are you sure you want to ${status} this application?`)) {
      return;
    }
    try {
      await teamsAPI.handleApplication(id, appId, status);
      toast.success(`Application ${status} successfully!`);
      fetchTeamDetails();
    } catch (err) {
      console.error('Failed to handle application:', err);
      toast.error(err.response?.data?.error || 'Failed to handle application.');
    }
  };

  const handleRemoveMember = async (memberUserId) => {
    if (!window.confirm('Are you sure you want to remove this member from the team?')) {
      return;
    }
    try {
      const response = await teamsAPI.removeMember(id, memberUserId);
      toast.success(response.data.message);
      fetchTeamDetails();
    } catch (err) {
      console.error('Failed to remove member:', err);
      toast.error(err.response?.data?.error || 'Failed to remove member.');
    }
  };

  const handleLeaveTeam = async () => {
    if (!window.confirm(`Are you sure you want to leave "${team.name}"?`)) {
      return;
    }
    try {
      const res = await teamsAPI.leaveTeam(id);
      toast.success(res.data.message || 'You left the team.');
      fetchTeamDetails();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to leave team.');
    }
  };

  const handleDeleteTeam = async () => {
    if (!window.confirm(`Permanently delete team "${team.name}"? This cannot be undone.`)) {
      return;
    }
    try {
      await teamsAPI.deleteTeam(id);
      toast.success('Team deleted.');
      window.location.href = '/dashboard';
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete team.');
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darkbg">
        <Loader size={64} color="text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center bg-darkbg text-red-400">
        <h2 className="text-3xl font-bold mb-4">Error Loading Team</h2>
        <p>{error}</p>
        <Button onClick={fetchTeamDetails} className="mt-6">Retry</Button>
      </div>
    );
  }

  if (!team) {
    return <div className="min-h-screen pt-20 flex items-center justify-center text-lighttext text-xl">Team not found.</div>;
  }

  const TeamInfoCard = ({ icon: Icon, title, content, link, linkText }) => (
    <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all duration-300">
      {Icon && <Icon className="h-6 w-6 text-primary flex-shrink-0" />}
      <div>
        <h4 className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">{title}</h4>
        {link ? (
          <Link to={link} className="text-white hover:text-primary transition-colors font-semibold text-base">
            {linkText || content}
          </Link>
        ) : (
          <p className="text-slate-200 text-base font-semibold">{content}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080b11] pt-28 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration blobs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/5"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent font-heading tracking-tight">
              {team.name}
            </h1>
            <div className="flex items-center space-x-3 flex-shrink-0">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5
                ${team.status === 'recruiting' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  team.status === 'full' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                  'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${
                  team.status === 'recruiting' ? 'bg-emerald-400 animate-pulse' :
                  team.status === 'full' ? 'bg-sky-400' :
                  'bg-slate-400'
                }`}></span>
                {team.status.charAt(0).toUpperCase() + team.status.slice(1)}
              </span>
              {!currentUser && team.status === 'recruiting' && (
                <Link to="/login">
                  <Button icon={ClipboardCheck} className="px-4 py-2 text-sm bg-gradient-to-r from-primary to-secondary border-none">
                    Sign in to Apply
                  </Button>
                </Link>
              )}
              {currentUser && !isMember && !hasApplied && team.status === 'recruiting' && (
                <Button onClick={() => setShowApplyModal(true)} icon={ClipboardCheck} className="px-4 py-2 text-sm bg-gradient-to-r from-primary to-secondary border-none">
                  Apply to Join
                </Button>
              )}
              {currentUser && hasApplied && !isMember && (
                <span className="text-xs font-bold bg-accent-amber/10 border border-accent-amber/20 text-accent-amber px-3 py-1 rounded-full flex items-center gap-1.5">
                  <ClipboardCheck className="h-4 w-4" /> Application Pending
                </span>
              )}
              {currentUser && isMember && !isLeader && (
                <Button variant="secondary" icon={LogOut} onClick={handleLeaveTeam} className="px-3.5 py-2 text-sm text-red-300 hover:bg-red-500/10 hover:border-red-500/30">
                  Leave Team
                </Button>
              )}
              {isLeader && (
                <>
                  <Link to={`/teams/${team._id}/edit`}>
                    <Button variant="outline" icon={Edit} className="px-4 py-2 text-sm border-white/10 hover:bg-white/5">
                      Edit Team
                    </Button>
                  </Link>
                  <Button variant="secondary" icon={Trash2} onClick={handleDeleteTeam} className="px-3.5 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:border-red-500/30">
                    Delete
                  </Button>
                </>
              )}
            </div>
          </div>

          <p className="text-lighttext text-lg mb-8 leading-relaxed font-medium">{team.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <TeamInfoCard
              icon={User}
              title="Leader"
              content={team.leader?.profile?.firstName || team.leader?.username || 'N/A'}
              link={`/profile/${team.leader._id}`}
              linkText={team.leader?.profile?.firstName || team.leader?.username || 'View Profile'}
            />
            <TeamInfoCard
              icon={Users}
              title="Members"
              content={`${team.members.length} / ${team.maxMembers}`}
            />
            {team.hackathon?.name && (
              <TeamInfoCard
                icon={Calendar}
                title="Hackathon"
                content={team.hackathon.name}
                link={team.hackathon.website}
                linkText="Visit Hackathon"
              />
            )}
            {team.hackathon?.location && (
              <TeamInfoCard
                icon={MapPin}
                title="Location"
                content={team.hackathon.location}
              />
            )}
            {team.hackathon?.prize && (
              <TeamInfoCard
                icon={Award}
                title="Potential Prize"
                content={team.hackathon.prize}
              />
            )}
             {team.projectIdea?.techStack && team.projectIdea.techStack.length > 0 && (
              <TeamInfoCard
                icon={Code}
                title="Project Tech Stack"
                content={team.projectIdea.techStack.join(', ')}
              />
            )}
          </div>

          {team.projectIdea?.title && (
            <div className="mb-8 p-6 bg-slate-950/20 border border-white/5 rounded-2xl">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-4 font-heading">
                <Lightbulb className="h-6 w-6 text-accent-amber" /> Project Idea: {team.projectIdea.title}
              </h2>
              <p className="text-mutedtext text-base mb-5 leading-relaxed">{team.projectIdea.description}</p>
              {team.projectIdea.features && team.projectIdea.features.length > 0 && (
                <div className="border-t border-white/5 pt-4">
                  <h4 className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-3">Key Features</h4>
                  <ul className="list-disc list-inside text-slate-300 text-sm ml-2 space-y-1.5">
                    {team.projectIdea.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Members List */}
          <div className="mb-8 p-6 bg-slate-950/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
              <Users className="h-6 w-6 text-secondary" /> Team Members
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {team.members.map(member => (
                <div key={member.user._id} className="relative bg-slate-950/40 border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-primary/40 hover:bg-slate-950/70 transition-all duration-350 group/member">
                  <Link to={`/profile/${member.user._id}`} className="flex items-center gap-4 flex-grow">
                    {member.user.profile?.avatar ? (
                      <img src={resolveAssetUrl(member.user.profile.avatar)} alt="Avatar" className="w-11 h-11 rounded-full object-cover border border-primary/50 group-hover/member:border-primary transition-colors bg-slate-800" />
                    ) : (
                      <div className="w-11 h-11 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover/member:border-primary transition-colors">
                        <User className="h-5 w-5 text-slate-500" />
                      </div>
                    )}
                    <div>
                      <p className="text-white font-bold text-sm leading-snug group-hover/member:text-primary transition-colors">{member.user.profile?.firstName || member.user.username} {member.user.profile?.lastName || ''}</p>
                      <p className="text-mutedtext text-[10px] font-semibold mt-1">{member.role} • Joined {format(new Date(member.joinedAt), 'MMM d')}</p>
                    </div>
                  </Link>
                  {/* Remove Member Button (only for leader, not for self) */}
                  {isLeader && currentUser && member.user._id !== (currentUser.id || currentUser._id) && (
                    <Button
                      variant="secondary"
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border-none"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        handleRemoveMember(member.user._id);
                      }}
                      title="Remove Member"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skills and Roles Needed */}
          {(team.skillsNeeded?.length > 0 || team.rolesNeeded?.length > 0) && (
            <div className="mb-8 p-6 bg-slate-950/20 rounded-2xl border border-white/5">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
                <Code className="h-6 w-6 text-primary" /> Looking For
              </h2>
              {team.skillsNeeded?.length > 0 && (
                <div className="mb-5">
                  <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2.5">Skills Needed</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {team.skillsNeeded.map((skill, index) => (
                      <span key={index} className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {team.rolesNeeded?.length > 0 && (
                <div>
                  <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2.5">Roles Needed</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {team.rolesNeeded.map((role, index) => (
                      <span key={index} className="bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Team Leader: Manage Applications Section */}
          {isLeader && team.applications.length > 0 && (
            <div className="mb-8 p-6 bg-purple-950/10 border border-purple-500/20 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
                <ClipboardCheck className="h-6 w-6 text-purple-400" /> Manage Applications
              </h2>
              <div className="space-y-4">
                {team.applications.map(app => (
                  <div key={app._id} className="bg-slate-950/40 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div className="flex-grow mb-3 sm:mb-0">
                      <Link to={`/profile/${app.user._id}`} className="text-white text-base font-bold hover:text-primary transition-colors">
                        {app.user.profile?.firstName || app.user.username}
                      </Link>
                      <p className="text-slate-500 text-xs mt-1">Applied: {format(new Date(app.appliedAt), 'MMM d, yyyy')}</p>
                      {app.message && (
                        <p className="text-slate-300 text-sm italic mt-2.5 bg-slate-950/30 p-3 rounded-lg border border-white/5">"{app.message}"</p>
                      )}
                    </div>
                    <div className="flex space-x-2 flex-shrink-0">
                      {app.status === 'pending' ? (
                        <>
                          <Button variant="primary" className="bg-green-500/20 hover:bg-green-600 text-green-400 border border-green-500/30 px-3.5 py-1.5 text-xs" onClick={() => handleApplicationResponse(app._id, 'accepted')}>
                            Accept
                          </Button>
                          <Button variant="secondary" className="bg-red-500/20 hover:bg-red-600 text-red-400 border border-red-500/30 px-3.5 py-1.5 text-xs" onClick={() => handleApplicationResponse(app._id, 'rejected')}>
                            Reject
                          </Button>
                        </>
                      ) : (
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          app.status === 'accepted' ? 'bg-green-600/20 text-green-400 border border-green-500/20' : 'bg-red-600/20 text-red-400 border border-red-500/20'
                        }`}>
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chat Section (Only for Members) */}
          {isMember && (
            <div className="mb-8 p-6 bg-slate-950/20 rounded-2xl border border-white/5">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 font-heading">
                <MessageSquare className="h-6 w-6 text-primary" /> Team Chat
              </h2>
              <ChatBox teamId={team._id} />
            </div>
          )}

        </motion.div>
      </div>

      {/* Apply to Team Modal */}
      {showApplyModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 30 }}
            className="bg-slate-900/90 backdrop-blur-xl rounded-2xl p-8 w-full max-w-md border border-white/10 shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-white mb-4 text-center font-heading">Apply to {team.name}</h2>
            <p className="text-mutedtext text-sm mb-5 text-center leading-relaxed">Let the team leader know why you want to join and what skills you bring to the table.</p>
            <textarea
              className="w-full h-32 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 p-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 mb-6 resize-none"
              placeholder="Tell the leader why you'd be a great fit for the team (optional)"
              value={applicationMessage}
              onChange={(e) => setApplicationMessage(e.target.value)}
            ></textarea>
            <div className="flex justify-end space-x-3">
              <Button variant="secondary" className="px-4 py-2 text-sm" onClick={() => setShowApplyModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleApply} disabled={isApplying} className="px-5 py-2 text-sm bg-gradient-to-r from-primary to-secondary border-none">
                {isApplying ? <Loader size={20} color="text-white" /> : 'Send Application'}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default TeamDetailPage;