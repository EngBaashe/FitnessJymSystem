import React from 'react';
import { statsData, members, trainers, payments } from '../../api';
import StatCard from '../../components/StatCard.jsx';
import MiniChart from '../../components/MiniChart.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';

const DashboardPage = () => {
  const latestMembers = members.slice(0, 5);
  const latestPayments = payments.slice(0, 5);

  const memberColumns = [
    { key: 'name', label: 'Member' },
    { key: 'plan', label: 'Plan' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    }
  ];

  const paymentColumns = [
    { key: 'member', label: 'Member' },
    { key: 'amount', label: 'Amount' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    }
  ];

  return (
    <div className="h-full flex flex-col gap-4">
      <SectionHeader
        title="Dashboard"
        subtitle="Live overview of core Fitness Jym activity"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            Export snapshot
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {statsData.map((stat, index) => (
          <StatCard key={stat.id} index={index} {...stat} />
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                Member Growth
              </div>
              <div className="text-xs text-neutral-300 mt-0.5">
                Week-over-week check-ins
              </div>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-neutral-400">
              <span className="h-2 w-2 rounded-full bg-white/60" />
              This month
            </div>
          </div>
          <MiniChart />
        </div>

        <div className="rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                Revenue
              </div>
              <div className="text-xs text-neutral-300 mt-0.5">
                Monthly breakdown by plan
              </div>
            </div>
            <div className="text-xs text-neutral-200 font-medium">
              $18.4k
            </div>
          </div>
          <MiniChart />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 flex-1 min-h-0">
        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-neutral-200">
              Recent Members
            </div>
            <button className="text-[10px] text-neutral-500 hover:text-neutral-200 transition-colors">
              View all
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <Table columns={memberColumns} data={latestMembers} />
          </div>
        </div>

        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-neutral-200">
              Recent Payments
            </div>
            <button className="text-[10px] text-neutral-500 hover:text-neutral-200 transition-colors">
              View all
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <Table columns={paymentColumns} data={latestPayments} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;