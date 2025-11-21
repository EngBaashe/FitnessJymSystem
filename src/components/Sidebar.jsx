import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUI } from '../context/UIContext.jsx';
import { gymLogoText } from '../assets';

const navLinkClass = ({ isActive }) => [
  'group flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all duration-200',
  'hover:bg-neutral-900/70',
  isActive ? 'bg-white text-black shadow-[0_0_0_1px_rgba(255,255,255,0.12)]' : 'text-neutral-300'
].join(' ');

const SubLink = ({ to, label, collapsed }) => (
  <NavLink to={to} className={navLinkClass}>
    <span className={`h-1 w-1 rounded-full ${collapsed ? 'hidden' : 'bg-neutral-500 group-[.active]:bg-black'}`} />
    {!collapsed && (
      <span className="text-[11px] tracking-wide">{label}</span>
    )}
  </NavLink>
);

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar, toggleTheme, theme } = useUI();
  const navigate = useNavigate();

  const mainNavItems = [
    { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { to: '/members', icon: '👥', label: 'Members' },
    { to: '/trainers', icon: '🏋️‍♂️', label: 'Trainers' },
    { to: '/payments', icon: '💳', label: 'Payments' }
  ];

  const reportNavItems = [
    { to: '/reports/attendance', label: 'Attendance' },
    { to: '/reports/finance', label: 'Finance' },
    { to: '/reports/members', label: 'Member Growth' },
    { to: '/reports/trainers', label: 'Trainer Performance' }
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
      className="h-full border-r border-neutral-900 bg-black/95 backdrop-blur-xl flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-white text-black flex items-center justify-center text-xs font-semibold">
            {gymLogoText}
          </div>
          <AnimatePresence initial={false}>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="flex flex-col"
              >
                <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                  Fitness Jym
                </span>
                <span className="text-[10px] text-neutral-400">
                  Admin control center
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button
          onClick={toggleSidebar}
          className="h-7 w-7 rounded-full border border-neutral-800 flex items-center justify-center text-[11px] text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors"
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
          <div className="relative z-10 flex items-center gap-3 px-3 py-2 bg-neutral-950/90">
            <div className="h-7 w-7 rounded-full bg-white text-black flex items-center justify-center text-[11px]">
              A
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col">
                <span className="text-xs font-medium">Alex Carter</span>
                <span className="text-[10px] text-neutral-400">Gym Administrator</span>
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
            <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 px-2 mb-1.5">
              Main
            </div>
          )}
          {mainNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              <span className="text-sm">{item.icon}</span>
              {!sidebarCollapsed && (
                <span className="text-[11px]">{item.label}</span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Reports Navigation */}
        <div>
          {!sidebarCollapsed && (
            <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 px-2 mb-1.5">
              Reports
            </div>
          )}
          {reportNavItems.map((item) => (
            <SubLink
              key={item.to}
              to={item.to}
              label={item.label}
              collapsed={sidebarCollapsed}
            />
          ))}
        </div>

        {/* Gym Navigation */}
        <div>
          {!sidebarCollapsed && (
            <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 px-2 mb-1.5">
              Gym & Fitness
            </div>
          )}
          {gymNavItems.map((item) => (
            <SubLink
              key={item.to}
              to={item.to}
              label={item.label}
              collapsed={sidebarCollapsed}
            />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-3 pb-3 pt-2 border-t border-neutral-900 space-y-1.5">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-800 text-xs text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2">
            <span>{theme === 'dark' ? '🌙' : '☀️'}</span>
            {!sidebarCollapsed && <span>Theme</span>}
          </span>
          {!sidebarCollapsed && (
            <span className="text-[10px] text-neutral-500 uppercase tracking-[0.18em]">
              {theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          )}
        </button>

        <div className="flex items-center gap-1.5">
          <NavLink to="/settings" className={navLinkClass}>
            <span>⚙</span>
            {!sidebarCollapsed && <span className="text-[11px]">Settings</span>}
          </NavLink>
          <button
            onClick={() => navigate('/login')}
            className="flex-1 flex items-center justify-center px-3 py-2 rounded-lg border border-neutral-800 text-xs text-neutral-300 hover:border-red-500 hover:text-red-400 transition-colors"
          >
            {!sidebarCollapsed ? 'Logout' : '⏻'}
          </button>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;