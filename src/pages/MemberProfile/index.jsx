import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { members as initialMembers } from '../../api';
import SectionHeader from '../../components/SectionHeader.jsx';

const MemberProfilePage = () => {
  const { memberId } = useParams();
  const navigate = useNavigate();
  const [members, setMembers] = useState(initialMembers);
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    gender: 'male',
    weight: '',
    branch: '',
    membership_type: 'Monthly',
    join_date: '',
    expiration_date: '',
    status: 'Active',
    created_at: '',
    created_by: '',
    profile_image: null
  });

  const [originalData, setOriginalData] = useState({});
  const [imagePreview, setImagePreview] = useState(null);

  const member = members.find(m => m.member_id === parseInt(memberId));

  useEffect(() => {
    if (member) {
      const data = {
        full_name: member.full_name || '',
        phone_number: member.phone_number || '',
        gender: member.gender || 'male',
        weight: member.weight || '',
        branch: member.branch || '',
        membership_type: member.membership_type || 'Monthly',
        join_date: member.join_date || '',
        expiration_date: member.expiration_date || '',
        status: member.status || 'Active',
        created_at: member.created_at || '',
        created_by: member.created_by || '',
        profile_image: member.profile_image || null
      };
      setFormData(data);
      setOriginalData(data);
      setImagePreview(member.profile_image || null);
    } else {
      // Member not found, redirect to members page
      navigate('/members');
    }
  }, [member, navigate]);

  // Cleanup object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMembers(prev => prev.map(m =>
      m.member_id === parseInt(memberId) ? { ...m, ...formData } : m
    ));
    navigate('/members');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      setMembers(prev => prev.filter(m => m.member_id !== parseInt(memberId)));
      navigate('/members');
    }
  };

  const handleReset = () => {
    // Revoke current object URL if it exists
    if (imagePreview && imagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setFormData(originalData);
    setImagePreview(originalData.profile_image || null);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'profile_image' && files && files[0]) {
      const file = files[0];
      // Revoke previous object URL to prevent memory leaks
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
      setFormData(prev => ({ ...prev, [name]: file }));
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  if (!member) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title={`Member Profile - ${member.full_name}`}
        subtitle="View and edit member information"
        right={
          <button
            onClick={() => navigate('/members')}
            className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
          >
            ← Back to Members
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                  placeholder="+254 XXX XXX XXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Gender *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                  placeholder="Enter weight"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                Branch
              </label>
              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                placeholder="Enter branch"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Membership Type *
                </label>
                <select
                  name="membership_type"
                  value={formData.membership_type}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Daily">Daily</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Status *
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Join Date *
                </label>
                <input
                  type="date"
                  name="join_date"
                  value={formData.join_date}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Expiration Date *
                </label>
                <input
                  type="date"
                  name="expiration_date"
                  value={formData.expiration_date}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Created At
                </label>
                <input
                  type="text"
                  value={new Date(formData.created_at).toLocaleString()}
                  readOnly
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-800 text-gray-600 dark:text-neutral-400 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Created By
                </label>
                <input
                  type="text"
                  value={formData.created_by}
                  readOnly
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-800 text-gray-600 dark:text-neutral-400 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-3">
                Profile Image
              </label>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-neutral-700 flex items-center justify-center overflow-hidden border-4 border-white dark:border-neutral-800 shadow-lg">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Profile Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg
                        className="w-16 h-16 text-gray-400 dark:text-neutral-500"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <input
                    type="file"
                    name="profile_image"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none text-sm"
                  />
                  <p className="text-xs text-gray-500 dark:text-neutral-400 mt-2">
                    Choose a profile image (JPG, PNG, etc.)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-4 pt-6 border-t border-gray-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={handleDelete}
                className="px-6 py-3 rounded-lg border border-red-600 dark:border-red-500 text-red-700 dark:text-red-400 hover:border-red-500 dark:hover:border-red-400 transition-colors font-medium"
              >
                Delete Member
              </button>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 rounded-lg border border-gray-300 dark:border-neutral-700 text-gray-700 dark:text-neutral-300 hover:border-gray-400 dark:hover:border-neutral-500 hover:text-black dark:hover:text-white transition-colors font-medium"
                >
                  Reset Changes
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-black dark:bg-neutral-800 text-white dark:text-white hover:bg-gray-800 dark:hover:bg-neutral-700 transition-colors font-medium"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MemberProfilePage;