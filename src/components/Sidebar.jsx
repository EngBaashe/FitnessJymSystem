import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUI } from '../context/UIContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const navLinkClass = ({ isActive }) => [
  'group flex items-center gap-3 px-3 py-3 md:py-2 rounded-lg text-sm font-semibold transition-all duration-200',
  'hover:bg-gray-200/70 dark:hover:bg-neutral-900/70',
  isActive ? 'bg-black text-white dark:bg-white dark:text-black shadow-[0_0_0_1px_rgba(0,0,0,0.12)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.12)]' : 'text-gray-800 dark:text-neutral-200'
].join(' ');

const SubLink = ({ to, label, collapsed, onClick }) => (
  <NavLink to={to} className={navLinkClass} onClick={onClick}>
    <span className={`h-1 w-1 rounded-full ${collapsed ? 'hidden' : 'bg-gray-400 group-[.active]:bg-white dark:bg-neutral-500 dark:group-[.active]:bg-black'}`} />
    {!collapsed && (
      <span className="text-xs tracking-wide">{label}</span>
    )}
  </NavLink>
);

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar, toggleTheme, theme, closeMobileSidebar } = useUI();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const [mainExpanded, setMainExpanded] = useState(true);
  const [reportsExpanded, setReportsExpanded] = useState(true);
  const [gymExpanded, setGymExpanded] = useState(true);

  const mainNavItems = [
    { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { to: '/members', icon: '👥', label: 'Members' },
    { to: '/trainers', icon: '🏋️‍♂️', label: 'Trainers' },
    { to: '/payments', icon: '💳', label: 'Payments' }
  ];

  const reportNavItems = [
    { to: '/reports/attendance', label: 'Attendance' },
    { to: '/reports/finance', label: 'Finance' },
    { to: '/reports/members', label: 'Member Growth' }
  ];

  const gymNavItems = [
    { to: '/gym/equipment', label: 'Equipment' },
    { to: '/gym/programs', label: 'Workout Programs' },
    { to: '/gym/classes', label: 'Class Schedules' }
  ];

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 64 : 232 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="h-full w-64 md:w-auto border-r border-gray-200 dark:border-neutral-700 bg-white/95 dark:bg-black/95 backdrop-blur-xl flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <AnimatePresence initial={false}>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="flex items-center gap-2"
            >
              <img src="/Logo/Logo, Sample.jpg" alt="Gym Logo" className="h-8 w-8 rounded-lg" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-black dark:text-white">
                  Fitness Jym
                </span>
                <span className="text-[10px] text-gray-500 dark:text-neutral-400">
                  Admin control center
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={toggleSidebar}
          className="h-12 w-12 md:h-10 md:w-10 rounded-full border border-gray-300 dark:border-neutral-700 bg-black dark:bg-white flex items-center justify-center text-lg font-bold text-white dark:text-black hover:border-gray-500 dark:hover:border-neutral-500 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
        >
          {sidebarCollapsed ? '›' : '‹'}
        </button>
      </div>

      {/* User Profile */}
      <div className="px-3 pb-2">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full app-gradient-border rounded-xl overflow-hidden"
        >
          <div className="relative z-10 flex items-center gap-3 px-3 py-3 md:py-2 bg-gray-50/90 dark:bg-neutral-950/90">
            <div className="h-7 w-7 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9M19 9H14V4H19V9Z"/>
              </svg>
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col">
                <span className="text-base font-semibold text-black dark:text-white">{user?.fullName || 'Admin'}</span>
                <span className="text-xs font-medium text-gray-500 dark:text-neutral-400">Gym Administrator</span>
              </div>
            )}
          </div>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 pt-2 pb-3 space-y-4 overflow-y-auto app-scrollbar-thin">
        {/* Main Navigation */}
        <div>
          {!sidebarCollapsed && (
            <button
              onClick={() => setMainExpanded(!mainExpanded)}
              className="w-full text-left text-[10px] uppercase tracking-[0.2em] text-gray-700 dark:text-neutral-300 px-2 mb-1.5 py-2 md:py-1 hover:text-gray-900 dark:hover:text-neutral-100 transition-colors flex items-center justify-between font-semibold"
            >
              Main
              <svg className={`w-3 h-3 transition-transform ${mainExpanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
          <AnimatePresence>
            {mainExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {mainNavItems.map((item) => (
                  <NavLink key={item.to} to={item.to} className={navLinkClass} onClick={closeMobileSidebar}>
                    <span className="text-sm">{item.icon}</span>
                    {!sidebarCollapsed && (
                      <span className="text-xs">{item.label}</span>
                    )}
                  </NavLink>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Reports Navigation */}
        <div>
          {!sidebarCollapsed && (
            <button
              onClick={() => setReportsExpanded(!reportsExpanded)}
              className="w-full text-left text-[10px] uppercase tracking-[0.2em] text-gray-700 dark:text-neutral-300 px-2 mb-1.5 py-2 md:py-1 hover:text-gray-900 dark:hover:text-neutral-100 transition-colors flex items-center justify-between font-semibold"
            >
              Reports
              <svg className={`w-3 h-3 transition-transform ${reportsExpanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
          <AnimatePresence>
            {reportsExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {reportNavItems.map((item) => (
                  <SubLink
                    key={item.to}
                    to={item.to}
                    label={item.label}
                    collapsed={sidebarCollapsed}
                    onClick={closeMobileSidebar}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gym Navigation */}
        <div>
          {!sidebarCollapsed && (
            <button
              onClick={() => setGymExpanded(!gymExpanded)}
              className="w-full text-left text-[10px] uppercase tracking-[0.2em] text-gray-700 dark:text-neutral-300 px-2 mb-1.5 py-2 md:py-1 hover:text-gray-900 dark:hover:text-neutral-100 transition-colors flex items-center justify-between font-semibold"
            >
              Gym & Fitness
              <svg className={`w-3 h-3 transition-transform ${gymExpanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
          <AnimatePresence>
            {gymExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {gymNavItems.map((item) => (
                  <SubLink
                    key={item.to}
                    to={item.to}
                    label={item.label}
                    collapsed={sidebarCollapsed}
                    onClick={closeMobileSidebar}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-3 pb-3 pt-2 border-t border-gray-200 dark:border-neutral-700 space-y-1.5">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-3 py-3 md:py-2 rounded-lg bg-gray-100 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-gray-800 dark:text-neutral-200 hover:bg-gray-200 dark:hover:bg-neutral-700 hover:border-gray-400 dark:hover:border-neutral-600 hover:text-black dark:hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2">
            <span className="text-lg">{theme === 'dark' ? '🌙' : '☀️'}</span>
            {!sidebarCollapsed && <span className="text-xs font-medium">Theme</span>}
          </span>
          {!sidebarCollapsed && (
            <span className="text-[10px] text-gray-600 dark:text-neutral-400 uppercase tracking-[0.18em] font-medium">
              {theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          )}
        </button>

        <button
          onClick={() => { logout(); navigate('/login'); closeMobileSidebar(); }}
          className="w-full flex items-center justify-center px-3 py-3 md:py-2 rounded-lg bg-red-500 text-xs text-white hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 transition-colors"
        >
          {!sidebarCollapsed ? 'Logout' : '⏻'}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;