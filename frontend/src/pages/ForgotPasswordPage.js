// src/pages/ForgotPasswordPage.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle2, KeyRound, ExternalLink, Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';
import Input from '../components/Common/Input';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [devResetToken, setDevResetToken] = useState(null);
  const [devResetUrl, setDevResetUrl] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await authAPI.forgotPassword(email.trim());
      setResponseMessage(res.data.message);
      setDevResetToken(res.data.devResetToken || null);
      setDevResetUrl(res.data.devResetUrl || null);
      setSubmitted(true);
      toast.success('Reset request processed!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Could not process request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = async () => {
    if (!devResetUrl) return;
    try {
      await navigator.clipboard.writeText(devResetUrl);
      toast.success('Reset link copied!');
    } catch {
      toast.error('Could not copy link.');
    }
  };

  return (
    <div className="min-h-screen bg-[#04060a] flex items-center justify-center p-4 pt-24 relative overflow-hidden">
      {/* Ambient Background Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-primary/10 rounded-full filter blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[380px] h-[380px] bg-secondary/10 rounded-full filter blur-[110px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md
                   border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center">
            {submitted ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-400" />
            ) : (
              <KeyRound className="h-7 w-7 text-primary" />
            )}
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-2 font-heading tracking-tight">
            {submitted ? 'Check Your Reset Link' : 'Forgot Password?'}
          </h1>
          <p className="text-mutedtext text-sm font-medium leading-relaxed">
            {submitted
              ? responseMessage
              : "No worries! Enter your account email and we'll send you a secure link to reset your password."}
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Account Email"
              id="reset-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. demo@hacksquad.dev"
              icon={Mail}
              required
            />

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 text-base font-bold bg-gradient-to-r from-primary to-secondary border-none hover:shadow-glow-primary"
            >
              {loading ? <Loader size={20} color="text-white" /> : 'Send Reset Link'}
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            {devResetToken && (
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-400/25 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Local Dev Mode — Instant Link
                </p>
                <p className="text-xs text-slate-300 break-all bg-black/30 rounded-lg p-2.5 border border-white/5">
                  {devResetUrl}
                </p>
                <div className="flex gap-2">
                  <Link to={`/reset-password/${devResetToken}`} className="flex-1">
                    <Button className="w-full py-2.5 text-sm bg-gradient-to-r from-primary to-secondary border-none" icon={ExternalLink}>
                      Reset Now
                    </Button>
                  </Link>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCopyLink}
                    className="px-3.5 py-2.5 text-sm"
                    icon={Copy}
                    title="Copy reset link"
                  />
                </div>
              </div>
            )}

            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setSubmitted(false);
                setDevResetToken(null);
                setDevResetUrl(null);
              }}
              className="w-full py-3 text-sm"
            >
              Try a Different Email
            </Button>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-secondary hover:underline font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
