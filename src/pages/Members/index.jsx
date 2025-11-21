import React, { useMemo, useState } from 'react';
import { members } from '../../api';
import SearchBar from '../../components/SearchBar.jsx';
import Table from '../../components/Table.jsx';
import Pagination from '../../components/Pagination.jsx';
import Badge from '../../components/Badge.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';
import { motion, AnimatePresence } from 'framer-motion';

const MembersPage = () => {
  const [query, setQuery] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const perPage = 8;

  const filtered = useMemo(() => {
    return members.filter((member) => {
      const matchesQuery = 
        member.name.toLowerCase().includes(query.toLowerCase()) || 
        member.email.toLowerCase().includes(query.toLowerCase());
      const matchesPlan = planFilter === 'All' || member.plan === planFilter;
      return matchesQuery && matchesPlan;
    });
  }, [query, planFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const planFilters = ['All', 'Premium', 'Standard', 'Basic'];

  const columns = [
    {
      key: 'name',
      label: 'Member',
      render: (value, row) => (
        <button
          onClick={() => setSelected(row)}
          className="text-left text-[11px] hover:text-white transition-colors"
        >
          <div>{value}</div>
          <div className="text-[10px] text-neutral-500">{row.email}</div>
        </button>
      )
    },
    { key: 'plan', label: 'Plan' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    },
    { key: 'joined', label: 'Joined' }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Members"
        subtitle="Search, filter and manage Fitness Jym members"
        right={
          <button className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors">
            + New member
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name or email"
        />
        <div className="flex gap-1">
          {planFilters.map((plan) => (
            <button
              key={plan}
              onClick={() => setPlanFilter(plan)}
              className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors ${
                planFilter === plan
                  ? 'border-white text-white'
                  : 'border-neutral-800 text-neutral-400 hover:border-neutral-500 hover:text-neutral-100'
              }`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xs sm:max-w-sm app-gradient-border rounded-2xl overflow-hidden"
            >
              <div className="bg-neutral-950/95 px-4 py-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-xs font-medium">{selected.name}</div>
                    <div className="text-[10px] text-neutral-500">{selected.email}</div>
                  </div>
                  <Badge status={selected.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-300 mt-2">
                  <div>
                    <div className="text-neutral-500 text-[10px]">Plan</div>
                    <div>{selected.plan}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-[10px]">Joined</div>
                    <div>{selected.joined}</div>
                  </div>
                </div>

                <div className="mt-3 flex justify-end gap-2 text-[11px]">
                  <button
                    onClick={() => setSelected(null)}
                    className="px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors"
                  >
                    Close
                  </button>
                  <button className="px-3 py-1.5 rounded-full bg-white text-black hover:bg-neutral-100 transition-colors">
                    Open Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MembersPage;