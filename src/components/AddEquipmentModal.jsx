import React, { useState } from 'react';
import Modal from './Modal.jsx';

const AddEquipmentModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    zone: 'Cardio',
    description: '',
    status: 'Available'
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEquipment = {
      ...formData,
      id: Date.now() // Simple ID generation
    };

    onAdd(newEquipment);
    onClose();
    setFormData({
      name: '',
      zone: 'Cardio',
      description: '',
      status: 'Available'
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Equipment" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
            Equipment Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
            placeholder="Enter equipment name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
            placeholder="Enter equipment description"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
              Zone *
            </label>
            <select
              name="zone"
              value={formData.zone}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
            >
              <option value="Cardio">Cardio</option>
              <option value="Strength">Strength</option>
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
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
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
            Add Equipment
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddEquipmentModal;