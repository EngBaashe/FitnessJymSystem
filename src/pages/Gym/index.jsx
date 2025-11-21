import React from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';

const equipmentData = [
  { id: 1, name: 'Treadmill', zone: 'Cardio', status: 'Available' },
  { id: 2, name: 'Power Rack', zone: 'Strength', status: 'In Use' },
  { id: 3, name: 'Rowing Machine', zone: 'Cardio', status: 'Maintenance' }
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
  const equipmentColumns = [
    { key: 'name', label: 'Equipment' },
    { key: 'zone', label: 'Zone' },
    { key: 'status', label: 'Status' }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Equipment"
        subtitle="Asset list, zones and live availability"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            + Add equipment
          </button>
        }
      />
      <Table columns={equipmentColumns} data={equipmentData} />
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