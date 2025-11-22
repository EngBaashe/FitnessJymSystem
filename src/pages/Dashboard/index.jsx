import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { statsData as staticStatsData, trainers, payments } from '../../api';
import { getWeeklyMemberGrowth, getMonthlyRevenue, formatChartData } from '../../utils/chartUtils';
import { exportToCSV } from '../../utils/exportUtils';
import { getMembers } from '../../api/memberApi';
import { getEquipment } from '../../api/equipmentApi';
import StatCard from '../../components/StatCard.jsx';
import MiniChart from '../../components/MiniChart.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';

const DashboardPage = () => {
   const navigate = useNavigate();
   const dashboardRef = useRef(null);
   const [isExporting, setIsExporting] = React.useState(false);
   const [members, setMembers] = useState([]);
   const [equipment, setEquipment] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
     const fetchData = async () => {
       try {
         setLoading(true);
         const [membersData, equipmentData] = await Promise.all([
           getMembers(),
           getEquipment()
         ]);
         setMembers(membersData);
         setEquipment(equipmentData);
       } catch (err) {
         setError(err.message);
       } finally {
         setLoading(false);
       }
     };
     fetchData();
   }, []);

   const activeMembersCount = members.filter(member => member.status === 'Active').length;
   const latestMembers = members.slice(0, 5);
   const latestPayments = payments.slice(0, 5);

   const statsData = [
     { id: 1, label: "Active Members", value: activeMembersCount, delta: "+12", trend: "up", color: "blue" },
     ...staticStatsData.slice(1, 3),
     { id: 4, label: "Total Equipment", value: equipment.length, delta: "+2", trend: "up", color: "purple" }
   ];

  // Calculate chart data
  const memberGrowthData = getWeeklyMemberGrowth(members);
  const revenueData = getMonthlyRevenue(payments);
  const revenueFormatted = formatChartData(revenueData, 'currency');

  // Generate chart labels
  const weekLabels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];
  const monthLabels = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'];

  const handleExportSnapshot = async () => {
    setIsExporting(true);
    try {
      // Prepare dashboard data for export
      const dashboardData = [
        // Stats data
        { section: 'Statistics', metric: 'Total Members', value: members.length },
        { section: 'Statistics', metric: 'Active Members', value: statsData[0]?.value || 0 },
        { section: 'Statistics', metric: 'Total Revenue', value: statsData[1]?.value || 0 },
        { section: 'Statistics', metric: 'Total Equipment', value: statsData[3]?.value || 0 },
        // Recent members
        ...latestMembers.map(member => ({
          section: 'Recent Members',
          metric: 'Name',
          value: member.fullName,
          type: member.membershipType,
          status: member.status,
          joined: member.joinDate ? new Date(member.joinDate).toISOString().split('T')[0] : ''
        })),
        // Recent payments
        ...latestPayments.map(payment => {
          const member = members.find(m => m.member_id === payment.member_id);
          return {
            section: 'Recent Payments',
            metric: 'Member',
            value: member ? member.full_name : 'Unknown',
            amount: `${payment.currency} ${payment.amount}`,
            type: payment.payment_type,
            date: payment.payment_date
          };
        })
      ];

      const exportColumns = [
        { key: 'section', label: 'Section' },
        { key: 'metric', label: 'Metric' },
        { key: 'value', label: 'Value' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status' },
        { key: 'joined', label: 'Joined' },
        { key: 'amount', label: 'Amount' },
        { key: 'date', label: 'Date' }
      ];

      exportToCSV(dashboardData, exportColumns, `dashboard-data-${new Date().toISOString().split('T')[0]}.csv`);
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  const memberColumns = [
    { key: 'fullName', label: 'Member' },
    { key: 'membershipType', label: 'Type' },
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
            disabled={isExporting}
            className="text-sm px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium transition-all duration-200 shadow-sm disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isExporting ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Exporting...
              </>
            ) : (
              'Export Data'
            )}
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {statsData.map((stat, index) => (
          <StatCard key={stat.id} index={index} color={stat.color} {...stat} />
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
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full text-red-500">
                Error loading members
              </div>
            ) : (
              <Table columns={memberColumns} data={latestMembers} />
            )}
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