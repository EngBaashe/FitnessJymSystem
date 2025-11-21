import React from 'react';
import { trainers } from '../../api';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';

const TrainersPage = () => {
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
    { key: 'contact', label: 'Contact' }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Trainers"
        subtitle="Track trainer schedules, availability and performance"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            + New trainer
          </button>
        }
      />
      <div className="flex-1 min-h-0">
        <Table columns={columns} data={trainers} />
      </div>
    </div>
  );
};

export default TrainersPage;