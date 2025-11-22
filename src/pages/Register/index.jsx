import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validatePassword = (password) => {
    if (password.length < 8) return 'Password must be at least 8 characters long';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
    if (!/\d/.test(password)) return 'Password must contain at least one number';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);

    const result = await register(formData.fullName, formData.email, formData.password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-white dark:bg-black">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-16 h-64 w-64 rounded-full border border-gray-300 dark:border-neutral-900" />
        <div className="absolute bottom-0 left-10 h-40 w-40 border border-gray-300 dark:border-neutral-900 rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-xs sm:max-w-sm border border-gray-300 dark:border-neutral-800 rounded-3xl overflow-hidden bg-white/90 dark:bg-neutral-950/90">
        <div className="bg-white/90 dark:bg-neutral-950/90 px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-col items-center mb-6">
            <div className="h-16 w-16 rounded-full border-4 border-black/20 dark:border-white/20 flex items-center justify-center mb-4 overflow-hidden">
              <img src="/Logo/Logo, Sample.jpg" alt="Fitness Jym Logo" className="h-12 w-12 object-cover rounded-full" />
            </div>
            <div className="text-center">
              <div className="text-sm uppercase tracking-[0.18em] text-gray-600 dark:text-neutral-400">
                Fitness Jym
              </div>
              <div className="text-lg text-black dark:text-neutral-100 font-medium">
                Create Account
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm text-gray-700 dark:text-neutral-400 font-medium">
                Full Name
              </label>
              <input
                required
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm text-black dark:text-neutral-100 placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                placeholder="Enter your full name"
                disabled={loading}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-gray-700 dark:text-neutral-400 font-medium">
                Email
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm text-black dark:text-neutral-100 placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                placeholder="admin@fitnessjym.com"
                disabled={loading}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-gray-700 dark:text-neutral-400 font-medium">
                Password
              </label>
              <input
                required
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm text-black dark:text-neutral-100 placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-gray-700 dark:text-neutral-400 font-medium">
                Confirm Password
              </label>
              <input
                required
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm text-black dark:text-neutral-100 placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-3 rounded-2xl bg-black dark:bg-white text-white dark:text-black text-sm font-medium py-3 hover:bg-gray-800 dark:hover:bg-neutral-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? <LoadingSpinner /> : 'Create Account'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link
              to="/login"
              className="text-sm text-gray-600 dark:text-neutral-400 hover:text-gray-800 dark:hover:text-neutral-200 transition-colors"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;