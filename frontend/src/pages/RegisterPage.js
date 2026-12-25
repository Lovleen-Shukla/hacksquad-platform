// src/pages/RegisterPage.js
import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../components/Common/Input';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';
import GoogleSignInButton from '../components/Auth/GoogleSignInButton';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);

  const { register, googleLogin } = useAuth();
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

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      setLocalLoading(false);
      return;
    }

    const result = await register(formData);

    if (result.success) {
      toast.success('Account created successfully! Welcome to HackSquad 🎉');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Registration failed. Please try again.');
    }

    setLocalLoading(false);
  };

  const handleGoogleCredential = useCallback(async (credential) => {
    const result = await googleLogin(credential);
    if (result.success) {
      toast.success('Account ready! Welcome to HackSquad 🎉');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Google sign-up failed.');
    }
  }, [googleLogin, navigate]);

  return (
    <div className="min-h-screen bg-[#04060a] flex items-center justify-center p-4 pt-24 pb-12 relative overflow-hidden">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-secondary/10 rounded-full filter blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[380px] h-[380px] bg-accent/5 rounded-full filter blur-[110px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md
                   border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] overflow-hidden relative z-10"
      >
        <div className="text-center mb-7">
          <motion.h1
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-4xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-2 font-heading tracking-tight"
          >
            Join HackSquad
          </motion.h1>
          <p className="text-mutedtext text-sm font-medium">Create your account to build with your dream crew</p>
        </div>

        {/* Google Sign-Up */}
        <GoogleSignInButton
          onCredential={handleGoogleCredential}
          text="signup_with"
          label="Sign up with Google"
        />

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="px-3 text-xs uppercase tracking-widest text-slate-500 font-semibold">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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
                aria-label={showPassword ? 'Hide password' : 'Show password'}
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
            {localLoading ? <Loader size={20} color="text-white" /> : 'Create Account'}
          </Button>
        </form>

        <div className="mt-7 text-center">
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
