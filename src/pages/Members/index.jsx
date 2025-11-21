import React, { useMemo, useState } from 'react';
import { members as initialMembers } from '../../api';
import SearchBar from '../../components/SearchBar.jsx';
import Table from '../../components/Table.jsx';
import Pagination from '../../components/Pagination.jsx';
import Badge from '../../components/Badge.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';
import AddMemberModal from '../../components/AddMemberModal.jsx';
import { motion, AnimatePresence } from 'framer-motion';

const MembersPage = () => {
  const [members, setMembers] = useState(initialMembers);
  const [query, setQuery] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const perPage = 8;

  const handleAddMember = (newMember) => {
    setMembers(prev => [...prev, newMember]);
  };

  const filtered = useMemo(() => {
    return members.filter((member) => {
      const matchesQuery =
        member.full_name.toLowerCase().includes(query.toLowerCase()) ||
        member.phone_number.toLowerCase().includes(query.toLowerCase());
      const matchesType = planFilter === 'All' || member.membership_type === planFilter;
      return matchesQuery && matchesType;
    });
  }, [query, planFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const planFilters = ['All', 'Monthly', 'Weekly', 'Daily'];

  const columns = [
    {
      key: 'full_name',
      label: 'Member',
      render: (value, row) => (
        <button
          onClick={() => setSelected(row)}
          className="text-left text-[11px] hover:text-white transition-colors"
        >
          <div>{value}</div>
          <div className="text-[10px] text-neutral-500">{row.phone_number}</div>
        </button>
      )
    },
    { key: 'membership_type', label: 'Type' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    },
    { key: 'join_date', label: 'Joined' },
    { key: 'expiration_date', label: 'Expires' },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-1">
          <button className="text-[10px] px-2 py-1 rounded border border-green-700 hover:border-green-500 transition-colors">
            Edit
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
        title="Members"
        subtitle="Search, filter and manage Fitness Jym members"
        right={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors"
          >
            + New member
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name or phone"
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
                    <div className="text-xs font-medium">{selected.full_name}</div>
                    <div className="text-[10px] text-neutral-500">{selected.phone_number}</div>
                  </div>
                  <Badge status={selected.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-300 mt-2">
                  <div>
                    <div className="text-neutral-500 text-[10px]">Type</div>
                    <div>{selected.membership_type}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-[10px]">Joined</div>
                    <div>{selected.join_date}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-[10px]">Expires</div>
                    <div>{selected.expiration_date}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-[10px]">Gender</div>
                    <div>{selected.gender}</div>
                  </div>
                </div>

                <div className="mt-3 flex justify-end gap-2 text-[11px]">
                  <button
                    onClick={() => setSelected(null)}
                    className="px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors"
                  >
                    Close
                  </button>
                  <button className="px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
                    Open Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AddMemberModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddMember}
      />
    </div>
  );
};

export default MembersPage;