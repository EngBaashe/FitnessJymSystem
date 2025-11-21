import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { statsData, members, trainers, payments } from '../../api';
import { getWeeklyMemberGrowth, getMonthlyRevenue, formatChartData } from '../../utils/chartUtils';
import { exportDashboardSnapshot } from '../../utils/exportUtils';
import StatCard from '../../components/StatCard.jsx';
import MiniChart from '../../components/MiniChart.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';

const DashboardPage = () => {
  const navigate = useNavigate();
  const dashboardRef = useRef(null);
  const latestMembers = members.slice(0, 5);
  const latestPayments = payments.slice(0, 5);

  // Calculate chart data
  const memberGrowthData = getWeeklyMemberGrowth(members);
  const revenueData = getMonthlyRevenue(payments);
  const revenueFormatted = formatChartData(revenueData, 'currency');

  // Generate chart labels
  const weekLabels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];
  const monthLabels = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'];

  const handleExportSnapshot = async () => {
    if (dashboardRef.current) {
      await exportDashboardSnapshot(dashboardRef.current);
    }
  };

  const memberColumns = [
    { key: 'full_name', label: 'Member' },
    { key: 'membership_type', label: 'Type' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    }
  ];

  const paymentColumns = [
    {
      key: 'member',
      label: 'Member',
      render: (value, row) => {
        const member = members.find(m => m.member_id === row.member_id);
        return member ? member.full_name : 'Unknown';
      }
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value, row) => `${row.currency} ${value}`
    },
    { key: 'payment_type', label: 'Type' }
  ];

  return (
    <div ref={dashboardRef} className="h-full flex flex-col gap-4">
      <SectionHeader
        title="Dashboard"
        subtitle="Live overview of core Fitness Jym activity"
        right={
          <button
            onClick={handleExportSnapshot}
            className="text-[11px] px-3 py-1.5 rounded-full border border-gray-300 dark:border-neutral-700 hover:border-gray-500 dark:hover:border-neutral-500 transition-colors"
          >
            Export snapshot
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {statsData.map((stat, index) => (
          <StatCard key={stat.id} index={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-gray-600 dark:text-neutral-500">
                Member Growth
              </div>
              <div className="text-xs text-gray-800 dark:text-neutral-300 mt-0.5">
                Weekly registrations
              </div>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-neutral-400">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Last 8 weeks
            </div>
          </div>
          <MiniChart
            data={memberGrowthData}
            labels={weekLabels}
            color="from-blue-500/20 to-blue-500/60"
            type="count"
          />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-gray-600 dark:text-neutral-500">
                Revenue
              </div>
              <div className="text-xs text-gray-800 dark:text-neutral-300 mt-0.5">
                Monthly breakdown
              </div>
            </div>
            <div className="text-xs text-gray-900 dark:text-neutral-200 font-medium">
              {revenueFormatted.displayValue}
            </div>
          </div>
          <MiniChart
            data={revenueData}
            labels={monthLabels}
            color="from-green-500/20 to-green-500/60"
            type="currency"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0">
        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-gray-900 dark:text-neutral-200">
              Recent Members
            </div>
            <button onClick={() => navigate('/members')} className="text-[10px] text-gray-600 dark:text-neutral-500 hover:text-gray-800 dark:hover:text-neutral-200 transition-colors">
              View all
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <Table columns={memberColumns} data={latestMembers} />
          </div>
        </div>

        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-gray-900 dark:text-neutral-200">
              Recent Payments
            </div>
            <button onClick={() => navigate('/payments')} className="text-[10px] text-gray-600 dark:text-neutral-500 hover:text-gray-800 dark:hover:text-neutral-200 transition-colors">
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