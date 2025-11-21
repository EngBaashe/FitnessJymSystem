import React, { useState, useMemo } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import SearchBar from '../../components/SearchBar.jsx';
import Pagination from '../../components/Pagination.jsx';
import AddEquipmentModal from '../../components/AddEquipmentModal.jsx';

const equipmentData = [
  { id: 1, name: 'Treadmill Pro', zone: 'Cardio', status: 'Available' },
  { id: 2, name: 'Power Rack Elite', zone: 'Strength', status: 'Available' },
  { id: 3, name: 'Rowing Machine', zone: 'Cardio', status: 'Unavailable' },
  { id: 4, name: 'Dumbbell Set', zone: 'Strength', status: 'Available' },
  { id: 5, name: 'Elliptical Trainer', zone: 'Cardio', status: 'Available' },
  { id: 6, name: 'Bench Press', zone: 'Strength', status: 'Unavailable' },
  { id: 7, name: 'Stationary Bike', zone: 'Cardio', status: 'Available' },
  { id: 8, name: 'Cable Machine', zone: 'Strength', status: 'Available' },
  { id: 9, name: 'Leg Press', zone: 'Strength', status: 'Unavailable' },
  { id: 10, name: 'Stair Climber', zone: 'Cardio', status: 'Available' },
  { id: 11, name: 'Smith Machine', zone: 'Strength', status: 'Available' },
  { id: 12, name: 'Treadmill Basic', zone: 'Cardio', status: 'Unavailable' },
  { id: 13, name: 'Pull-up Bar', zone: 'Strength', status: 'Available' },
  { id: 14, name: 'Recumbent Bike', zone: 'Cardio', status: 'Available' },
  { id: 15, name: 'Weight Plates', zone: 'Strength', status: 'Unavailable' }
];

const programsData = [
  { id: 1, name: 'Hypertrophy Split', level: 'Intermediate', duration: '8 weeks' },
  { id: 2, name: 'Fat Loss Circuit', level: 'Beginner', duration: '6 weeks' },
  { id: 3, name: 'Strength Foundations', level: 'Beginner', duration: '10 weeks' }
];

const classesData = [
  { id: 1, name: 'HIIT', trainer: 'Trainer 3', time: '07:00', room: 'Studio A' },
  { id: 2, name: 'Spin', trainer: 'Trainer 5', time: '18:00', room: 'Studio B' },
  { id: 3, name: 'Strength Camp', trainer: 'Trainer 1', time: '19:30', room: 'Floor' }
];

const EquipmentPage = () => {
  const [equipment, setEquipment] = useState(equipmentData);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const perPage = 8;

  const handleAddEquipment = (newEquipment) => {
    setEquipment(prev => [...prev, newEquipment]);
  };

  const handleDeleteEquipment = (id) => {
    setEquipment(prev => prev.filter(item => item.id !== id));
  };

  const filtered = useMemo(() => {
    return equipment.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.zone.toLowerCase().includes(query.toLowerCase()) ||
        item.status.toLowerCase().includes(query.toLowerCase());
      return matchesQuery;
    });
  }, [query, equipment]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const columns = [
    {
      key: 'number',
      label: '#',
      render: (value, row, index) => {
        const globalIndex = (page - 1) * perPage + index + 1;
        return <span className="text-neutral-500">{globalIndex}</span>;
      }
    },
    { key: 'name', label: 'Equipment' },
    { key: 'zone', label: 'Zone' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${
          value === 'Available'
            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
            : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-1">
          <button
            onClick={() => handleDeleteEquipment(row.id)}
            className="text-[10px] px-2 py-1 rounded border border-red-700 hover:border-red-500 transition-colors"
          >
            Delete
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Equipment"
        subtitle="Asset list, zones and live availability"
        right={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors"
          >
            + Add equipment
          </button>
        }
      />

      <div className="mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search equipment, zone, or status"
        />
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <AddEquipmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddEquipment}
      />
    </div>
  );
};

const ProgramsPage = () => {
  const programColumns = [
    { key: 'name', label: 'Program' },
    { key: 'level', label: 'Level' },
    { key: 'duration', label: 'Duration' }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Workout programs"
        subtitle="Standardized training templates"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            + New program
          </button>
        }
      />
      <Table columns={programColumns} data={programsData} />
    </div>
  );
};

const ClassesPage = () => {
  const classColumns = [
    { key: 'name', label: 'Class' },
    { key: 'trainer', label: 'Trainer' },
    { key: 'time', label: 'Time' },
    { key: 'room', label: 'Room' }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Class schedules"
        subtitle="Group classes by room and trainer"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            + New class
          </button>
        }
      />
      <Table columns={classColumns} data={classesData} />
    </div>
  );
};

export { ClassesPage, EquipmentPage, ProgramsPage };