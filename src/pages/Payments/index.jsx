import React, { useMemo, useState } from 'react';
import { payments, members } from '../../api';
import { exportToCSV } from '../../utils/exportUtils';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import Pagination from '../../components/Pagination.jsx';
import SearchBar from '../../components/SearchBar.jsx';

const PaymentsPage = () => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const perPage = 10;

  const filtered = useMemo(() => {
    return payments.filter((payment) => {
      const member = members.find(m => m.member_id === payment.member_id);
      const memberName = member ? member.full_name : '';
      const matchesQuery = query === '' ||
        memberName.toLowerCase().includes(query.toLowerCase()) ||
        payment.payment_type.toLowerCase().includes(query.toLowerCase());
      return matchesQuery;
    });
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const handleExport = () => {
    // Export current filtered data (not just current page)
    exportToCSV(filtered, columns, `payments-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const columns = [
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
    { key: 'payment_date', label: 'Date' },
    { key: 'payment_type', label: 'Type' },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-1">
          <button className="text-[10px] px-2 py-1 rounded border border-green-700 hover:border-green-500 transition-colors">
            Update
          </button>
          <button className="text-[10px] px-2 py-1 rounded border border-red-700 hover:border-red-500 transition-colors">
            Delete
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Payments"
        subtitle="Billing history and outstanding balances"
        right={
          <div className="flex gap-2">
            <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
              Update
            </button>
            <button className="text-[11px] px-3 py-1.5 rounded-full border border-red-700 hover:border-red-500 transition-colors">
              Delete
            </button>
            <button
              onClick={handleExport}
              className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors"
            >
              Export
            </button>
          </div>
        }
      />

      <div className="mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by member or type"
        />
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
};

export default PaymentsPage;