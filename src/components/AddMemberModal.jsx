import React, { useState } from 'react';
import Modal from './Modal.jsx';

const AddMemberModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    gender: 'male',
    weight: '',
    branch: 'Main Branch',
    membership_type: 'Monthly',
    join_date: new Date().toISOString().split('T')[0],
    expiration_date: '',
    profile_image: null
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Calculate expiration date based on membership type
    const joinDate = new Date(formData.join_date);
    let expirationDate = new Date(joinDate);

    switch (formData.membership_type) {
      case 'Monthly':
        expirationDate.setMonth(expirationDate.getMonth() + 1);
        break;
      case 'Weekly':
        expirationDate.setDate(expirationDate.getDate() + 7);
        break;
      case 'Daily':
        expirationDate.setDate(expirationDate.getDate() + 1);
        break;
    }

    const newMember = {
      ...formData,
      member_id: Date.now(), // Simple ID generation
      expiration_date: expirationDate.toISOString().split('T')[0],
      status: 'Active',
      created_at: new Date().toISOString(),
      created_by: 'Admin User' // In a real app, this would be the current user
    };

    onAdd(newMember);
    onClose();
    setFormData({
      full_name: '',
      phone_number: '+252',
      gender: 'male',
      weight: '',
      branch: 'Main Branch',
      membership_type: 'Monthly',
      join_date: new Date().toISOString().split('T')[0],
      expiration_date: '',
      profile_image: null
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Member" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
              Branch *
            </label>
            <select
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
            >
              <option value="Main Branch">Main Branch</option>
              <option value="Downtown">Downtown</option>
              <option value="Westside">Westside</option>
            </select>
          </div>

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
        </div>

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
            Profile Image
          </label>
          <input
            type="file"
            name="profile_image"
            accept="image/*"
            onChange={(e) => setFormData(prev => ({ ...prev, profile_image: e.target.files[0] }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none text-sm"
          />
          <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1">
            Choose a profile image (JPG, PNG, etc.)
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 text-gray-700 dark:text-neutral-300 hover:border-gray-400 dark:hover:border-neutral-500 hover:text-black dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-black dark:bg-neutral-800 text-white dark:text-white hover:bg-gray-800 dark:hover:bg-neutral-700 transition-colors"
          >
            Add Member
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddMemberModal;