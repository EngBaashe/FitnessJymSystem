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
    { key: 'name', label: 'Equipment' },
    { key: 'zone', label: 'Zone' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-4 py-2 rounded-full text-sm font-normal shadow-sm ${
          value === 'Available'
            ? 'bg-green-500 text-white border border-green-600'
            : 'bg-red-500 text-white border border-red-600'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleDeleteEquipment(row.id)}
            className="text-xs px-3 py-1.5 rounded border border-red-600 dark:border-red-500 hover:border-red-500 dark:hover:border-red-400 transition-colors text-red-700 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-medium"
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
            className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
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
        <Table columns={columns} data={pageItems} page={page} perPage={perPage} />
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
          <button className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm">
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
          <button className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm">
            + New class
          </button>
        }
      />
      <Table columns={classColumns} data={classesData} />
    </div>
  );
};

export { ClassesPage, EquipmentPage, ProgramsPage };