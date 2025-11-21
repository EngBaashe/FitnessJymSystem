import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar.jsx';
import { useUI } from '../context/UIContext.jsx';

const Layout = () => {
  const location = useLocation();
  const { sidebarCollapsed } = useUI();

  const getPageTitle = () => {
    if (location.pathname === '/dashboard') return 'Overview';
    return location.pathname.replace('/', '').replace('-', ' ') || 'Dashboard';
  };

  return (
    <div className="h-screen flex bg-black text-white overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-neutral-800 bg-black/70 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full border border-neutral-700 flex items-center justify-center text-xs font-semibold">
              FJ
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-neutral-400 uppercase tracking-[0.18em]">
                Fitness Jym
              </span>
              <span className="text-sm text-neutral-200">
                {getPageTitle()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex text-xs px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
              Today • {new Date().toLocaleDateString()}
            </button>
            <Link
              to="/settings"
              className="h-8 w-8 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xs hover:border-neutral-400 transition-colors"
            >
              ⚙
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto app-scrollbar-thin bg-gradient-to-b from-black via-black to-neutral-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="h-full px-4 sm:px-6 py-3 sm:py-4"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default Layout;