import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, AlertTriangle, Github, MessageCircle, CheckCircle } from 'lucide-react';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [remember, setRemember] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setErrorMsg('');
    setSubmitting(true);
    const result = await login(data.email, data.password);
    setSubmitting(false);

    if (result && result.success) {
      navigate('/dashboard');
    } else {
      setErrorMsg(result?.message || 'Login failed.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_18%),radial-gradient(circle_at_90%_20%,_rgba(139,92,246,0.1),_transparent_20%)] pointer-events-none" />
      <div className="relative grid min-h-screen w-full grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative flex flex-col justify-center overflow-hidden p-10 lg:p-16">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1700&q=80')] bg-cover bg-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/60 to-slate-950/95" />
          <div className="relative max-w-xl space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-400 shadow-lg shadow-black/20">
              Enterprise Access
            </span>
            <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Industrial identity for product lifecycle and supply chain operations.
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
              Secure sign-in portal for engineers, operations leaders, and compliance teams. Manage passports, warranties, repairs, and IoT workflows with enterprise confidence.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 shadow-xl shadow-black/20">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Industrial insight</p>
                <p className="mt-3 text-2xl font-semibold text-white">Factory-grade security</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 shadow-xl shadow-black/20">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Connected workflow</p>
                <p className="mt-3 text-2xl font-semibold text-white">Live operations metrics</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative flex items-center justify-center p-6 lg:p-12"
        >
          <div className="relative w-full max-w-md rounded-[2rem] border border-slate-800 bg-slate-900/75 backdrop-blur-xl p-8 shadow-2xl shadow-black/40">
            <div className="absolute -top-12 right-6 h-24 w-24 rounded-full bg-gradient-to-br from-purple-500/20 to-transparent blur-3xl" />
            <div className="absolute bottom-8 left-8 h-20 w-20 rounded-full bg-gradient-to-br from-slate-700/40 to-transparent blur-3xl" />
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-xl shadow-purple-600/20">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold">Welcome back</h2>
              <p className="mt-2 text-sm text-slate-400">Sign in to your enterprise node and continue monitoring your supply chain operations.</p>
            </div>

            {errorMsg && (
              <div className="mb-6 rounded-3xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{errorMsg}</span>
                </div>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-slate-300">Corporate email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                    <Mail className="w-5 h-5" />
                  </span>
                  <input
                    id="email"
                    type="email"
                    required
                    {...register('email', { required: 'Email address is required' })}
                    placeholder="name@company.com"
                    className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 py-4 pl-14 pr-4 text-base text-slate-100 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
                {errors.email && <p className="text-sm text-rose-400">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-300">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                    <Lock className="w-5 h-5" />
                  </span>
                  <input
                    id="password"
                    type="password"
                    required
                    {...register('password', { required: 'Password credentials required' })}
                    placeholder="••••••••••••"
                    className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 py-4 pl-14 pr-4 text-base text-slate-100 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
                {errors.password && <p className="text-sm text-rose-400">{errors.password.message}</p>}
              </div>

              <div className="flex items-center justify-between text-sm text-slate-400">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={() => setRemember(!remember)}
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-purple-500 focus:ring-purple-500"
                  />
                  Remember me
                </label>
                <Link to="/" className="font-semibold text-purple-300 hover:text-white">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-base font-semibold text-white shadow-2xl shadow-purple-600/25 hover:from-purple-500 hover:to-indigo-500 transition-all disabled:opacity-60"
              >
                {submitting ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-500">
                <span>Enterprise access</span>
                <span>OAuth login</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 hover:border-purple-500 transition-all">
                  <Github className="w-4 h-4" /> GitHub
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 hover:border-purple-500 transition-all">
                  <MessageCircle className="w-4 h-4" /> SSO
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
