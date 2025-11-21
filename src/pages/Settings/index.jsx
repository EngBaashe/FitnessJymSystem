import React from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { useUI } from '../../context/UIContext.jsx';

const SettingsPage = () => {
  const { theme, toggleTheme } = useUI();

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Settings"
        subtitle="Personal preferences and system configuration"
      />

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="text-xs font-medium text-neutral-100 mb-2">
            Appearance
          </div>
          <p className="text-[11px] text-neutral-400 mb-3">
            Switch between dark and light mode for the Fitness Jym console.
          </p>
          <button
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-full border border-neutral-700 text-[11px] hover:border-neutral-500 transition-colors"
          >
            Toggle theme (current: {theme})
          </button>
        </div>

        <div className="rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="text-xs font-medium text-neutral-100 mb-2">
            Profile
          </div>
          <div className="grid gap-2 text-[11px]">
            <div className="flex flex-col gap-1">
              <label className="text-neutral-500">Name</label>
              <input
                className="bg-black border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-100 focus:outline-none focus:border-neutral-500 transition-colors"
                defaultValue="Alex Carter"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-neutral-500">Email</label>
              <input
                className="bg-black border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-100 focus:outline-none focus:border-neutral-500 transition-colors"
                defaultValue="admin@fitnessjym.com"
              />
            </div>
            <button className="mt-2 px-3 py-1.5 rounded-full bg-white text-black text-[11px] hover:bg-neutral-100 transition-colors">
              Save changes
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border">
        <div className="text-xs font-medium text-neutral-100 mb-1.5">
          System preferences
        </div>
        <p className="text-[11px] text-neutral-400">
          Configure time zone, units and default dashboard filters to keep your
          Fitness Jym data aligned with your operations.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;