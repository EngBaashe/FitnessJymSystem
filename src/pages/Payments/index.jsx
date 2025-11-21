import React, { useMemo, useState } from 'react';
import { payments } from '../../api';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import Badge from '../../components/Badge.jsx';
import Pagination from '../../components/Pagination.jsx';

const PaymentsPage = () => {
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const perPage = 10;
  const statusFilters = ['All', 'Paid', 'Pending', 'Overdue'];

  const filtered = useMemo(() => {
    return payments.filter((payment) =>
      statusFilter === 'All' ? true : payment.status === statusFilter
    );
  }, [statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const columns = [
    { key: 'member', label: 'Member' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Date' },
    { key: 'method', label: 'Method' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Payments"
        subtitle="Billing history and outstanding balances"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            Export
          </button>
        }
      />

      <div className="flex gap-1 mb-3">
        {statusFilters.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors ${statusFilter === status
              ? 'border-white text-white'
              : 'border-neutral-800 text-neutral-400 hover:border-neutral-500 hover:text-neutral-100'
              }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
};

export default PaymentsPage;