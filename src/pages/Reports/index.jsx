import React from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import MiniChart from '../../components/MiniChart.jsx';
import { members, payments } from '../../api';
import { getDailyCheckIns, getPeakHoursData, getRevenueByPlan, getOverdueBalances, getNewVsChurned, getRetentionByAge, formatChartData } from '../../utils/chartUtils';

const Block = ({ title, description, data = [], total, color = "from-white/5 to-white/40", labels = [], type = 'count', onExport }) => {
  const [isExporting, setIsExporting] = React.useState(false);

  const handleExport = async () => {
    if (!onExport) return;
    setIsExporting(true);
    try {
      await onExport();
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-gray-50/90 dark:bg-neutral-950/90 px-4 py-3 app-gradient-border">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-xs font-medium text-gray-900 dark:text-neutral-100">
            {title}
          </div>
          <div className="text-[10px] text-gray-600 dark:text-neutral-500 mt-0.5">
            {description}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {total && (
            <div className="text-xs text-gray-800 dark:text-neutral-200 font-medium">
              {total}
            </div>
          )}
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="text-xs px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium transition-all duration-200 shadow-sm disabled:cursor-not-allowed flex items-center gap-1"
          >
            {isExporting ? (
              <>
                <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Exporting...
              </>
            ) : (
              'Export'
            )}
          </button>
        </div>
      </div>
      <MiniChart data={data} color={color} labels={labels} type={type} />
    </div>
  );
};

const AttendanceReport = () => {
  const dailyCheckIns = getDailyCheckIns(members);
  const peakHoursData = getPeakHoursData();
  const dailyFormatted = formatChartData(dailyCheckIns);
  const peakFormatted = formatChartData(peakHoursData);

  // Generate labels for the charts
  const dayLabels = Array.from({ length: 14 }, (_, i) => `D${i + 1}`);
  const hourLabels = ['6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM', '9PM', '10PM'];

  const handleExportCheckIns = async () => {
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  const handleExportPeakHours = async () => {
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Attendance"
        subtitle="Daily and weekly member attendance trends"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        <Block
          title="Check-ins by day"
          description="Last 14 days of front-desk activity"
          data={dailyCheckIns}
          labels={dayLabels}
          total={dailyFormatted.displayValue}
          color="from-blue-500/20 to-blue-500/60"
          type="count"
          onExport={handleExportCheckIns}
        />
        <Block
          title="Peak hours"
          description="Time-of-day distribution across members"
          data={peakHoursData}
          labels={hourLabels}
          total={peakFormatted.displayValue}
          color="from-green-500/20 to-green-500/60"
          type="count"
          onExport={handleExportPeakHours}
        />
      </div>
    </div>
  );
};

const FinanceReport = () => {
  const revenueByPlan = getRevenueByPlan(payments, members);
  const overdueBalances = getOverdueBalances(members);
  const revenueFormatted = formatChartData(revenueByPlan, 'currency');
  const overdueFormatted = formatChartData(overdueBalances, 'currency');

  const planLabels = ['Monthly', 'Weekly', 'Daily'];
  const agingLabels = ['1-30', '31-60', '61-90', '90+'];

  const handleExportRevenue = async () => {
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  const handleExportOverdue = async () => {
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Finance"
        subtitle="Revenue, dues and membership breakdown"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        <Block
          title="Revenue by plan"
          description="Membership revenue segmented by plan"
          data={revenueByPlan}
          labels={planLabels}
          total={revenueFormatted.displayValue}
          color="from-green-500/20 to-green-500/60"
          type="currency"
          onExport={handleExportRevenue}
        />
        <Block
          title="Overdue balances"
          description="Aging breakdown for outstanding invoices"
          data={overdueBalances}
          labels={agingLabels}
          total={overdueFormatted.displayValue}
          color="from-red-500/20 to-red-500/60"
          type="currency"
          onExport={handleExportOverdue}
        />
      </div>
    </div>
  );
};

const MembersReport = () => {
  const newVsChurned = getNewVsChurned(members);
  const retentionByAge = getRetentionByAge(members);
  const newVsChurnedFormatted = formatChartData(newVsChurned);
  const retentionFormatted = formatChartData(retentionByAge);

  const monthLabels = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'];
  const ageLabels = ['0-3M', '3-6M', '6-12M', '12M+'];

  const handleExportNewVsChurned = async () => {
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  const handleExportRetention = async () => {
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Member growth"
        subtitle="Acquisition, churn and net growth"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        <Block
          title="New vs churned"
          description="Month-over-month membership movement"
          data={newVsChurned}
          labels={monthLabels}
          total={newVsChurnedFormatted.displayValue}
          color="from-purple-500/20 to-purple-500/60"
          type="count"
          onExport={handleExportNewVsChurned}
        />
        <Block
          title="Retention"
          description="Member retention by membership age"
          data={retentionByAge}
          labels={ageLabels}
          total={`${retentionFormatted.displayValue}%`}
          color="from-indigo-500/20 to-indigo-500/60"
          type="count"
          onExport={handleExportRetention}
        />
      </div>
    </div>
  );
};

const TrainersReport = () => {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Trainer performance"
        subtitle="Sessions, utilization and member feedback"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        <Block
          title="Session volume"
          description="Number of PT and class sessions per trainer"
        />
        <Block
          title="Utilization"
          description="Load vs capacity for on-floor trainers"
        />
      </div>
    </div>
  );
};

export { AttendanceReport, FinanceReport, MembersReport };