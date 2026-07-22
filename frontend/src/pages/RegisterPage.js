// src/pages/RegisterPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Eye, EyeOff, Github, Linkedin } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../components/Common/Input';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalLoading(true);
    
    // Basic client-side validation (can be enhanced with react-hook-form later)
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      setLocalLoading(false);
      return;
    }

    const result = await register(formData);
    
    if (result.success) {
      toast.success('Account created successfully! Welcome to HackTeam 🎉');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Registration failed. Please try again.');
    }
    
    setLocalLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#04060a] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-secondary/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-accent/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md
                   border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] overflow-hidden relative"
      >
        <div className="text-center mb-8 relative z-10">
          <motion.h1
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-4xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-2 font-heading tracking-tight"
          >
            Join HackSquad
          </motion.h1>
          <p className="text-mutedtext text-sm font-medium">Create your account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <Input
            label="Username"
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Choose a username"
            icon={User}
            required
          />

          <Input
            label="Email"
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            icon={Mail}
            required
          />

          <div>
            <label htmlFor="password" className="block text-lighttext text-sm font-medium mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/10 rounded-lg text-lighttext placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                placeholder="Must be at least 6 characters"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-lighttext transition-colors duration-200"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={localLoading}
            className="w-full h-12 text-base font-bold bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary mt-2"
          >
            {localLoading ? <Loader size={20} color="text-white" /> : 'Register'}
          </Button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <p className="text-mutedtext text-sm font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-secondary hover:underline font-semibold transition-colors duration-200">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;