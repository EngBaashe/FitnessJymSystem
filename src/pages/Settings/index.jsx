import React, { useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { useUI } from '../../context/UIContext.jsx';

const SettingsPage = () => {
  const { theme, toggleTheme } = useUI();
  const [profileData, setProfileData] = useState({
    name: 'Alex Carter',
    email: 'admin@fitnessjym.com'
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordFields, setShowPasswordFields] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    // Here you would typically save to backend
    alert('Profile updated successfully!');
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    // Here you would typically save to backend
    alert('Password changed successfully!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordFields(false);
  };

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Settings"
        subtitle="Personal preferences and system configuration"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="text-xs font-medium text-gray-900 dark:text-neutral-100 mb-2">
            Appearance
          </div>
          <p className="text-[11px] text-gray-600 dark:text-neutral-400 mb-3">
            Switch between dark and light mode for the Fitness Jym console.
          </p>
          <button
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-full border border-gray-300 dark:border-neutral-700 text-[11px] text-gray-700 dark:text-neutral-300 hover:border-gray-500 dark:hover:border-neutral-500 hover:text-black dark:hover:text-white transition-colors"
          >
            Toggle theme (current: {theme})
          </button>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="text-xs font-medium text-gray-900 dark:text-neutral-100 mb-2">
            Profile
          </div>
          <div className="grid gap-3 text-[11px]">
            <div className="flex flex-col gap-1">
              <label className="text-gray-600 dark:text-neutral-500">Name</label>
              <input
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-gray-600 dark:text-neutral-500">Email</label>
              <input
                name="email"
                type="email"
                value={profileData.email}
                onChange={handleProfileChange}
                className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
              />
            </div>

            {/* Password Change Section */}
            <div className="border-t border-gray-300 dark:border-neutral-800 pt-3 mt-2">
              <button
                onClick={() => setShowPasswordFields(!showPasswordFields)}
                className="px-3 py-1.5 rounded-full border border-gray-300 dark:border-neutral-700 text-[11px] text-gray-600 dark:text-neutral-400 hover:border-gray-500 dark:hover:border-neutral-500 hover:text-gray-900 dark:hover:text-neutral-100 transition-colors mb-2"
              >
                {showPasswordFields ? 'Cancel' : 'Change Password'}
              </button>

              {showPasswordFields && (
                <div className="grid gap-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-600 dark:text-neutral-500">Current Password</label>
                    <input
                      name="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-600 dark:text-neutral-500">New Password</label>
                    <input
                      name="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-600 dark:text-neutral-500">Confirm New Password</label>
                    <input
                      name="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button
                    onClick={handleChangePassword}
                    className="px-3 py-1.5 rounded-full bg-green-600 text-white text-[11px] hover:bg-green-500 transition-colors"
                  >
                    Update Password
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={handleSaveProfile}
              className="mt-2 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 text-black dark:text-white text-[11px] hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            >
              Save Profile Changes
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
        <div className="text-xs font-medium text-gray-900 dark:text-neutral-100 mb-1.5">
          System preferences
        </div>
        <p className="text-[11px] text-gray-600 dark:text-neutral-400">
          Configure time zone, units and default dashboard filters to keep your
          Fitness Jym data aligned with your operations.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;