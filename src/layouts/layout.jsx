import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar.jsx';
import { useUI } from '../context/UIContext.jsx';

const Layout = () => {
  const location = useLocation();
  const { sidebarCollapsed, mobileSidebarOpen, toggleMobileSidebar, closeMobileSidebar } = useUI();

  const getPageTitle = () => {
    if (location.pathname === '/dashboard') return 'Overview';
    return location.pathname.replace('/', '').replace('-', ' ') || 'Dashboard';
  };

  return (
    <div className="h-screen flex bg-white dark:bg-black text-black dark:text-white overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 md:hidden"
          onClick={closeMobileSidebar}
        >
          <div className="absolute left-0 top-0 h-full w-64" onClick={(e) => e.stopPropagation()}>
            <Sidebar />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-200 dark:border-neutral-700 bg-white/70 dark:bg-black/70 backdrop-blur-md">
          <div className="flex items-center gap-3">
            {/* Hamburger Menu for Mobile */}
            <button
              onClick={toggleMobileSidebar}
              className="md:hidden h-8 w-8 rounded-full border border-gray-300 dark:border-neutral-700 flex items-center justify-center text-sm hover:border-gray-500 dark:hover:border-neutral-500 transition-colors"
            >
              ☰
            </button>
            <div className="h-9 w-9 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center text-xs font-semibold">
              FJ
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 dark:text-neutral-400 uppercase tracking-[0.18em]">
                Fitness Jym
              </span>
              <span className="text-base text-gray-700 dark:text-neutral-200">
                {getPageTitle()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex text-xs px-3 py-1.5 rounded-full border border-gray-300 dark:border-neutral-700 hover:border-gray-500 dark:hover:border-neutral-500 transition-colors">
              Today • {new Date().toLocaleDateString()}
            </button>
            <Link
              to="/settings"
              className="h-10 w-10 rounded-full bg-black dark:bg-white border border-gray-400 dark:border-neutral-600 flex items-center justify-center text-lg font-bold text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 hover:border-gray-500 dark:hover:border-neutral-500 transition-colors shadow-md"
            >
              ⚙
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto app-scrollbar-thin bg-gradient-to-b from-white via-white to-gray-100 dark:from-black dark:via-black dark:to-neutral-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="h-full container mx-auto px-4 sm:px-6 py-3 sm:py-4"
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