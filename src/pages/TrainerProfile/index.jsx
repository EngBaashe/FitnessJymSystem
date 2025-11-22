import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrainers, updateTrainer, deleteTrainer } from '../../api/trainerApi.js';
import SectionHeader from '../../components/SectionHeader.jsx';
import ConfirmModal from '../../components/ConfirmModal.jsx';

const TrainerProfilePage = () => {
  const { trainerName } = useParams();
  const navigate = useNavigate();
  const [trainer, setTrainer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    branch: '',
    gender: 'male',
    specialty: '',
    schedule: 'Morning',
    status: 'Active',
    profile_image: null
  });

  const [originalData, setOriginalData] = useState({});
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchTrainer = async () => {
      try {
        setLoading(true);
        const decodedName = decodeURIComponent(trainerName);
        // Since names may not be unique, get all trainers and find by name
        const allTrainers = await getTrainers();
        const trainerData = allTrainers.find(t => t.fullName.trim().toLowerCase() === decodedName.trim().toLowerCase());
        if (!trainerData) {
          throw new Error('Trainer not found');
        }
        // Transform backend data to frontend format
        const transformedData = {
          name: trainerData.fullName || '',
          contact: trainerData.phoneNumber || '',
          branch: trainerData.branch || '',
          gender: trainerData.gender || 'male',
          specialty: trainerData.specialty || '',
          schedule: trainerData.schedule || 'Morning',
          status: trainerData.status || 'Active',
          profile_image: trainerData.profileImage || null
        };
        setFormData(transformedData);
        setOriginalData(transformedData);
        setTrainer(trainerData);
      } catch (err) {
        setError(err.message);
        navigate('/trainers');
      } finally {
        setLoading(false);
      }
    };

    if (trainerName) {
      fetchTrainer();
    }
  }, [trainerName, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Transform frontend data to backend format
      const trainerData = {
        fullName: formData.name,
        phoneNumber: formData.contact,
        gender: formData.gender,
        branch: formData.branch,
        specialty: formData.specialty,
        schedule: formData.schedule,
        status: formData.status,
        profileImage: formData.profile_image
      };
      await updateTrainer(trainer.id, trainerData);
      navigate('/trainers');
    } catch (err) {
      console.error('Error updating trainer:', err);
      // In a real app, show error message
    }
  };

  const handleDelete = () => {
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteTrainer(trainer.id);
      navigate('/trainers');
    } catch (err) {
      console.error('Error deleting trainer:', err);
      // In a real app, show error message
    } finally {
      setDeleting(false);
    }
  };

  const handleReset = () => {
    setFormData(originalData);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'profile_image' && files && files[0]) {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!trainer) {
    return <div>Trainer not found</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title={`Trainer Profile - ${formData.name}`}
        subtitle="View and edit trainer information"
        right={
          <button
            onClick={() => navigate('/trainers')}
            className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
          >
            ← Back to Trainers
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                  placeholder="Enter trainer name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Mobile *
                </label>
                <input
                  type="tel"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                  placeholder="+252 xx xxxxxxx"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Specialty *
                </label>
                <input
                  type="text"
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white placeholder-gray-500 dark:placeholder-neutral-500 focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                  placeholder="Enter specialty"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-1">
                  Schedule *
                </label>
                <select
                  name="schedule"
                  value={formData.schedule}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white focus:border-gray-500 dark:focus:border-neutral-500 focus:outline-none"
                >
                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-3">
                Profile Image
              </label>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-neutral-700 flex items-center justify-center overflow-hidden border-4 border-white dark:border-neutral-800 shadow-lg">
                    {formData.profile_image ? (
                      <img
                        src={typeof formData.profile_image === 'string' ? formData.profile_image : URL.createObjectURL(formData.profile_image)}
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
                Delete Trainer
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

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Trainer"
        message={`Are you sure you want to delete ${formData.name}? This action cannot be undone.`}
        confirmText="Delete Trainer"
        cancelText="Cancel"
        confirmButtonClass="bg-red-600 hover:bg-red-700 text-white"
        loading={deleting}
      />
    </div>
  );
};

export default TrainerProfilePage;