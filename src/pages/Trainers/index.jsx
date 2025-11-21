import React, { useMemo, useState } from 'react';
import { trainers as initialTrainers } from '../../api';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';
import SearchBar from '../../components/SearchBar.jsx';
import Pagination from '../../components/Pagination.jsx';
import AddTrainerModal from '../../components/AddTrainerModal.jsx';

const TrainersPage = () => {
  const [trainers, setTrainers] = useState(initialTrainers);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const perPage = 8;

  const handleAddTrainer = (newTrainer) => {
    setTrainers(prev => [...prev, newTrainer]);
  };

  const filtered = useMemo(() => {
    return trainers.filter((trainer) =>
      trainer.name.toLowerCase().includes(query.toLowerCase()) ||
      trainer.specialty.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const columns = [
    {
      key: 'name',
      label: 'Trainer',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full border border-neutral-700 flex items-center justify-center text-[11px]">
            {value.charAt(0)}
          </div>
          <div>
            <div className="text-[11px]">{value}</div>
            <div className="text-[10px] text-neutral-500">{row.specialty}</div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    },
    { key: 'schedule', label: 'Schedule' },
    { key: 'contact', label: 'Contact' },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-1">
          <button className="text-[10px] px-2 py-1 rounded border border-green-700 hover:border-green-500 transition-colors">
            Edit
          </button>
          <button className="text-[10px] px-2 py-1 rounded border border-red-700 hover:border-red-500 transition-colors">
            Delete
          </button>
        </div>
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
            className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors"
          >
            + New trainer
          </button>
        }
      />

      <div className="mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name or specialty"
        />
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} />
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