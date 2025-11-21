import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-16 h-64 w-64 rounded-full border border-neutral-900" />
        <div className="absolute bottom-0 left-10 h-40 w-40 border border-neutral-900 rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-xs sm:max-w-sm app-gradient-border rounded-3xl overflow-hidden"
      >
        <div className="bg-neutral-950/90 px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-2xl bg-white text-black flex items-center justify-center text-sm font-semibold">
              FJ
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                Fitness Jym
              </div>
              <div className="text-sm text-neutral-100">
                Admin Console
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[11px] text-neutral-400">
                Email
              </label>
              <input
                required
                type="email"
                className="w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                placeholder="admin@fitnessjym.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-neutral-400">
                Password
              </label>
              <input
                required
                type="password"
                className="w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 rounded-2xl bg-white text-black text-xs font-medium py-2.5 hover:bg-neutral-100 transition-colors"
            >
              Sign in
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;