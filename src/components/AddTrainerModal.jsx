import React, { useState } from 'react';
import Modal from './Modal.jsx';

const AddTrainerModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    specialty: 'Strength',
    contact: '',
    schedule: 'Morning'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTrainer = {
      ...formData,
      id: Date.now(), // Simple ID generation
      status: 'On Floor'
    };

    onAdd(newTrainer);
    onClose();
    setFormData({
      name: '',
      specialty: 'Strength',
      contact: '',
      schedule: 'Morning'
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Trainer" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-lg border border-neutral-700 bg-neutral-900 text-white placeholder-neutral-500 focus:border-neutral-500 focus:outline-none"
            placeholder="Enter trainer name"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              Specialty *
            </label>
            <select
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-lg border border-neutral-700 bg-neutral-900 text-white focus:border-neutral-500 focus:outline-none"
            >
              <option value="Strength">Strength</option>
              <option value="Cardio">Cardio</option>
              <option value="Yoga">Yoga</option>
              <option value="CrossFit">CrossFit</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              Schedule *
            </label>
            <select
              name="schedule"
              value={formData.schedule}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-lg border border-neutral-700 bg-neutral-900 text-white focus:border-neutral-500 focus:outline-none"
            >
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
              <option value="Full Day">Full Day</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-1">
            Contact Number *
          </label>
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-lg border border-neutral-700 bg-neutral-900 text-white placeholder-neutral-500 focus:border-neutral-500 focus:outline-none"
            placeholder="+254 XXX XXX XXX"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-white dark:bg-neutral-800 text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
          >
            Add Trainer
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddTrainerModal;