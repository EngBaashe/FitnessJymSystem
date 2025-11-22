import React, { useState, useEffect } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { getProfile, updateProfile, changePassword } from '../../api/Authapi.jsx';

const SettingsPage = () => {
   const { theme, toggleTheme } = useUI();
   const { token, user, updateUser } = useAuth();
   const [profileData, setProfileData] = useState({
     name: '',
     email: ''
   });
   const [passwordData, setPasswordData] = useState({
     currentPassword: '',
     newPassword: '',
     confirmPassword: ''
   });
   const [showPasswordFields, setShowPasswordFields] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   const [success, setSuccess] = useState('');

   useEffect(() => {
     if (user) {
       setProfileData({
         name: user.fullName || '',
         email: user.email || ''
       });
     }
   }, [user]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    if (!token) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await updateProfile(token, {
        fullName: profileData.name,
        email: profileData.email
      });

      // Update the auth context
      updateUser(response.user);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!token) return;

    setError('');
    setSuccess('');

    // Client-side validation
    if (!passwordData.currentPassword) {
      setError('Current password is required');
      return;
    }
    if (!passwordData.newPassword) {
      setError('New password is required');
      return;
    }
    if (passwordData.newPassword.length < 8) {
      setError('New password must be at least 8 characters long');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }
    if (passwordData.currentPassword === passwordData.newPassword) {
      setError('New password must be different from current password');
      return;
    }

    // Check for password strength
    const hasUpperCase = /[A-Z]/.test(passwordData.newPassword);
    const hasLowerCase = /[a-z]/.test(passwordData.newPassword);
    const hasNumbers = /\d/.test(passwordData.newPassword);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(passwordData.newPassword);

    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
      setError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character');
      return;
    }

    setLoading(true);

    try {
      await changePassword(token, {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });

      setSuccess('Password changed successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordFields(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Settings"
        subtitle="Personal preferences and system configuration"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="text-sm font-medium text-gray-900 dark:text-neutral-100 mb-2">
            Appearance
          </div>
          <p className="text-sm text-gray-600 dark:text-neutral-400 mb-3">
            Switch between dark and light mode for the Fitness Jym console.
          </p>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 text-sm text-gray-700 dark:text-neutral-300 hover:border-gray-500 dark:hover:border-neutral-500 hover:text-black dark:hover:text-white transition-colors"
          >
            Toggle theme (current: {theme})
          </button>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="text-sm font-medium text-gray-900 dark:text-neutral-100 mb-2">
            Profile
          </div>
          {error && (
            <div className="mb-3 p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-3 p-3 bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-lg text-green-700 dark:text-green-300 text-sm">
              {success}
            </div>
          )}
          <div className="grid gap-3 text-sm">
            <div className="flex flex-col gap-1">
              <label className="text-gray-600 dark:text-neutral-500">Name</label>
              <input
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-gray-600 dark:text-neutral-500">Email</label>
              <input
                name="email"
                type="email"
                value={profileData.email}
                onChange={handleProfileChange}
                className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
              />
            </div>

            {/* Password Change Section */}
            <div className="border-t border-gray-300 dark:border-neutral-800 pt-3 mt-2">
              <button
                onClick={() => setShowPasswordFields(!showPasswordFields)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors mb-2 ${
                  showPasswordFields
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {showPasswordFields ? 'Cancel' : 'Change Password'}
              </button>

              {showPasswordFields && (
                <div className="grid gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-600 dark:text-neutral-500">Current Password</label>
                    <input
                      name="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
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
                      className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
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
                      className="bg-white dark:bg-black border border-gray-300 dark:border-neutral-800 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-neutral-100 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button
                    onClick={handleChangePassword}
                    disabled={loading}
                    className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 disabled:bg-green-400 text-white text-sm transition-colors disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Updating...
                      </>
                    ) : (
                      'Update Password'
                    )}
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={handleSaveProfile}
              disabled={loading}
              className="mt-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium transition-colors shadow-sm disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                'Save Profile Changes'
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
        <div className="text-sm font-medium text-gray-900 dark:text-neutral-100 mb-1.5">
          System preferences
        </div>
        <p className="text-sm text-gray-600 dark:text-neutral-400">
          Configure time zone, units and default dashboard filters to keep your
          Fitness Jym data aligned with your operations.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;