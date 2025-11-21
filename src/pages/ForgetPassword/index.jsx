import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const ForgetPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate password reset
    setSubmitted(true);
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black">
        <div className="relative z-10 w-full max-w-xs sm:max-w-sm border border-neutral-800 rounded-3xl overflow-hidden bg-neutral-950/90">
          <div className="bg-neutral-950/90 px-5 py-6 sm:px-7 sm:py-7 text-center">
            <div className="h-10 w-10 rounded-2xl bg-green-600 text-white flex items-center justify-center text-sm font-semibold mx-auto mb-4">
              ✓
            </div>
            <div className="text-sm text-neutral-100 mb-2">
              Check your email
            </div>
            <div className="text-[11px] text-neutral-400">
              We've sent password reset instructions to your email address.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-16 h-64 w-64 rounded-full border border-neutral-900" />
        <div className="absolute bottom-0 left-10 h-40 w-40 border border-neutral-900 rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-xs sm:max-w-sm border border-neutral-800 rounded-3xl overflow-hidden bg-neutral-950/90">
        <div className="bg-neutral-950/90 px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-col items-center mb-6">
            <div className="h-16 w-16 rounded-full border-4 border-white/20 flex items-center justify-center mb-4 overflow-hidden">
              <img src="/Logo/Logo, Sample.jpg" alt="Fitness Jym Logo" className="h-12 w-12 object-cover rounded-full" />
            </div>
            <div className="text-center">
              <div className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                Fitness Jym
              </div>
              <div className="text-sm text-neutral-100">
                Reset Password
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[11px] text-neutral-400">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                placeholder="admin@fitnessjym.com"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 rounded-2xl bg-white text-black text-xs font-medium py-2.5 hover:bg-neutral-100 transition-colors"
            >
              Send Reset Link
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link
              to="/login"
              className="text-[11px] text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              Back to Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPasswordPage;