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
  const [isExporting, setIsExporting] = useState(false);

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

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Export current filtered data (not just current page)
      exportToCSV(filtered, columns, `payments-export-${new Date().toISOString().split('T')[0]}.csv`);
      // Simulate some processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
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
        <div className="flex gap-2">
          <button className="text-xs px-3 py-1.5 rounded border border-green-600 dark:border-green-500 hover:border-green-500 dark:hover:border-green-400 transition-colors text-green-700 dark:text-green-400 hover:text-green-600 dark:hover:text-green-300 font-medium">
            Update
          </button>
          <button className="text-xs px-3 py-1.5 rounded border border-red-600 dark:border-red-500 hover:border-red-500 dark:hover:border-red-400 transition-colors text-red-700 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-medium">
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
          <button
            onClick={handleExport}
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

      <div className="mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by member or type"
        />
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} page={page} perPage={perPage} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
};

export default PaymentsPage;