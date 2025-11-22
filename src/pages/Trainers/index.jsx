import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTrainers, createTrainer } from '../../api/trainerApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';
import SearchBar from '../../components/SearchBar.jsx';
import Pagination from '../../components/Pagination.jsx';
import AddTrainerModal from '../../components/AddTrainerModal.jsx';

const TrainersPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const perPage = 8;

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      setLoading(true);
      const data = await getTrainers();
      // Transform data to match frontend format
      const transformedData = data.map(trainer => ({
        id: trainer.id,
        name: trainer.fullName,
        contact: trainer.phoneNumber,
        branch: trainer.branch,
        gender: trainer.gender,
        specialty: trainer.specialty,
        schedule: trainer.schedule,
        status: trainer.status,
        created_at: trainer.createdAt,
        created_by: trainer.createdBy,
        profile_image: trainer.profileImage
      }));
      setTrainers(transformedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTrainer = async (newTrainer) => {
    try {
      // Transform frontend data to backend format
      const trainerData = {
        fullName: newTrainer.name,
        phoneNumber: newTrainer.contact,
        gender: newTrainer.gender,
        branch: newTrainer.branch,
        specialty: newTrainer.specialty,
        schedule: newTrainer.schedule,
        status: newTrainer.status,
        createdBy: user?.fullName || 'Admin',
        profileImage: newTrainer.profile_image
      };
      await createTrainer(trainerData);
      await fetchTrainers(); // Refresh the list
    } catch (err) {
      console.error('Error adding trainer:', err);
      // For now, just log the error. In a real app, show a toast or alert
    }
  };

  const filtered = useMemo(() => {
    return trainers.filter((trainer) => {
      const matchesQuery =
        trainer.name.toLowerCase().includes(query.toLowerCase()) ||
        trainer.specialty.toLowerCase().includes(query.toLowerCase()) ||
        trainer.contact.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'All' || trainer.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [trainers, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const statusFilters = ['All', 'Active', 'Inactive'];

  const columns = [
    {
      key: 'profile_image',
      label: 'Picture',
      render: (value, row) => (
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-neutral-700 flex items-center justify-center overflow-hidden">
          {value ? (
            <img
              src={value}
              alt={`${row.name} profile`}
              className="w-full h-full object-cover"
            />
          ) : (
            <svg
              className="w-6 h-6 text-gray-400 dark:text-neutral-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          )}
        </div>
      )
    },
    {
      key: 'name',
      label: 'Name',
      render: (value) => <span className="text-sm font-medium">{value}</span>
    },
    {
      key: 'contact',
      label: 'Mobile',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'branch',
      label: 'Branch',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'gender',
      label: 'Gender',
      render: (value) => (
        <span className="text-sm capitalize">{value}</span>
      )
    },
    {
      key: 'specialty',
      label: 'Specialty',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'schedule',
      label: 'Schedule',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    },
    {
      key: 'created_by',
      label: 'Created By',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'actions',
      label: 'Action',
      render: (value, row) => (
        <button
          onClick={() => navigate(`/trainers/${encodeURIComponent(row.name)}`)}
          className="text-xs px-3 py-1.5 rounded border border-blue-600 dark:border-blue-500 hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-blue-700 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-medium"
        >
          Profile
        </button>
      )
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Trainers"
        subtitle="Track trainer schedules, availability and performance"
        right={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
          >
            + New trainer
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name, specialty, or contact"
        />
        <div className="flex gap-1">
          {statusFilters.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors ${
                statusFilter === status
                  ? 'border-black dark:border-white text-black dark:text-white'
                  : 'border-gray-300 dark:border-neutral-800 text-gray-600 dark:text-neutral-400 hover:border-gray-400 dark:hover:border-neutral-500 hover:text-gray-800 dark:hover:text-neutral-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} page={page} perPage={perPage} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <AddTrainerModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTrainer}
      />
    </div>
  );
};

export default TrainersPage;