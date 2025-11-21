import React from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import MiniChart from '../../components/MiniChart.jsx';

const Block = ({ title, description }) => {
  return (
    <div className="rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-xs font-medium text-neutral-100">
            {title}
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">
            {description}
          </div>
        </div>
        <button className="text-[10px] text-neutral-400 hover:text-neutral-100 transition-colors">
          Export
        </button>
      </div>
      <MiniChart />
    </div>
  );
};

const AttendanceReport = () => {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Attendance"
        subtitle="Daily and weekly member attendance trends"
      />
      <div className="grid md:grid-cols-2 gap-4 flex-1">
        <Block
          title="Check-ins by day"
          description="Last 14 days of front-desk activity"
        />
        <Block
          title="Peak hours"
          description="Time-of-day distribution across members"
        />
      </div>
    </div>
  );
};

const FinanceReport = () => {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Finance"
        subtitle="Revenue, dues and membership breakdown"
      />
      <div className="grid md:grid-cols-2 gap-4 flex-1">
        <Block
          title="Revenue by plan"
          description="Membership revenue segmented by plan"
        />
        <Block
          title="Overdue balances"
          description="Aging breakdown for outstanding invoices"
        />
      </div>
    </div>
  );
};

const MembersReport = () => {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Member growth"
        subtitle="Acquisition, churn and net growth"
      />
      <div className="grid md:grid-cols-2 gap-4 flex-1">
        <Block
          title="New vs churned"
          description="Month-over-month membership movement"
        />
        <Block
          title="Retention"
          description="Member retention by membership age"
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
      <div className="grid md:grid-cols-2 gap-4 flex-1">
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

export { AttendanceReport, FinanceReport, MembersReport, TrainersReport };