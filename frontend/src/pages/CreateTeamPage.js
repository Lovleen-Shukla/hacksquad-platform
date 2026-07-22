// src/pages/CreateTeamPage.js (UPDATED AND CORRECTED FOR ICONS)
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, useFieldArray } from 'react-hook-form';
import { useNavigate } from 'react-router-dom'; // Added useNavigate
import {
  PlusCircle, Info, Hash, // Keep Hash for tags
  Calendar, // Keep Calendar for hackathon date
  Layers, Users, Star, MessageSquare, // Keep these for various sections
  Lightbulb // <--- ADDED: This was missing!
  // Removed unused icons: BookOpen, MapPin, Award
} from 'lucide-react'; // Icons for form fields
import Input from '../components/Common/Input';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';
import { teamsAPI } from '../services/api';
import toast from 'react-hot-toast';

const CreateTeamPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    reset
  } = useForm({
    defaultValues: {
      name: '',
      description: '',
      hackathon: {
        name: '',
        date: '',
        location: '', // Still using in hackathon section
        website: '',
        prize: ''
      },
      skillsNeeded: [{ skill: '' }],
      rolesNeeded: [{ role: '' }],
      maxMembers: 4,
      experienceLevel: 'mixed',
      projectIdea: {
        title: '',
        description: '',
        techStack: [{ tech: '' }],
        features: [{ feature: '' }]
      },
      requirements: {
        commitment: '',
        timezone: '',
        communication: '',
        meetingFrequency: ''
      },
      tags: [{ tag: '' }],
      isPublic: true
    }
  });

  const { fields: skillsFields, append: appendSkill, remove: removeSkill } = useFieldArray({
    control,
    name: "skillsNeeded"
  });
  const { fields: rolesFields, append: appendRole, remove: removeRole } = useFieldArray({
    control,
    name: "rolesNeeded"
  });
  const { fields: techStackFields, append: appendTechStack, remove: removeTechStack } = useFieldArray({
    control,
    name: "projectIdea.techStack"
  });
  const { fields: featuresFields, append: appendFeature, remove: removeFeature } = useFieldArray({
    control,
    name: "projectIdea.features"
  });
  const { fields: tagsFields, append: appendTag, remove: removeTag } = useFieldArray({
    control,
    name: "tags"
  });

  const projectIdeaTitle = watch('projectIdea.title');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formattedData = {
        ...data,
        skillsNeeded: data.skillsNeeded.map(s => s.skill).filter(Boolean),
        rolesNeeded: data.rolesNeeded.map(r => r.role).filter(Boolean),
        tags: data.tags.map(t => t.tag).filter(Boolean),
        projectIdea: {
          ...data.projectIdea,
          techStack: data.projectIdea.techStack.map(t => t.tech).filter(Boolean),
          features: data.projectIdea.features.map(f => f.feature).filter(Boolean),
        }
      };

      if (!formattedData.projectIdea.title) {
        delete formattedData.projectIdea;
      }
      if (!formattedData.hackathon.name) {
        delete formattedData.hackathon;
      }
      if (!Object.values(formattedData.requirements).some(Boolean)) {
        delete formattedData.requirements;
      }

      const response = await teamsAPI.createTeam(formattedData);
      toast.success('Team created successfully! 🎉');
      navigate(`/teams/${response.data.team._id}`);
      reset();

    } catch (err) {
      console.error('Failed to create team:', err);
      toast.error(err.response?.data?.error || 'Failed to create team. Please try again.');
    } finally {
      setLoading(false);
    }
  };  return (
    <div className="min-h-screen bg-[#080b11] pt-28 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration blobs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-10 font-heading text-center tracking-tight flex items-center justify-center gap-3"
        >
          <PlusCircle className="h-9 w-9 text-primary filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
          Create New Team
        </motion.h1>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/5 space-y-8"
        >
          {/* Basic Team Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Info className="h-6 w-6 text-secondary" /> Team Details
            </h2>
            <Input
              label="Team Name"
              id="name"
              placeholder="e.g., Code Crusaders"
              {...register('name', { required: 'Team name is required' })}
              error={errors.name?.message}
            />
            <div className="space-y-2">
              <label htmlFor="description" className="block text-lighttext text-sm font-medium mb-2">
                Team Description
              </label>
              <textarea
                id="description"
                placeholder="A brief description of your team's goals and vibe..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 p-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-y"
                {...register('description', { required: 'Description is required' })}
              ></textarea>
              {errors.description && <p className="text-red-500/50 text-sm mt-1">{errors.description.message}</p>}
            </div>
          </div>

          {/* Hackathon Details (Optional) */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Calendar className="h-6 w-6 text-accent" /> Hackathon Details (Optional)
            </h2>
            <Input
              label="Hackathon Name"
              id="hackathonName"
              placeholder="e.g., HackUCI 2024"
              {...register('hackathon.name')}
            />
            <Input
              label="Hackathon Date"
              id="hackathonDate"
              type="date"
              {...register('hackathon.date')}
            />
            <Input
              label="Hackathon Location"
              id="hackathonLocation"
              placeholder="e.g., Irvine, CA or Online"
              {...register('hackathon.location')}
            />
            <Input
              label="Hackathon Website"
              id="hackathonWebsite"
              type="url"
              placeholder="https://hackathon.com"
              {...register('hackathon.website')}
            />
            <Input
              label="Potential Prize (Optional)"
              id="hackathonPrize"
              placeholder="e.g., Best Blockchain Hack"
              {...register('hackathon.prize')}
            />
          </div>

          {/* Skills Needed */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Layers className="h-6 w-6 text-primary" /> Skills Needed
            </h2>
            <div className="space-y-4">
              {skillsFields.map((field, index) => (
                <div key={field.id} className="flex items-end gap-3">
                  <Input
                    label={index === 0 ? "Skill" : null}
                    id={`skill-${index}`}
                    placeholder="e.g., React, Python, ML"
                    className="flex-grow"
                    {...register(`skillsNeeded.${index}.skill`)}
                  />
                  {skillsFields.length > 1 && (
                    <Button type="button" variant="secondary" onClick={() => removeSkill(index)} className="px-4 py-3 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400">
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <Button type="button" variant="outline" onClick={() => appendSkill({ skill: '' })} className="mt-2 text-sm border-white/10">
              Add Another Skill
            </Button>
          </div>

          {/* Roles Needed */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Users className="h-6 w-6 text-secondary" /> Roles Needed
            </h2>
            <div className="space-y-4">
              {rolesFields.map((field, index) => (
                <div key={field.id} className="flex items-end gap-3">
                  <Input
                    label={index === 0 ? "Role" : null}
                    id={`role-${index}`}
                    placeholder="e.g., Frontend Dev, Designer"
                    className="flex-grow"
                    {...register(`rolesNeeded.${index}.role`)}
                  />
                  {rolesFields.length > 1 && (
                    <Button type="button" variant="secondary" onClick={() => removeRole(index)} className="px-4 py-3 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400">
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <Button type="button" variant="outline" onClick={() => appendRole({ role: '' })} className="mt-2 text-sm border-white/10">
              Add Another Role
            </Button>
          </div>

          {/* Team Settings */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Star className="h-6 w-6 text-accent" /> Team Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="maxMembers" className="block text-lighttext text-sm font-medium mb-2">
                  Max Members
                </label>
                <select
                  id="maxMembers"
                  className="w-full bg-white/5 border border-white/10 rounded-lg text-lighttext p-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                  {...register('maxMembers', { valueAsNumber: true })}
                >
                  {[2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num} className="bg-[#0b0f19]">{num}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="experienceLevel" className="block text-lighttext text-sm font-medium mb-2">
                  Experience Level
                </label>
                <select
                  id="experienceLevel"
                  className="w-full bg-white/5 border border-white/10 rounded-lg text-lighttext p-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                  {...register('experienceLevel')}
                >
                  <option value="beginner" className="bg-[#0b0f19]">Beginner</option>
                  <option value="intermediate" className="bg-[#0b0f19]">Intermediate</option>
                  <option value="advanced" className="bg-[#0b0f19]">Advanced</option>
                  <option value="mixed" className="bg-[#0b0f19]">Mixed</option>
                </select>
              </div>
            </div>
            <div className="flex items-center mt-4">
              <input
                type="checkbox"
                id="isPublic"
                className="form-checkbox h-5 w-5 text-primary rounded border-white/10 focus:ring-primary/35 bg-white/5"
                {...register('isPublic')}
              />
              <label htmlFor="isPublic" className="ml-2.5 text-lighttext text-sm font-medium">
                Make team public (visible to others)
              </label>
            </div>
          </div>

          {/* Project Idea (Conditional) */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Lightbulb className="h-6 w-6 text-primary" /> Project Idea (Optional)
            </h2>
            <Input
              label="Project Title"
              id="projectTitle"
              placeholder="e.g., AI-Powered Study Buddy"
              {...register('projectIdea.title')}
            />
            {projectIdeaTitle && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden space-y-5"
              >
                <div className="space-y-2">
                  <label htmlFor="projectDescription" className="block text-lighttext text-sm font-medium mb-2">
                    Project Description
                  </label>
                  <textarea
                    id="projectDescription"
                    placeholder="Describe your project idea in detail..."
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 p-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-y"
                    {...register('projectIdea.description')}
                  ></textarea>
                </div>

                {/* Project Tech Stack */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-lg font-bold text-white font-heading">Tech Stack</h3>
                  {techStackFields.map((field, index) => (
                    <div key={field.id} className="flex items-end gap-3">
                      <Input
                        label={index === 0 ? "Technology" : null}
                        id={`tech-${index}`}
                        placeholder="e.g., Node.js, React, MongoDB"
                        className="flex-grow"
                        {...register(`projectIdea.techStack.${index}.tech`)}
                      />
                      {techStackFields.length > 1 && (
                        <Button type="button" variant="secondary" onClick={() => removeTechStack(index)} className="px-4 py-3 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400">
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={() => appendTechStack({ tech: '' })} className="mt-2 text-sm border-white/10">
                    Add Another Technology
                  </Button>
                </div>

                {/* Project Features */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-lg font-bold text-white font-heading">Key Features</h3>
                  {featuresFields.map((field, index) => (
                    <div key={field.id} className="flex items-end gap-3">
                      <Input
                        label={index === 0 ? "Feature" : null}
                        id={`feature-${index}`}
                        placeholder="e.g., Real-time collaboration, User authentication"
                        className="flex-grow"
                        {...register(`projectIdea.features.${index}.feature`)}
                      />
                      {featuresFields.length > 1 && (
                        <Button type="button" variant="secondary" onClick={() => removeFeature(index)} className="px-4 py-3 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400">
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={() => appendFeature({ feature: '' })} className="mt-2 text-sm border-white/10">
                    Add Another Feature
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Team Requirements (Optional) */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <MessageSquare className="h-6 w-6 text-primary" /> Team Requirements (Optional)
            </h2>
            <Input
              label="Commitment Level"
              id="commitment"
              placeholder="e.g., Full-time during hackathon, part-time leading up to it"
              {...register('requirements.commitment')}
            />
            <Input
              label="Preferred Timezone"
              id="timezone"
              placeholder="e.g., PST, EST, UTC+5:30"
              {...register('requirements.timezone')}
            />
            <Input
              label="Communication Style"
              id="communication"
              placeholder="e.g., Daily stand-ups, asynchronous"
              {...register('requirements.communication')}
            />
            <Input
              label="Meeting Frequency"
              id="meetingFrequency"
              placeholder="e.g., Twice a day, once a week"
              {...register('requirements.meetingFrequency')}
            />
          </div>

          {/* Tags (Optional) */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-heading">
              <Hash className="h-6 w-6 text-accent" /> Tags (Optional)
            </h2>
            {tagsFields.map((field, index) => (
              <div key={field.id} className="flex items-end gap-3">
                <Input
                  label={index === 0 ? "Tag" : null}
                  id={`tag-${index}`}
                  placeholder="e.g., beginner-friendly, hardware, social-impact"
                  className="flex-grow"
                  {...register(`tags.${index}.tag`)}
                />
                {tagsFields.length > 1 && (
                  <Button type="button" variant="secondary" onClick={() => removeTag(index)} className="px-4 py-3 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400">
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={() => appendTag({ tag: '' })} className="mt-2 text-sm border-white/10">
              Add Another Tag
            </Button>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full text-base font-bold h-12 bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary mt-8" disabled={loading}>
            {loading ? <Loader size={20} color="text-white" /> : 'Create Team'}
          </Button>
        </motion.form>
      </div>
    </div>
  );
};

export default CreateTeamPage;